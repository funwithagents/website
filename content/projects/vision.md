---
title: Vision
seoTitle: "Hand, gesture and face tracking for robots and agents"
summary: Hands, gestures and faces from a live video stream, for robots and agents.
group: capabilities
order: 3
image: ./images/vision.svg
imageAlt: A hand made of tracked points, inside a camera frame
related: [wica-interaction, speech-recognition, voices]
repos:
  - name: vision-modules
    text: The video pipeline and its perception modules.
---

This is how a WICA agent sees a hand sign. It doesn't depend on WICA, so you can use it in your own project.

vision-modules reads a webcam, a video file or a robot's camera. Each module does one job on that stream, such as finding hands or naming a gesture.

```python
camera = StreamProvider(0, mirror=True)  # your webcam
hands = HandStage(camera)
gestures = GestureClassifier(hands)

with Pipeline([camera, hands, gestures]):
    ...
    result = gestures.latest()  # the newest one
```

## What it sees today

- **Hands:** where they are, and which one is which from one image to the next.
- **Gestures:** 18 hand signs, such as stop, OK or a raised thumb.
- **Faces:** where they are, and which way they are turned.

## Always the newest image

Each module works at its own pace and always takes the newest image, instead of falling behind. Shared work is done once: hands are found a single time, for every module that needs them.

## It perceives, your code decides

The library reports a raised hand. Whether that means "stop" is up to you.

## Try it

This opens a page that names the signs you show to your webcam. The first run downloads the models, about 50 MB. Everything then runs on your computer, on its processor.

```bash
git clone https://github.com/funwithagents/vision-modules.git
cd vision-modules
uv sync --dev
uv run python examples/hand_demo.py --mirror
```

Hands and gestures work on macOS (Apple silicon), Linux and Windows. The gesture model has [a license of its own](https://github.com/funwithagents/vision-modules#license): check it before you redistribute it.
