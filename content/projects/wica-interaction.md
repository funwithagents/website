---
title: WICA Interaction
seoTitle: "WICA Interaction: one AI agent on a computer, a Reachy Mini, a NAO or a Pepper"
summary: An agent you talk to, that sees you and moves, in the body you choose.
group: framework
order: 2
image: ./images/wica-interaction.svg
imageAlt: "Speech and hand signs go into one agent, speech and movement come out, and the agent is linked to three bodies: a laptop, a Reachy Mini and a humanoid robot"
related: [wica-framework, reachy-mini, nao-pepper, pictionagent]
repos:
  - name: wica-interaction
    text: "The application built on wica-framework: capabilities and a body, chosen in one config file."
    uses: [wica-framework]
    options: [asr-engine, tts-engine, vision-modules, reachy-mini-bridge, naoqi-bridge]
video: nxuDLT6y4A8
videoTitle: WICA Interaction in a Reachy Mini
bodies:
  title: One agent, any body
  intro: Pick a body, and the agent stays the same. Its character and the conversation don't depend on the body. The devices, and what it can do with them, do.
  agent: Same agent, same character
  note: Changing body during a conversation is recent, and has been validated on simulators so far.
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

A voice assistant listens, answers, and waits for the next sentence. WICA Interaction is made for agents that live somewhere, in a computer or in a robot. They hear and see what happens around them, and they act with the body they have.

It is the application built on [WICA Framework](/projects/wica-framework/).

## An agent is one file

One config file describes the whole agent:

- **who it is:** its character, written in a text file,
- **where it lives:** its embodiment, with its devices such as a microphone and a camera,
- **what it can perceive and do:** its capabilities,
- **what decides:** its agent, with the language model you choose.

The application is the part that assembles them. Changing the model, the voice or the body is an edit of that file, not of the code.

Everything in the file is a plug-in. The bodies and the capabilities that come with the application are a first set to start from, and the ones you write plug in the same way, from any Python package. The [map](/map/) shows the repositories behind them.

## More than a voice assistant

Three things set it apart from an application built for one robot and one conversation.

- **It reacts when nobody speaks.** A thumbs-up, a person arriving in front of the robot or a touch on its head wakes the agent, as a sentence does.
- **It changes what it can do while it talks.** Ask it to speak out loud, or to stop watching your hands, and it turns that capability on or off itself, when you allow it to.
- **It moves from one body to another.** Start on the laptop and ask it to go into the robot. It continues there, and remembers what you said a minute before.

This is also where the project is going. An app should not be a separate program to launch, but a capability that the agent turns on when you say "let's play".

## Capabilities

A capability is one thing the agent can perceive or do, such as hearing, talking or reading hand signs. You choose the ones you want in the config file.

### More than skills and tools

![Skills and tools: instructions and a wrench. A capability: the same, plus an eye, an ear and a touch](../pages/images/senses.svg)

A skill teaches an agent how to do something, with instructions and sometimes scripts. A tool lets it act. In both cases the agent decides when to use them, and neither tells it that something just happened. A capability can bring the same, and the senses too.

Take a front door as a capability:

- **Inputs:** the door is open or closed, and someone is ringing. The ring wakes the agent.
- **Commands:** open the door, close the door.
- **Instructions:** when someone rings, ask the person in the house, and open only on a yes.
- **Running code:** what watches the bell while the agent does something else.

This one exists: it is [the example to copy](https://github.com/funwithagents/wica-interaction/tree/main/examples/front_door) when you write your own. A capability can have all four parts or only some.

### Share a behavior or a whole app

A capability holds everything a behavior needs, so it can be shared as one Python package. Install the package, name the capability in the config file, and it becomes part of the agent's loop.

It can be as small as one command, or as large as an app. In [Pictionagent](/projects/pictionagent/), the draw-and-guess game is a capability. Its inputs tell the agent the phase of the game and the secret to draw, and its commands start a round or a drawing. The agent hosts the game, and still hears the players and talks to them through its other capabilities.

## Embodiments

![A laptop, a Reachy Mini and a humanoid robot](../pages/images/embodiments.svg)

An embodiment is the body the agent lives in: your computer, a [Reachy Mini](/projects/reachy-mini/), a [NAO or a Pepper](/projects/nao-pepper/). It brings two things.

- **Devices:** its microphone, its camera and, on some bodies, its speaker.
- **Its own capabilities:** what only this body can do, such as playing an emotion, standing up or feeling a touch on the head.

The other capabilities ask for a device, and not for a particular body. Hearing needs a microphone and hand signs need a camera, so both work the same on a laptop and in a robot.

You can also write an embodiment for a body of your own.

## Agents

By default, the agent is the one of WICA Framework, between the [speech recognition](/projects/speech-recognition/) and the [voice](/projects/voices/) you choose.

You can also connect a realtime agent: one speech-to-speech server that hears, thinks and can speak by itself. The World and the Commands stay the same, so it still knows about a hand sign and can still move the robot.

## Watch it work

While the agent runs, a web page shows the conversation and each action as it happens. It also shows what the agent perceives, and where the time went between your words and its reaction.

## What has been tested

WICA Interaction is developed on a Mac with Apple silicon. It runs there on the computer, on a Reachy Mini Lite over USB, and on a NAO and a Pepper, as well as on their simulators. On Linux, only the automated tests run. On Windows, the application hasn't been run yet.

Two parts are more recent, and on robots they have only been tried in simulation: changing body during a conversation, and the realtime agent.

The project is still moving, and its code and config files can change. If you try it on another machine or another robot, [tell me how it went](https://github.com/funwithagents/wica-interaction/issues).

## Try it

You need Python 3.12 or later, [uv](https://docs.astral.sh/uv/) and a Hugging Face token. The default speech recognizer needs a Mac with Apple silicon; [the documentation](https://github.com/funwithagents/wica-interaction/blob/main/docs/reference/install.md#recipes) lists hosted ones for other machines.

```bash
git clone https://github.com/funwithagents/wica-interaction.git
cd wica-interaction
uv sync
export WICA_HF_TOKEN=hf_...
uv run wica-interaction --config examples/configs/computer.json
```

Open the address it prints, and talk. The first start takes a few minutes, to download the models. Then show a flat hand to the camera, and the agent stops talking.

The commands for the robots are just below.
