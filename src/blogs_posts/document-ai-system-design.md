Sending a PDF to a vision model and getting JSON back makes a great demo. Then real documents arrive: crooked scans, stamps over the totals, two languages on a page, and a table that continues overleaf.

This guide designs a system for that reality. It's a useful exercise even if you never process an invoice, because it covers the central problem of AI system design: **how to get dependable results from a component that is sometimes wrong**.

## The requirements

Our example takes supplier invoices and produces structured data for an accounting system.

- **Input:** PDFs and phone photos, in several layouts
- **Output:** supplier, invoice number, line items, tax, and total
- **Rule:** a wrong total must not reach accounting unnoticed
- **Speed:** a few minutes is fine, so the work can run in the background

That third line shapes the whole design. The goal isn't "extract everything automatically". It is "know which results can be trusted".

![Document pipeline: intake, clean-up, text and layout, field extraction, then validation. Results that pass go to accounting, the rest go to human review, and corrections become tests.](/diagrams/document-ai-pipeline.svg)

## Stage 1: Intake

Store the original file before doing anything else, and give it an ID based on its contents. A content hash also catches the same file being uploaded twice.

Put the job on a queue. If a later stage fails, you can run it again from the stored original.

## Stage 2: Clean up the page

Fix rotation, straighten the page, and improve contrast. This step is dull and cheap, and it affects everything after it. OCR errors caused by a tilted scan are hard to repair later.

Check for a text layer first. Many PDFs contain real text, and reading it directly is usually faster and more accurate than OCR. Make sure the layer is sensible, though, because some scanned files come with poor embedded text.

## Stage 3: Read text and layout

You need the words and where they are on the page. "1,250.00" means little until you know that it sits beside "Total due".

There are two broad options:

| Approach | Strengths | Weaknesses |
|---|---|---|
| OCR with layout analysis | Gives positions and confidence scores, can run on your own servers | Can struggle with unusual layouts and handwriting |
| Vision-language model | Adapts to varied layouts | Can invent plausible values, and its stated confidence isn't dependable |

They also work well together: the vision model extracts the fields, and the OCR text is used to confirm that a value appears on the page.

## Stage 4: Extract the fields

Give the model a strict schema, and make "not found" an allowed answer. If every field is required, the model is pushed to fill the gaps with something.

```python
from dataclasses import dataclass
from decimal import Decimal


@dataclass
class LineItem:
    description: str
    amount: Decimal


@dataclass
class Invoice:
    supplier: str | None
    number: str | None
    items: list[LineItem]
    tax: Decimal | None
    total: Decimal | None
```

Use `Decimal` for money. Floating-point numbers introduce small rounding errors that can make correct invoices fail your checks.

## Stage 5: Validate with code

This is the stage that makes the system trustworthy, and it needs no AI. Documents contain rules that you can check:

```python
def find_problems(invoice: Invoice, page_text: str) -> list[str]:
    problems = []

    if not invoice.supplier:
        problems.append("supplier missing")
    if not invoice.number:
        problems.append("invoice number missing")
    elif invoice.number not in page_text:
        problems.append("invoice number not found on the page")

    if invoice.total is None:
        problems.append("total missing")
    else:
        expected = sum((i.amount for i in invoice.items), Decimal("0"))
        expected += invoice.tax or Decimal("0")
        if abs(expected - invoice.total) > Decimal("0.01"):
            problems.append(f"items add up to {expected}, not {invoice.total}")

    return problems
```

If the items and tax add up to the total, all of those numbers are probably right. If the invoice number appears in the OCR text, the model probably didn't make it up. Two independent signals agreeing is much stronger evidence than a model saying it is confident.

## Stage 6: Send doubts to a person

An invoice with no problems goes straight through. Anything else goes to a review screen showing the page beside the extracted values, with the doubtful fields highlighted.

A good review screen asks for a decision on one field, not a check of the whole document. That keeps each review short.

Tune the split with two numbers:

- **Straight-through rate:** the share of documents that need no review.
- **Escaped errors:** wrong values found among the documents that passed.

Pushing up the first often pushes up the second. Let the business choose the balance, since it pays for both. To measure escaped errors, send a small random sample of passed documents to review anyway.

## Stage 7: Learn from corrections

Every correction is a labelled example. Save the original, the wrong value, and the right one, then group the failures by cause. If most of them come from a single supplier's layout, that is a small fix with a large effect.

Add those cases to your test set, and run it before every change to a prompt, model, or OCR setting.

## What to take to other projects

Change the nouns and this design fits many AI systems:

1. Keep the original input so that any step can be repeated.
2. Separate reading from understanding, and test them separately.
3. Give the model a way to say "I don't know".
4. Check its output with ordinary code wherever rules exist.
5. Send doubtful cases to a person, and make the review quick.
6. Turn corrections into tests.

For a related project, read the [document intelligence case study](/case-studies/document-intelligence-ocr-pipeline). To plan your own, start with [How to design an AI system](/blogs/how-to-design-an-ai-system).
