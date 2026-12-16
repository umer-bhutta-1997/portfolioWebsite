A demo shows that a system can work once. Production asks whether it works on Monday morning, with strange questions, a slow provider, and a prompt that somebody edited on Friday.

Closing that gap takes three things: a way to measure quality, a way to see what is happening, and limits on cost and damage. This guide gives you a practical starting point for each.

![The improvement loop: collect real cases, run the test set, release to a few users, watch live traffic, and add failures back to the test set.](/diagrams/llm-improvement-loop.svg)

## Start with a small test set

You don't need a thousand examples. Begin with 30 to 50 real questions:

- **Common cases** that most users ask.
- **Hard cases** that have failed before.
- **Cases with no answer**, where the right response is "I don't know".
- **Hostile cases** that try to override the instructions.

For each one, write down what a correct answer must contain. Read the outputs yourself at first. You'll notice patterns that no automatic score would name.

## Score what you can with code

Simple checks are fast, free, and consistent:

```python
def score_case(case: dict, answer: str, sources: list[str]) -> dict:
    text = answer.lower()
    declined = "couldn't find" in text

    if case["should_decline"]:
        return {"id": case["id"], "passed": declined}

    has_facts = all(fact.lower() in text for fact in case["must_include"])
    right_source = case["source"] in sources
    return {
        "id": case["id"],
        "passed": has_facts and right_source and not declined,
        "right_source": right_source,
    }


def pass_rate(results: list[dict]) -> float:
    return sum(r["passed"] for r in results) / len(results)
```

Recording `right_source` separately matters. If the source is wrong, fix retrieval. If the source is right and the answer is wrong, look at the prompt or the model. One combined score can't tell you which.

## Use a model as a judge, carefully

Some qualities, such as tone or completeness, are hard to check with code. A second model can score them, provided that you treat it as an instrument that needs calibrating:

1. Ask for a pass or fail on **one specific question**, not a mark out of ten.
2. Score 50 or so examples by hand.
3. Compare the judge with your own scores. If it disagrees often, improve its instructions before you rely on it.

Hamel Husain's [Your AI product needs evals](https://hamel.dev/blog/posts/evals/) goes deeper into building this habit.

## Treat prompts like code

A one-word prompt change can break cases that used to work. So:

- Keep prompts in version control.
- Run the test set before every change to a prompt, model, or retrieval setting.
- Record the prompt version and model with every response.
- Pin model versions where your provider allows it, and test before moving to a new one.

Expect small changes in the score from run to run. On 40 cases, one case is 2.5 points, so look at which cases changed as well as the total.

## Log the whole story

When a user reports a bad answer, you should be able to open one record and see:

| Record | Helps you answer |
|---|---|
| Input and user group | What was asked, and by whom? |
| Retrieved documents and scores | Did it have the right information? |
| Prompt and model version | What changed recently? |
| Output and validation result | Did a check catch it? |
| Tokens and time for each step | Why was it slow or expensive? |
| User feedback | Did it help? |

These records can contain personal data. Remove what you don't need, limit who can read them, and set a deletion date.

## Control cost and speed

Look for savings in roughly this order:

1. **Send less.** Remove unused instructions and weak search results.
2. **Cache.** Store embeddings and repeated answers. Take care that one user's private answer never reaches another.
3. **Route.** Use a small model for easy requests and a larger one for hard ones.
4. **Run steps together** when they don't depend on each other.
5. **Stream** the answer. It doesn't finish sooner, but users aren't left looking at an empty screen.

If you host models yourself, batching has a large effect on throughput. The [LLM infrastructure case study](/case-studies/llm-infrastructure-inference-evaluation) covers serving with vLLM.

Watch the slowest 5% of requests, not only the average. An average of two seconds can hide a group of users who wait fifteen.

## Limit the damage

Assume that some answers will be wrong and some inputs will be hostile:

- Set timeouts. Retry only errors that are likely to clear, and space the retries out.
- Give each user and each task a spending limit.
- Keep secrets and other users' data out of the prompt. A model can't leak what it never saw.
- Check permissions in code, for the actual user, on every tool call.
- Have a switch that turns the AI feature off and leaves the rest of the product working.

## Release gradually

Run the new version beside the old one without showing its answers, and compare. Then give it to your own team, then to a small share of users, then to everyone. Decide beforehand which number would make you roll back.

## Production checklist

```text
[ ] Test set of real cases, including ones with no answer
[ ] Scores recorded for the current version
[ ] Prompts and model versions tracked
[ ] Every request traceable from input to output
[ ] Personal data handling agreed
[ ] Timeouts, retries, and a fallback
[ ] Spending limits and alerts
[ ] Permission checks in code
[ ] A route to a person when the system is unsure
[ ] Gradual release with a rollback rule
[ ] Someone who reads failures every week
```

The last item may matter most. Systems improve when a person looks at what went wrong and turns it into a test.

## Keep learning

This is the final part of the AI system design series. If you missed the start, begin with [AI system architecture basics](/blogs/ai-system-architecture-basics). For better retrieval, continue with [advanced RAG techniques](/blogs/rag-advanced-techniques-2026).
