---
title: NAO and Pepper
seoTitle: "NAO and Pepper in Python, on a robot or in a simulator"
summary: Drive a NAO or a Pepper from Python or from an agent, on the robot or on a simulated one.
group: embodiments
order: 2
image: ./images/nao-pepper.jpg
imageAlt: A NAO and a Pepper, side by side in the 3D viewer
imageCredit: "Simulated robots. NAO and Pepper meshes © Aldebaran, CC BY-NC-ND 4.0."
related: [wica, pictionagent, reachy-mini]
repos:
  - name: naoqi-sim
    text: A simulated NAO or Pepper, running NAOqi 2.1, 2.5 or 2.8 in Docker.
  - name: naoqi-bridge
    text: A Python API in human terms, with MCP and WebSocket servers.
  - name: naoqi-viewer
    text: A live 3D view of any NAOqi robot.
  - name: naoqi-apps
    text: Practical apps installed on the robot.
  - name: nao-unity
    text: A 3D NAO for Unity, driven in real time.
  - name: naoqi-meshes
    text: NAO meshes converted for the viewer, behind their license.
  - name: libqi
    text: "Maintained fork: the NAOqi core framework."
  - name: libqi-python
    text: "Maintained fork: its Python bindings, with prebuilt wheels."
---

Many NAO and Pepper robots now sit on a shelf. This toolkit makes them programmable with current Python, and usable by an AI agent.

## No robot? Run one

naoqi-sim runs Aldebaran's own NAOqi in a Docker container and adds what a desktop is missing: a voice on your speakers, your microphone for ears, your webcam for eyes, and a 3D window showing the robot. Choregraphe and existing scripts connect to it as they would to a real robot.

## Then drive it

naoqi-bridge speaks in human terms: say this, stand up, dance, react. The same code runs on a real robot, on the simulator, or on an offline fake for tests.

It is verified on a real NAO V5 and a real Pepper 1.8a. The NAO V6 has only been tested in simulation, so reports from an owner are welcome.

*Unofficial: not affiliated with or endorsed by Aldebaran or Maxtronics. NAO, Pepper, NAOqi and Choregraphe are their trademarks.*
