---
title: WICA
seoTitle: "WICA: a framework for multimodal AI agents in Python"
summary: A framework for multimodal agents, and the application that gives them senses and a body.
group: framework
order: 1
image: ./images/wica.svg
imageAlt: "WICA's loop: inputs update the World, the Agent reads it and sends commands"
repos:
  - name: wica-framework
    text: "The agent framework: World, Inputs, Commands, Agent."
  - name: wica-interaction
    text: "The application built on wica-framework: capabilities and a body, chosen in one config file."
    uses: [wica-framework]
    options: [asr-engine, tts-engine, vision-modules, reachy-mini-bridge, naoqi-bridge]
video: nxuDLT6y4A8
videoTitle: WICA Interaction in a Reachy Mini
diagram: true
bodies:
  title: One agent, any body
  intro: Pick a body, and the agent stays the same. Its character and the conversation don't depend on the body. The devices, and what it can do with them, do.
  agent: Same agent, same character
  note: The agent can also change body in the middle of a conversation. That part is recent, and has been validated on simulators so far.
  items:
    - id: computer
      name: Computer
      line: A voice assistant that also sees your hands.
      can: [Hear you, Talk, Read hand signs]
      command: uv run wica-interaction --config examples/configs/computer.json
    - id: reachy
      name: Reachy Mini
      line: The same assistant, with a head that follows you and emotions to show.
      can: [Hear you, Talk, Read hand signs, Play emotions, See who is there, Follow you with its head]
      command: uv run wica-interaction --config examples/configs/reachy.json
    - id: nao
      name: NAO or Pepper
      line: A humanoid that stands, sits, reacts, and answers a touch on the head.
      can: [Hear you, Talk, Read hand signs, Stand and sit, See who is there, Follow you with its head, Feel a touch]
      command: uv run wica-interaction --config examples/configs/naoqi.json
---

Most agents work from a transcript: someone writes or speaks, and the agent answers. In a room, much more is going on. People gesture, arrive, leave, or touch the robot. WICA lets an agent follow all of it.

## The framework

The name stands for its four parts.

- **World:** the agent's current state. Every perception is a typed entry, and the prompt is a view of that state.
- **Inputs:** what updates the World, such as speech, a camera or a sensor. A change can wake the agent without anyone prompting it.
- **Commands:** what the agent does. They run in the background, several at once, and can be cancelled.
- **Agent:** the loop that reads the World and decides, with the language model you choose.

WICA Interaction is the application built on it. It adds what a real conversation needs: capabilities, and a body for the agent to live in. The [map](/map/) shows the repositories behind each part.

## Capabilities

A capability is one thing the agent can perceive or do, such as hearing, talking or reading hand signs. You choose the ones you want in the config file, and you can write your own.

### More than skills and tools

![Skills and tools: instructions and a wrench. A capability: the same, plus an eye, an ear and a touch](../pages/images/senses.svg)

A skill teaches an agent how to do something, with instructions and sometimes scripts. A tool lets it act. In both cases the agent decides when to use them, and neither tells it that something just happened. A capability can bring the same, and the senses too:

- **Inputs:** what the agent perceives through it. A change can wake the agent.
- **Commands:** what the agent can do with it.
- **Instructions:** how and when to use them, added to the prompt.
- **Running code:** what works alongside the agent and keeps the inputs up to date, such as a speech recognizer or a game.

A capability can have all of these or only some, and it can be turned on or off during a conversation.

### Share a behavior or a whole app

A capability holds everything a behavior needs: what it perceives, what it does, how to use it and the code behind it. So it can be shared as one Python package. Install the package, name the capability in the config file, and it becomes part of the agent's loop.

It can be as small as one command, or as large as an app. In [Pictionagent](/projects/pictionagent/), the draw-and-guess game is a capability. Its inputs tell the agent the phase of the game and the secret to draw, and its commands start a round or a drawing. The agent hosts the game, and still hears the players and talks to them through its other capabilities.

## Embodiments

![A laptop, a Reachy Mini and a humanoid robot](../pages/images/embodiments.svg)

An embodiment is the body the agent lives in: your computer, a Reachy Mini, a NAO or a Pepper. It brings two things.

- **Devices:** its microphone, its camera and, on some bodies, its speaker.
- **Its own capabilities:** what only this body can do, such as playing an emotion, standing up or feeling a touch on the head.

The other capabilities ask for a device, and not for a particular body. Hearing needs a microphone and hand signs need a camera, so both work the same on a laptop and in a robot.

You can also write an embodiment for a body of your own.

## Agents

The agent is the part that decides. WICA has its own, which works with many language models, hosted or local, next to the speech recognition and the voice you choose.

You can also connect another one. With a realtime agent, one speech-to-speech server hears, thinks and can speak by itself. The World and the Commands stay the same, so it still knows about a hand sign and can still move the robot.

The realtime agent has been run with Hugging Face's speech-to-speech server and OpenAI's Realtime API. It is recent: on robots, it has only been tried in simulation.

## Try it

You need Python 3.12 or later, [uv](https://docs.astral.sh/uv/) and a Hugging Face token. The default speech recognizer needs a Mac with Apple silicon; the documentation lists hosted ones for other machines.

```bash
git clone https://github.com/funwithagents/wica-interaction.git
cd wica-interaction
uv sync
export WICA_HF_TOKEN=hf_...
uv run wica-interaction --config examples/configs/computer.json
```

Open the address it prints, and talk.
