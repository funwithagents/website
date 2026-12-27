---
title: Reachy Mini
seoTitle: "Reachy Mini: a Python API for emotions, speech and tracking"
summary: One Python API for emotions, speech, face tracking, camera and microphone.
group: embodiments
order: 1
image: ./images/reachy-mini.jpg
imageAlt: A Reachy Mini on a table, looking at a person leaning towards it
related: [wica-interaction, pictionagent, nao-pepper]
repos:
  - name: reachy-mini-bridge
    text: The Python API, on the robot, in the MuJoCo simulator or on an offline fake.
    uses: [tts-engine]
---

Reachy Mini is a small desktop robot made by Pollen Robotics. It has a head that moves in every direction, two antennas, a camera, a microphone and a speaker. That makes it a good first body for an agent.

## What the bridge is for

The robot comes with its own Python SDK, which gives full control over its motors, camera and sound. But holding a conversation takes more than that. The robot has to look at the person, keep moving a little so it doesn't look switched off, talk while it listens, and stop when it is interrupted.

reachy-mini-bridge adds that layer. It sits between the robot and whatever drives it: a script, an application or an agent. You say what you want, and the bridge works out the movements and the timing.

```python
async with ReachyMiniBridge.from_json_file("robot.json") as bridge:
    await bridge.set_motors_state("enabled")
    await bridge.play_emotion("cheerful1")
    await bridge.say("Hello!")
```

The SDK is still there underneath, for anything the bridge doesn't cover.

## What it adds

- **A presence.** The robot breathes between two actions. Emotions, face tracking and breathing blend into each other, so it can look at someone and breathe at the same time.
- **Eyes on people.** It detects the faces in view, tells you who arrives and who leaves, and follows one person. It can also tilt its head like them, lean in, or back away when they come too close.
- **A voice and ears.** It speaks a language model's answer while it is still being written, with any voice from [tts-engine](/projects/voices/) or your own. Your program receives the microphone's sound with the robot's own voice removed.
- **A way to stop.** A sentence or an emotion can be cut halfway, and the robot is ready for the next one. Without this, nobody can interrupt it.

## The same code, with or without the robot

One setting chooses where the code runs:

- **On the robot,** plugged into your computer. The bridge starts what the robot needs, and puts it to sleep at the end.
- **In the simulator.** This is the robot's MuJoCo simulator, with an addition: your webcam can replace the robot's camera, so the simulated robot turns to follow you.
- **On an offline fake.** No robot and no simulator needed. It keeps the real timing of speech and movements, which is what tests need.

## Give it to an agent

Each action of the bridge can become a tool for the agent framework you use. [WICA Interaction](/projects/wica-interaction/) already does this work: it uses the bridge to give its agent a Reachy Mini body, with its emotions, its gaze and the people it sees.

## What has been tested

The bridge is built and tested on a Reachy Mini Lite, plugged in over USB, and in the simulator. The wireless version hasn't been tried yet. If you own one, [an issue](https://github.com/funwithagents/reachy-mini-bridge/issues) saying what happened would help a lot. The project is young, and its API can still change.

## Try it

[Getting started](https://github.com/funwithagents/reachy-mini-bridge/blob/main/docs/getting-started.md) begins on the offline fake, so you don't need a robot. There is also [a control panel](https://github.com/funwithagents/reachy-mini-bridge#try-it-from-a-browser), where every action is a button in your browser.

*Unofficial: not affiliated with Pollen Robotics.*
