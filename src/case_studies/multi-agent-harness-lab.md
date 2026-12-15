## The short version

Agent frameworks hide the parts that often break. To understand those parts, I built a small agent harness from scratch, without LangChain or LangGraph, and ran five different multi-agent designs on it.

The code is public: [multiAgentLab on GitHub](https://github.com/umer-bhutta-1997/multiAgentLab).

## What a harness does

The model only produces text. The harness is the code around it that decides which agent runs next, what it can see, and when to stop. Mine handles:

- **Running agents** in order, in parallel, or in a loop
- **Structured handoffs:** each agent passes JSON to the next one
- **Live progress:** the browser shows each agent as it starts and finishes
- **Run history and editable prompts:** change one thing and compare

## Five designs on one harness

| Design | How it works | Roles |
|---|---|---|
| Plan, do, check | A critic reviews the work and can send it back | 6 |
| Debate | Three agents argue, a moderator weighs them, then a verdict | 6 |
| Assembly line | Architect, developer, reviewer, security auditor, documenter | 5 |
| Parallel research | Three researchers work at once, then a fact checker reviews | 7 |
| Split and merge | Work is divided among workers, checked, then joined | 8 |

## The design with the most control

"Plan, do, check" adds rules around the agents:

- **Limited revisions:** the critic can send work back only a set number of times. After that, a separate agent gives the final ruling.
- **Checks in code:** normal code, not another model, checks the answer's length, structure and stated confidence.
- **Trust scores:** the writer loses trust when its work fails review, and the user can see the score and the reason.

## What I learned

- **Every loop needs an exit.** Without a limit, a critic and a writer can disagree forever.
- **Give each role only what it needs.** The reviewer gets the task, the success criteria and the answer, not the whole conversation.
- **More agents cost more.** Eight agents means at least eight model calls. Start with one, and add another only when you can measure the benefit.

## Where it stands

This is a lab for comparing designs, not a production system. I haven't yet scored the five designs against each other on a shared test set. That is the next step.

## Built with

TypeScript, Next.js and the OpenAI API. An earlier version of the first design runs on Python and FastAPI.
