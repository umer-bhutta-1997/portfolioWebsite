## The short version

When an AI agent gives a bad answer, you need two things: a record of what it did, and a way to score it. DbugAI is a self-hosted platform I built to do both in one place.

## What it does

**Record.** Each run is stored with its model calls, tool calls, token use, cost, guardrail checks and errors. The dashboard updates live.

**Score.** Ten checks are built in:

- **Eight use a model as the judge:** answer relevance, faithfulness to sources, task completion, coherence, conciseness, toxicity, correctness, and correct use of tools
- **Two use plain code:** valid JSON and required keywords

You can also write your own checks, either as a judge prompt or as a Python function.

**Improve.** Turn real runs into test datasets, compare setups in experiments, and send unclear cases to a person for review.

## The loop it supports

1. An agent run goes wrong, and the trace shows where.
2. You add that run to a test dataset.
3. You change the prompt, model or tools.
4. An experiment runs the new setup over the dataset, so you can see whether the fix broke anything else.

## Inside the agent runner

The platform can also run agents itself:

- **Step limit:** an agent can't loop forever
- **Tool registry:** an agent is offered only the tools chosen for it
- **Network guard:** web requests to private addresses are blocked
- **Parallel steps:** independent agents in a pipeline run at the same time

## Testing

An end-to-end script starts with an empty database and calls the main features in turn: recording, checks, datasets, batch runs, experiments and human review. **All 53 checks pass.** The script also found two bugs, which I fixed.

It doesn't cover everything. Checks that call a paid model, and running a full experiment, were left out to keep the test free.

## What I learned

- **Use code checks first.** They are free, fast and give the same answer every time. Save model judges for questions that need judgment.
- **Real failures make good tests.** A bad run that becomes a test case is more useful than another chart.
- **Watch the judge too.** Each score keeps its reason, so a person can disagree with it.

## Built with

FastAPI, SQLAlchemy, React, WebSockets and a Python SDK for recording your own agents.
