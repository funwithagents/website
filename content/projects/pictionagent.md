---
title: Pictionagent
seoTitle: "Pictionagent: a drawing game hosted by an AI agent"
summary: A draw-and-guess game hosted by an AI agent, on a computer or by a robot.
group: apps
order: 1
image: ./images/pictionagent.jpg
imageAlt: A Reachy Mini next to a laptop showing a drawing of a cat
related: [wica-interaction, wica-framework, reachy-mini]
repos:
  - name: pictionagent
    text: The draw-and-guess game, for the computer and Reachy Mini.
    uses: [wica-interaction, wica-framework, asr-engine]
    options: [tts-engine, reachy-mini-bridge, naoqi-bridge]
---

You pick a category. The host secretly chooses something in it, draws it line by line, and judges your guesses. It cheers the good ones and teases gently at the near misses.

## Three ways to play

- **On a computer, by typing.** Your guesses go in a text box, and the host's lines appear on the page.
- **On a computer, out loud.** You call out your guesses, and the host talks back.
- **With a Reachy Mini**, real or simulated. The robot hosts the game: it talks, sees you, and celebrates a right guess with its head and antennas.

## Nothing is drawn in advance

When the host chooses a secret, an image model makes a picture of it. The game traces its outline and draws it line by line. Once the round is over, the page shows the picture next to the drawing.

## The game is one more capability

Pictionagent is a test of the idea behind [WICA Interaction](/projects/wica-interaction/). The voice, the microphone and the robot already exist as capabilities. The game is one more, with three things of its own:

- **Its rules**, written as instructions for the host.
- **The state of the round**, which the host can always read.
- **A few commands**, such as choosing a category, drawing or ending the round.

The game doesn't change from one setup to another. Only the configuration does.

## What it doesn't do yet

- It doesn't know who guessed, so there are no scores.
- A guess made while the host is thinking is missed, so you have to say it again.

## Where it comes from

The first version was made for a Gradio and Hugging Face hackathon. This one, with the robot, comes from a day at the AI Tinkerers hackathon in Paris, in December 2026.
