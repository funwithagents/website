---
title: NAO and Pepper
seoTitle: "NAO and Pepper in Python, on a robot or in a simulator"
summary: Drive a NAO or a Pepper from Python or from an agent, on the robot or on a simulated one.
group: embodiments
order: 2
image: ./images/nao-pepper.jpg
imageAlt: A NAO and a Pepper, side by side in the 3D viewer
imageCredit: "Simulated robots. NAO and Pepper meshes © Aldebaran, CC BY-NC-ND 4.0."
related: [wica-interaction, pictionagent, reachy-mini]
repos:
  - name: naoqi-bridge
    text: A Python API for NAO and Pepper, in human terms, with MCP and WebSocket servers.
    uses: [libqi-python]
    options: [naoqi-sim, naoqi-viewer]
  - name: naoqi-sim
    text: A simulated NAO or Pepper, running NAOqi 2.1, 2.5 or 2.8 in Docker.
    row: 2
    uses: [libqi-python]
    options: [naoqi-viewer]
  - name: naoqi-viewer
    text: A live 3D view of any NAOqi robot.
    row: 3
    uses: [libqi-python]
  - name: libqi
    text: "Maintained fork: the NAOqi core framework."
    row: 3
    minor: true
  - name: libqi-python
    text: "Maintained fork: the Python bindings of libqi, with prebuilt wheels."
    row: 2
    minor: true
    uses: [libqi]
---

NAO and Pepper are humanoid robots created by Aldebaran. NAO lives on, now looked after by Maxtronics, and many of us still have one of these robots and keep building cool things with it.

These projects are made for that. They let you program NAO and Pepper with current Python, and give an agent a body that can stand, gesture and be touched.

They all talk to NAOqi, the system that runs on both robots:

- **naoqi-bridge** drives the robot.
- **naoqi-sim** replaces the robot when you don't have one.
- **naoqi-viewer** shows it in 3D.
- **libqi** connects all three to NAOqi.

## The bridge: drive the robot

NAOqi offers a large number of services, and an application has to combine them itself. naoqi-bridge puts one Python object in front of them, which speaks in human terms: say this, stand up, dance, react.

```python
robot = {"backend": "real", "robot": {"ip": "192.168.1.42"}}

async with NaoqiBridge.from_dict(robot) as bridge:
    await bridge.wake_up()
    await bridge.say("Hello, I am NAO.")
    await bridge.expressive_reaction("Happy")
```

- **It acts.** Speech, postures, eye colour, and the dances, reactions and apps installed on the robot.
- **It senses.** Touch on the head, posture, microphone, cameras, and the people around the robot.
- **It stops.** Cancel a sentence or a dance, and the robot stops and is ready for the next action.
- **It explains.** When an action isn't possible, the error says why, in words an agent can act on: the motors are off, or this dance doesn't exist and here are the ones that do.

The same code runs on a real robot, on the simulator, or on an offline fake for tests.

An agent can use it in several ways. [WICA Interaction](/projects/wica-interaction/) uses the bridge to give its agent a NAO or Pepper body. An MCP server offers the same actions to any MCP client, such as Claude Desktop, and a WebSocket server opens them to a game engine or a web app.

## The simulator: no robot needed

With a simulator, you develop faster. You try an idea as soon as you have it, with no robot to fetch, charge or keep from falling.

It matters even more with a coding agent. The agent can run its code on the simulated robot, see what happens, fix it and try again, without waiting for you to test each version on a real one.

naoqi-sim runs Aldebaran's own NAOqi on your computer, in a Docker container. So the robot's logic is the real one: its movements, its dialogs, its Autonomous Life. The simulator adds what a computer lacks to behave like the robot:

- **A voice** on your speakers, and **your microphone** for ears, in thirteen languages.
- **Your webcam** for eyes, or a 3D scene seen from the robot's cameras.
- **Touch sensors** you press from a web page, and Pepper's **tablet** in your browser.

Choregraphe and existing scripts connect to it as they would to a real robot.

| NAOqi | Simulated robot |
|---|---|
| 2.1 | NAO V5 or V4 |
| 2.5 | Pepper 1.8 |
| 2.8 | NAO V6 |

It doesn't simulate physics: the robot can't fall or bump into anything. A program that works here still has to be tried on the robot for its balance, and for how well it hears and sees in a real room.

## The viewer: see what the robot does

naoqi-viewer opens a 3D window that moves as the robot moves. It works with a real robot on your network as well as with a simulated one, and there is nothing to install on the robot.

The window can also show what the head cameras see, the people the robot perceives, and a ghost of the pose it was asked to take, which reveals a blocked arm at a glance.

With a real robot, it only watches. In the simulator, it is also the world around the robot: it renders the scene for its cameras, and a double-click on a sensor touches it.

## libqi: the connection underneath

libqi is Aldebaran's C++ library to communicate with NAOqi, and libqi-python makes it available in Python, as the `qi` package. The official versions no longer follow recent versions of Python, so I maintain a fork of both.

The result is a `qi` package that installs without compiling anything, for Python 3.10 to 3.15, on Linux (x86_64), Windows (x64) and Macs with Apple silicon. The bridge, the simulator and the viewer all rely on it, and it is useful on its own if you already have scripts for these robots.

[How to install it](https://github.com/funwithagents/libqi-python#installing-the-wheels)

## What has been tested

The bridge is verified on a real NAO V5 and a real Pepper 1.8a. It has no action yet for Pepper's wheels and tablet. The NAO V6 has only been tested in simulation, so [a report](https://github.com/funwithagents/naoqi-bridge/issues) from an owner is welcome.

## Try it

- **You have a robot:** start with [naoqi-bridge](https://github.com/funwithagents/naoqi-bridge#quick-start).
- **You don't:** start with [naoqi-sim](https://github.com/funwithagents/naoqi-sim#quick-start). It needs Docker, about 11 GB of disk, and 20 minutes to prepare the first time.

*Unofficial: not affiliated with or endorsed by Aldebaran or Maxtronics. NAO, Pepper, NAOqi and Choregraphe are their trademarks.*
