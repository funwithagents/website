---
title: Voices
seoTitle: "Streaming text-to-speech for Python"
summary: Streaming text-to-speech for Python that starts before the model has finished writing.
group: capabilities
order: 2
image: ./images/voices.svg
imageAlt: Lines of text, a sound wave, then a speaker
related: [wica-interaction, speech-recognition, vision]
repos:
  - name: tts-engine
    text: The text-to-speech engine, its provider modules and an optional MCP server.
---

This is how a WICA agent talks. It doesn't depend on WICA, so you can use it in your own project.

tts-engine speaks an answer while the language model is still writing it. The audio is played piece by piece as it arrives, which shortens the wait before the first word.

```python
config = TTSEngineConfig(
    module={"type": "pocket", "voice": "alba"}
)

async with TTSEngine(config) as engine:
    await engine.say("Hello!")
    await engine.say_stream(answer)  # as it is written
```

## One API, a dozen engines

- **Hosted:** ElevenLabs, Gradium, Mistral, Deepgram, Gemini, Cartesia and OpenAI.
- **Local:** pocket-tts, Phonon, Qwen3-TTS, Kokoro and Piper. They need no key, and no network once the model is downloaded.

Changing the voice changes the `module` setting, and nothing else.

## Choosing a voice

- **How fast is it?** [A benchmark](https://github.com/funwithagents/tts-engine/tree/main/benchmarks) measures how long each engine makes you wait, on a Mac and on a Raspberry Pi. On the Mac, the smallest local models start before any hosted service.
- **How does it sound?** An audition tool has each voice say the same sentence, on a page where you sort them. [Listen to the audition for Reachy Mini](https://funwithagents.github.io/tts-engine/auditions/reachy-mini/).
- **Is it as loud as the others?** Another tool measures a voice and gives the setting that brings it to the same level.

## Try it

The [quick start](https://github.com/funwithagents/tts-engine#quick-start) uses a local voice, so it needs no key.
