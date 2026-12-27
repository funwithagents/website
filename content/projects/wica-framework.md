---
title: WICA Framework
seoTitle: "WICA Framework: AI agents that perceive and act, in Python"
summary: A framework for agents that perceive and act, not only chat.
group: framework
order: 1
image: ./images/wica.svg
imageAlt: "WICA's loop: inputs update the World, the Agent reads it and sends commands"
related: [wica-interaction, pictionagent]
repos:
  - name: wica-framework
    text: "The agent framework: World, Inputs, Commands, Agent."
diagram: true
---

Most agents work from a transcript: someone writes or speaks, and the agent answers. In a room, much more is going on. People gesture, arrive, leave, or touch the robot. WICA Framework lets an agent follow all of it, and act while it happens.

It is the loop only, and it knows nothing about microphones or robots. You bring what the agent perceives and what it can do. For an agent that already hears, talks and moves, see [WICA Interaction](/projects/wica-interaction/), the application built on it.

## The loop

The name stands for its four parts.

- **World:** the agent's current state. Everything it perceives is an entry in it.
- **Inputs:** what updates the World, such as speech, a camera or a sensor. A change can wake the agent without anyone prompting it.
- **Commands:** what the agent does, such as moving or calling an API.
- **Agent:** the loop that reads the World and decides, with a language model.

The loop closes on itself. When a Command ends, its result goes back into the World, and that wakes the agent again. This is how it learns what its action did, and how it chains several actions.

## In code

An agent that answers the door:

```python
async def say(text: str) -> None:
    """Speak to the person in the house."""
    print(text)

async def open_door() -> str:
    """Unlock and open the front door."""
    return "The door is open."

def describe(value, previous):
    return [TextPart(f"At the door: {value}")]

wica = Wica.init(config)
wica.set_output_command(say)
wica.register_command(open_door)
wica.world.register(
    "doorbell", str, serialize_fn=describe, triggers_llm_call=True
)
wica.start()

wica.world.update("doorbell", "someone is ringing")
```

`say` and `open_door` are plain Python functions: the model reads their name and their description. `describe` turns the entry into text for the model, and `config` names the model to use. The last line wakes the agent, and nobody had to write to it.

## A state, not a transcript

You never build a list of messages. You update entries, and at each step the agent reads the World as it is now, with what it saw and did before as history.

- **An entry chooses how it is read:** as text or as an image. A camera frame can be an image while it is fresh, and one line of text once it is in the past.
- **You choose what wakes the agent.** Some entries are only context. Others wake it, always or on a condition: when someone appears, and not when they leave.
- **Changes that arrive together make one step.** Speech and a movement a few milliseconds apart are read at the same time.
- **A value can expire.** "Someone just rang" disappears by itself after a few seconds, so an old ring is not read as a new one.

## Actions that take time

A Command runs in the background. The agent doesn't wait for it, so it can react to something else in the meantime.

- **It is visible while it runs.** The agent sees that the dance is still going on.
- **Its end wakes the agent,** so it can say what happened or do the next thing.
- **It can be cancelled,** by the agent or by your code. This is how a robot stops dancing when you say "stop".

## Thinking and talking, apart

The agent speaks through one function of yours: a voice, a chat bubble or a robot's mouth. Whatever else the model writes stays private.

- **The words arrive as they are written,** so a voice can start before the answer is complete.
- **Speaking again cuts what was playing:** one voice at a time.
- **Staying silent is a choice** the agent makes at each step.

## Abilities that come and go

What the agent can do is not fixed when it starts. Entries, Commands and instructions can be added and removed while it runs.

So an ability, such as a game, a sense or a tool, can be turned on and off as a whole. The capabilities of [WICA Interaction](/projects/wica-interaction/#capabilities) are built on this.

## The model you choose

- **Hosted:** Anthropic, OpenAI, Gemini, Mistral or the Hugging Face Hub.
- **Local:** a model on your own machine, behind llama.cpp, MLX or Ollama.
- **Your own engine:** the World can also run without its agent, around an engine of yours, such as a speech-to-speech session.

## See what it does, and test it

- **Live panels** show the World, the exact prompt of each step and the conversation.
- **Traces** show how long each reaction took.
- **A scripted model** stands in for a real one, so your tests need no key and no network.
- **A benchmark** compares models on your own application.

## What it doesn't do yet

- **It takes one decision at a time.** What arrives while the model is thinking waits for the end of that step.
- **Its only memory is its history.** Nothing is kept from one run to the next.
- **It is at version 0.1.** The API can still change, and the package is installed from GitHub.

It is written in pure Python, and its tests run on macOS, Linux and Windows.

## Try it

The demo runs on a scripted model, so it needs no key and no account. You only need [uv](https://docs.astral.sh/uv/).

```bash
git clone https://github.com/funwithagents/wica-framework.git
cd wica-framework
uv run --group demo python -m examples.conversation_demo.app \
  --config examples/configs/fake.json
```

Open the address it prints. You get a simulated robot, buttons for what it perceives, and a live view of its World.

To write your first agent, follow [Getting started](https://github.com/funwithagents/wica-framework/blob/main/docs/getting-started.md). [How WICA works](https://github.com/funwithagents/wica-framework/blob/main/docs/how-it-works.md) shows each idea of this page in a diagram.
