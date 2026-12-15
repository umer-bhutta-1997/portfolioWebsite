## The short version

[Name That LLM](https://www.kaggle.com/competitions/name-that-llm) is a Kaggle competition: read a passage and say which of 18 language models wrote it. I used it to practise training under real limits, with free Kaggle GPUs and a hidden test set.

My own training pipeline went from **0.417 to 0.613** balanced accuracy in four days. Random guessing would score about 0.056.

## What moved the score

| Version | What changed | Public score |
|---|---|---|
| v1 | LoRA fine-tuning of Qwen3-8B on the competition data only | 0.417 |
| v5 | The same model, trained for longer | 0.422 |
| v6 | Two-stage training with a large public dataset first, plus a classic text classifier | 0.558 |
| v7 | Added a second, different kind of evidence | 0.613 |

More training on the same small dataset gained almost nothing. More relevant data gained a lot. Public notebooks had already shown that two-stage training works here, and my results agreed.

## What didn't work

Three early experiments changed which layers of the model to keep. All three scored lower, and the worst dropped to 0.303.

I later moved to a strong public solution shared by other competitors, which scores 0.730. I tested seven changes to it, including an extra model I trained. None beat it, even though my offline tests had predicted gains for several of them.

## What I learned

- **Check that your test looks like the real thing.** My offline data had every model equally often. The hidden test doesn't, so some offline gains disappeared.
- **Know your noise.** The same notebook scored between 0.726 and 0.730 on different runs, so a gain of 0.002 means nothing.
- **Keep the evaluation honest.** I removed public data that closely matched the passages I score on, and split the data by prompt so answers couldn't leak.
- **Write down failures.** A log of every submission showed me when to stop tuning and try something new.

## Technical details

- LoRA fine-tuning of Qwen3-8B and Qwen3-14B with 4-bit weights
- Two GPUs training together, with one process on each
- Features read from several depths of the model, not only the last layer
- A classic n-gram classifier blended with the neural model

## Why this matters for client work

The same habits decide whether a fine-tuned model is worth paying for: a fair test set, a simple baseline, and the discipline to drop changes that don't help.
