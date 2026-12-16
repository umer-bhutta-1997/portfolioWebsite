"We need an AI agent" is a common way to start a project. Often what the project needs is a workflow: the same model, with far less that can go wrong.

This guide explains the difference, shows why it matters for reliability, and gives you a short set of questions for choosing.

## The difference in one line

- In a **workflow**, your code decides the steps. The model does the work inside each one.
- In an **agent**, the model decides the steps. Your code supplies tools and limits.

Anthropic draws a similar line in [Building effective agents](https://www.anthropic.com/research/building-effective-agents), and recommends starting with the simplest solution that works.

Neither is better in general. They trade control for flexibility.

![A ladder from most predictable to most flexible: one model call, fixed workflow, workflow with routing, then an agent with tools.](/diagrams/workflow-vs-agent.svg)

## Why extra steps are expensive

Suppose each step in a process succeeds 95% of the time, and one failure spoils the result:

| Steps in a row | 95% per step | 99% per step |
|---|---|---|
| 1 | 95% | 99% |
| 5 | 77% | 95% |
| 10 | 60% | 90% |
| 20 | 36% | 82% |

Real systems can notice and recover from some errors, so this is a simplification. The lesson still holds: every step you leave to the model is another chance to go wrong. Making fewer decisions, with checks between them, often does more for reliability than a cleverer prompt.

## When a workflow is the right choice

Choose a workflow when you can write the steps on a whiteboard:

- Sort a support email, draft a reply, and send it for approval.
- Extract fields from an invoice and check them against the order.
- Summarise ten reports, then combine the summaries.

Here is the first one as code, where `ask` is any function that sends a prompt to a model and returns its text:

```python
from typing import Callable

CATEGORIES = {"billing", "technical", "other"}


def handle_email(email: str, ask: Callable[[str], str]) -> dict:
    category = ask(
        "Reply with one word: billing, technical, or other.\n\n" + email
    ).strip().lower()

    if category not in CATEGORIES:  # never trust the output blindly
        category = "other"

    if category == "other":
        return {"category": category, "draft": None}  # a person writes it

    draft = ask(f"Draft a short reply to this {category} email:\n\n{email}")
    return {"category": category, "draft": draft}  # a person approves it
```

You can test each step separately, predict the cost, and see exactly where a failure happened. The model makes one small decision, and the code checks it.

## When an agent earns its place

Choose an agent when the path depends on what is found along the way:

- Investigating why a server is slow, where each result changes the next check.
- Researching a question across sources you can't list in advance.
- Fixing a bug, where the files involved are unknown at the start.

Good agent tasks also share two features: **progress can be checked**, such as by running tests, and **mistakes can be undone**.

## The limits every agent needs

An agent is a loop, and a loop needs brakes. At minimum:

```python
def run_agent(task, decide, tools, max_steps=8):
    history = [{"role": "task", "content": task}]

    for _ in range(max_steps):
        action = decide(history)  # the model picks the next action

        if action["type"] == "finish":
            return {"status": "done", "answer": action["answer"]}

        tool = tools.get(action["tool"])
        if tool is None:
            result = f"Unknown tool: {action['tool']}"
        else:
            try:
                result = tool(**action["args"])
            except Exception as error:
                result = f"Tool failed: {error}"

        history.append({"role": "action", "content": str(action)})
        history.append({"role": "tool", "content": str(result)})

    return {"status": "stopped", "answer": None}  # hand over to a person
```

This handles a step limit, unknown tools, and tool errors. A production version also needs:

- **A spending limit** for each task, not only a step limit.
- **The smallest set of tools** that does the job, with read-only access by default.
- **Approval** before payments, deletions, or messages to customers.
- **A full trace** of every decision, so that you can study failures.

## The middle ground

Many useful systems combine the two. One design is a workflow with a single flexible step: code handles the intake, permissions, and delivery, while a small agent does the research in the middle with tight limits.

Another is **routing**. A cheap classification step sends simple requests down a fixed path and saves the agent for the harder ones. This lowers cost as well as risk.

If one agent becomes overloaded, you may be tempted to add more. Splitting the work into roles such as planner, executor, and reviewer can help, but handovers become a new source of errors. Pass structured data between agents, not paragraphs of text. The [multi-agent case study](/case-studies/multi-agent-ai-workflow-systems) covers that approach.

## Five questions for choosing

1. **Can you write the steps down now?** If yes, build a workflow.
2. **Does the next step depend on what the last one found?** If yes, consider an agent for that part.
3. **Can the system check its own progress?** If not, an agent won't know when it is lost.
4. **What is the worst thing a wrong step could do?** The worse it is, the more you want code or a person deciding.
5. **Can you accept variable time and cost?** An agent may take three steps or thirty.

When you're unsure, build the workflow. It will show you where flexibility is needed, and its test set will tell you whether an agent does better.

## Keep learning

- New to this? Start with [AI system architecture basics](/blogs/ai-system-architecture-basics).
- Planning a project? Follow [the seven design steps](/blogs/how-to-design-an-ai-system).
- Building with state and branches? See [LangGraph 101](/blogs/langgraph-101-building-stateful-ai-workflows-in-python).
