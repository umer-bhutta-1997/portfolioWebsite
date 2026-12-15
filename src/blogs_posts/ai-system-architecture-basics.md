Most AI tutorials stop at the model call: send a prompt, print the answer. A system that people rely on needs more than that. It has to find the right information, refuse bad requests, cope when a provider is down, and tell you when its answers get worse.

This guide covers the seven building blocks found in most LLM applications, what each one does, and which ones you need on day one.

## What is AI system architecture?

AI system architecture is the plan for how data, models, and ordinary software work together to turn a request into a useful, trustworthy result. The model is one component in that plan. Everything around it decides whether the result is correct, fast, safe, and affordable.

The main difference from regular software is that **the core component is probabilistic**. The same input can produce different outputs, and a wrong answer looks just as confident as a right one. Most of the architecture below exists to manage that.

![Diagram of an LLM application: the interface passes requests to orchestration, which uses context, a model and tools. Guardrails and evaluation cover every step.](/diagrams/ai-system-architecture.svg)

## The seven building blocks

### 1. Interface and API

This is where requests arrive: a chat window, a Slack bot, a batch job, or another service. Behind it sits a normal API that handles login, rate limits, and input size.

Decide early whether the work is **synchronous** (the user waits) or **asynchronous** (a job runs and reports back). Processing a 200-page document while a browser waits is likely to time out. Put it on a queue.

### 2. Orchestration

Orchestration is the code that decides what happens next: retrieve documents, call the model, check the output, try again. It can be a plain Python function or a framework such as [LangGraph](/blogs/langgraph-101-building-stateful-ai-workflows-in-python).

Start with a plain function. Move to a framework when you need saved state, branching, or a pause for human approval.

### 3. Model layer

The model layer wraps every call to a language, embedding, or vision model. Keep it behind one small interface so that the rest of your code never imports a provider's SDK directly:

```python
from dataclasses import dataclass
from typing import Protocol


@dataclass
class ModelReply:
    text: str
    input_tokens: int
    output_tokens: int


class ChatModel(Protocol):
    def complete(self, system: str, user: str) -> ModelReply: ...


class FallbackModel:
    """Try each model in order and return the first reply."""

    def __init__(self, models: list[ChatModel]):
        self.models = models

    def complete(self, system: str, user: str) -> ModelReply:
        last_error = None
        for model in self.models:
            try:
                return model.complete(system, user)
            except (TimeoutError, ConnectionError) as error:
                last_error = error
        raise RuntimeError("All models failed") from last_error
```

With this in place, changing provider, adding a fallback, or using a fake model in tests is a small change.

### 4. Context and data

A model knows its training data and whatever you put in the prompt. The context layer supplies the second part: company documents, database records, conversation history.

Retrieval-augmented generation (RAG) is the most common pattern here. Documents are split into chunks and indexed ahead of time, then the most relevant chunks are fetched for each question. If you want to build one, start with the [step-by-step RAG chatbot guide](/blogs/ultimate-step-by-step-guide-rag-chatbot).

Not everything belongs in a vector database. "How many orders shipped last week?" is a SQL query.

### 5. Tools

Tools let the system act: create a ticket, query a database, send an email. The model proposes a tool call, and **your code decides whether to run it**.

Treat that proposal like input from a stranger. Validate the arguments, check the current user's permissions, and ask for confirmation before anything that can't be undone.

### 6. Guardrails

Guardrails are checks on both sides of the model:

- **On input:** size limits, personal data handling, and attempts to override your instructions.
- **On output:** valid structure, allowed values, and claims supported by a source.

Retrieved documents are input too. A web page or PDF can contain text written to manipulate the model, which is known as prompt injection. The [OWASP Top 10 for LLM applications](https://genai.owasp.org/llm-top-10/) is a good checklist of these risks.

### 7. Evaluation and observability

**Evaluation** tells you whether the system is good before you release a change. **Observability** tells you what happened after you did.

For every request, log the input, the retrieved context, the prompt version, the model, the output, token counts, and timing. When somebody reports a bad answer, you will need all of it. Make sure these logs follow the same privacy rules as your other user data.

## How a request moves through the system

Take an internal assistant that gets the question, "How many vacation days can I carry over?"

1. The **API** confirms who is asking and passes the question on.
2. **Orchestration** starts the question-answering flow.
3. The **context layer** finds the leave policy, limited to documents this person may read.
4. The **model layer** receives the question, the policy text, and an instruction to answer only from that text.
5. **Guardrails** confirm that the answer cites a retrieved document.
6. The answer goes back with its source, and the full trace is **logged**.

If step 3 finds nothing useful, the right behaviour is to say so. Designing that path is as important as designing the successful one.

## What you need on day one

You don't need all seven at full strength to begin.

| Block | First version | Add later, when |
|---|---|---|
| Interface and API | One endpoint with login | Jobs take too long to wait for |
| Orchestration | A plain function | You need state, branches, or approvals |
| Model layer | One provider behind an interface | Cost or downtime becomes a problem |
| Context | A small set of good documents | Retrieval misses show up in testing |
| Tools | None, or read-only | Users need the system to act |
| Guardrails | Size limits and output validation | Before opening it to the public |
| Evaluation | 30–50 real questions with expected answers | Continuously, from the first week |

The row people skip is the last one. Without a test set, every prompt change is a guess.

## Common beginner mistakes

- **Starting with the framework.** Choose tools after you know the flow.
- **Blaming the model for a retrieval problem.** Read the retrieved text first. If the answer isn't in it, a better model won't fix that.
- **Building an agent for a fixed process.** If you can write the steps down, [a workflow is simpler and more reliable](/blogs/ai-workflow-vs-ai-agent).
- **Leaving permissions until later.** Access rules belong in the retrieval query, not in the prompt.

## Where to go next

Now that you know the parts, the next step is choosing and arranging them for a real problem. Continue with [How to design an AI system in seven steps](/blogs/how-to-design-an-ai-system), or see how these blocks fit together in the [enterprise RAG case study](/case-studies/enterprise-rag-knowledge-search).
