---
title: Speech recognition
seoTitle: "Real-time speech recognition for Python"
summary: Real-time speech recognition for Python, with hosted or local models behind one API.
group: capabilities
order: 1
image: ./images/speech-recognition.svg
imageAlt: A microphone, a sound wave, then lines of text
related: [wica-interaction, voices, vision]
repos:
  - name: asr-engine
    text: The speech recognition engine, its provider modules and an optional MCP server.
---

This is how a WICA agent hears. It doesn't depend on WICA, so you can use it in your own project.

asr-engine listens to a microphone or another audio source and gives you what is said, as it is said. It handles the capture, the audio format and the grouping of words into utterances.

## One engine, the recognizer you choose

The recognition itself comes from a module: Deepgram, Mistral or OpenAI in the cloud, a compatible server, or a model running on your machine. Changing it is a change of configuration, not of code.

```python
async def on_segment(segment):
    if segment.is_final:
        print(segment.transcript)

config = ASREngineConfig.from_dict(
    {"module": {"type": "deepgram-v1", "api_key_env": "DEEPGRAM_API_KEY"}}
)
engine = ASREngine(config, on_speech_segment=on_segment)
await engine.start()  # listens to your default microphone
```

To keep everything on an Apple silicon Mac, with no key, only the configuration changes:

```python
config = ASREngineConfig.from_dict(
    {"module": {"type": "mlx-audio"}, "vad": {"type": "silero"}}
)
```

## Only when someone speaks

An optional voice detector sits in front of the recognizer and forwards only speech. You don't pay a hosted service for silence, and a local model doesn't work for nothing.

## Knowing when a sentence is over

You decide what closes a piece of speech: each utterance, a silence, or a trigger word. The engine does it itself, so it behaves the same with every recognizer.

## Try it

The [quick start](https://github.com/funwithagents/asr-engine#quick-start) needs no key and no microphone: it replays a scripted sentence, to show how the engine works. The repository also has a demo page to try the recognizers with your voice.
