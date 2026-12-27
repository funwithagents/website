---
title: Reachy Mini
seoTitle: "Reachy Mini: a Python API for emotions, speech and tracking"
summary: One Python API for emotions, speech, face tracking, camera and microphone.
group: embodiments
order: 1
image: ./images/reachy-mini.jpg
imageAlt: A Reachy Mini on a table, looking at a person leaning towards it
related: [wica, pictionagent, nao-pepper]
repos:
  - name: reachy-mini-bridge
    text: The Python API, on the robot, in the MuJoCo simulator or on an offline fake.
    uses: [tts-engine]
  - name: reachy-mini-lite-to-wireless-pi-setup
    text: "Fork: run a Reachy Mini Lite without a cable, from a Raspberry Pi."
    onMap: false
---

reachy-mini-bridge sits between the robot and whatever drives it: a script, a service or an agent. You ask for what you want ("play happy", "follow my face", "say this") instead of computing joint positions.

Everything can be cancelled. Stop a sentence or an emotion halfway, and the robot is ready for the next one.

It is built and tested on a Reachy Mini Lite. The wireless version hasn't been tried yet; if you own one, an issue saying what happened would help a lot.

*Unofficial: not affiliated with Pollen Robotics.*
