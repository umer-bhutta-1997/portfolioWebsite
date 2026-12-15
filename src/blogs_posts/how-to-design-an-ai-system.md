The hardest part of an AI project is often deciding what to build, not building it. It's easy to pick a model and a vector database in the first week, then discover months later that nobody agreed on what a good answer looks like.

This guide walks through seven steps that take you from a vague idea to a design you can build. One example runs through all of them: **an assistant that answers employees' IT support questions**.

If terms such as orchestration or guardrails are new to you, read [AI system architecture basics](/blogs/ai-system-architecture-basics) first.

![Seven design steps in order: define the job, decide what good means, look at the data, choose the simplest pattern, plan for failure, estimate cost and speed, build a thin slice.](/diagrams/ai-system-design-steps.svg)

## Step 1: Define the job in one sentence

Write one sentence with a user, a task, and a result:

> Employees ask IT questions in chat and get a correct answer with a link to the source, or are passed to a person.

Then write down what the system will **not** do. For our example, it won't reset passwords or change accounts in the first version. A clear "no" list keeps the project small enough to finish.

Also ask whether you need AI at all. If most questions are the same ten questions, a good help page may be the better product.

## Step 2: Decide what "good" means

Choose a few measures before you write code:

| Measure | Example target |
|---|---|
| Correct answers on the test set | At least 85% |
| Wrong answers given confidently | Below 3% |
| Time until the answer starts | Under 2 seconds |
| Cost per question | Under $0.02 |

These targets are examples, and yours depend on what a mistake costs. A wrong answer about a printer is annoying. A wrong answer about a medication is dangerous.

Keep "wrong" separate from "didn't answer". They have very different costs, and a single accuracy number hides the difference.

## Step 3: Look at the data yourself

Open the real documents and read real questions. You are checking for:

- **Coverage:** do the documents contain the answers?
- **Freshness:** are there three versions of the same policy?
- **Format:** clean text, scans, tables, or screenshots?
- **Access:** who is allowed to see each document?

Collect 30 to 50 real questions at this stage and write the expected answer for each. That becomes your first test set. It may also show that the documentation needs fixing before any AI is involved.

## Step 4: Choose the simplest pattern that could work

Move down this list only when the option above it fails your test set:

1. **Rules or search.** No model needed.
2. **One model call** with a good prompt.
3. **RAG**, when answers depend on your own documents.
4. **A fixed workflow** of several steps, when one call does too much.
5. **An agent**, when the steps can't be known in advance.

Fine-tuning sits outside this list. It can help when you need a consistent style or a narrow skill that prompting doesn't reach, but it is a poor way to add facts that change.

Our IT assistant needs company documents, so it starts at RAG. It doesn't need an agent, because every question follows the same path. For more on that choice, read [Workflow or AI agent?](/blogs/ai-workflow-vs-ai-agent)

## Step 5: Plan for failure

Go through each step and ask what happens when it goes wrong.

| What fails | What should happen |
|---|---|
| Nothing relevant is found | "I couldn't find this in the IT docs", plus a handover |
| The model provider is down | A fallback model, or a clear message |
| Two documents disagree | Use the newer one and show its date |
| The question is about a restricted system | No content, and a link to request access |
| A document contains hidden instructions | They are treated as plain text, and there are no tools to misuse |

Decide where a person comes in. A handover is part of the design, not an admission that the AI failed.

## Step 6: Estimate cost and speed

A rough calculation now prevents an expensive surprise later.

```python
def monthly_cost(
    requests_per_day: int,
    input_tokens: int,
    output_tokens: int,
    input_price: float,   # dollars per million tokens
    output_price: float,  # dollars per million tokens
) -> float:
    per_request = (
        input_tokens * input_price + output_tokens * output_price
    ) / 1_000_000
    return per_request * requests_per_day * 30


# Example prices only. Check your provider's current price list.
print(monthly_cost(2_000, 3_000, 300, input_price=1.00, output_price=5.00))
# 270.0
```

In this example, input makes up two thirds of the bill, even though each output token costs five times as much. RAG systems send a lot of context, so **sending fewer, better chunks** is often the easiest saving.

Do the same for speed. Add up each step: 200 ms to search, 300 ms to rerank, and 800 ms until the model's first word is 1.3 seconds. If you are over budget, you know which step to look at.

## Step 7: Build a thin slice

Build the whole path for one narrow case, instead of one perfect component. For our assistant, that might be VPN questions only, with ten documents and five test users.

A thin slice shows you the problems that diagrams hide: logins, document formats, and how people really phrase questions. Run your test set, read every failure, fix the most common cause, and repeat. Then widen the scope.

## A one-page design template

Copy this and fill it in before you start building:

```text
Job:            Who asks for what, and what do they get?
Out of scope:   What will it refuse or hand over?
Success:        3-4 measures with targets
Data:           Sources, owners, freshness, access rules
Pattern:        Simplest option, and why the simpler one failed
Request path:   Numbered steps from input to output
Failure plan:   What happens when each step fails
Human role:     Who reviews, and when?
Cost and speed: Estimate per request and per month
First slice:    The narrowest useful version
Open questions: What could prove this design wrong?
```

If you can't fill in **Success** or **Data**, you have found your next task, and it isn't choosing a model.

## Summary

Good AI system design is mostly ordinary engineering discipline: a clear job, measurable targets, honest data checks, the simplest pattern, and a plan for failure.

To see the steps applied to a harder problem, read [Document AI system design](/blogs/document-ai-system-design). When your first slice works, use [From demo to production](/blogs/llm-system-evaluation-production) to get it ready for real users.
