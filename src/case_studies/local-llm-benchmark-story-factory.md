## The short version

I built a pipeline that writes serialized stories and turns them into narrated vertical videos. Every model runs on one laptop: the language model, image generation and speech. The GPU has 6 GB of memory, so choosing the right model mattered more than anything else.

Instead of trusting leaderboards, I benchmarked five open models on the pipeline's own tasks.

## How I tested

Each model did the same three jobs on the same machine, an RTX 4050 Laptop GPU with 6 GB of memory:

1. **Story concepts:** three ideas as structured data that must match a strict schema
2. **Characters:** a full cast, also checked against a schema
3. **Prose:** about 180 words of narration, with rules on length and point of view

The harness recorded time, retries and peak GPU memory, and saved every output so I could read the writing myself.

## Results

| Model | Concepts | Characters | Prose | Peak GPU memory |
|---|---|---|---|---|
| **Gemma 4 E4B** | 56 s | 46 s | 13 s | 4.2 GB |
| Qwen 3.5 9B | 284 s | 181 s | 42 s | 5.9 GB |
| Gemma 4 26B (mixture of experts) | 279 s | 308 s | 312 s | 5.9 GB |
| gpt-oss 20B | 556 s | 284 s | 364 s | 4.1 GB, plus system memory |
| Gemma 4 12B | 796 s | 910 s | 562 s | 5.9 GB |

All five returned valid structured data on the first try, so speed and writing quality decided it. This is one run per task on one machine, so treat small differences as noise.

## What I learned

- **Fitting in memory beats size.** Gemma 4 E4B was the only model that ran fully on the GPU. The 12B version was 14 to 43 times slower.
- **Bigger isn't always slower.** The 26B mixture-of-experts model beat the 12B one on all three tasks, because it uses only part of its weights for each word.
- **Valid output isn't good output.** Qwen 3.5 9B passed every schema check, then broke two of the writing rules.

## The decision

The small model handles the many short calls. The 26B model wrote the best prose, so I recommend it for the main story. That step happens once per series, so waiting is fine.

## Making it reliable

- **One GPU, many models:** a lock lets one job use the GPU at a time, and the previous model is unloaded first.
- **Repair loop:** output that breaks the schema goes back to the model with the exact errors.
- **Human approval:** a person approves the story, script, images and final video. The database refuses to publish anything without a recorded approval.
- **Tests:** more than 400 automated tests.

## Where it stands

The pipeline runs from idea to finished video. Publishing isn't built yet.
