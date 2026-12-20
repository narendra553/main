"""Build voiceover narration manifest and mix voiceover + ducked music into all 16 AI recipe videos."""

from __future__ import annotations

import json
import re
import subprocess
import tempfile
import time
import wave
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from scipy.signal import resample_poly

from generate_recipe_videos import (
    RECIPE_METADATA,
    SAMPLE_RATE,
    TOTAL_DURATION,
    _parse_ingredients,
    _parse_steps,
    _synthesize_audio,
)
from seed import RECIPES_SEED

PROJECT_ROOT = Path(__file__).resolve().parent
STATIC_DIR = PROJECT_ROOT / "static"
SCRATCH_DIR = Path(r"C:\Users\Lenovo\.gemini\antigravity\brain\7a9a4eb3-37b3-42df-94d9-0be151bdf03f\scratch")
VOICE_DIR = SCRATCH_DIR / "voiceovers"
MANIFEST_PATH = SCRATCH_DIR / "voiceover_manifest.json"
PS1_PATH = SCRATCH_DIR / "generate_voiceovers.ps1"


def _clean_for_speech(text: str) -> str:
    """Make recipe text sound natural when spoken aloud."""
    s = text.replace("/", " or ").replace("&", " and ").replace("•", ",")
    s = re.sub(r"\btbsp\b", "tablespoon", s, flags=re.IGNORECASE)
    s = re.sub(r"\btsp\b", "teaspoon", s, flags=re.IGNORECASE)
    s = re.sub(r"\b1/2\b", "half a", s)
    s = re.sub(r"\b1/4\b", "a quarter", s)
    s = re.sub(r"\b3/4\b", "three quarters", s)
    s = re.sub(r"\b1/3\b", "a third", s)
    s = re.sub(r"\b(\d+)\s*g\b", r"\1 grams", s)
    s = re.sub(r"\b(\d+)°C\b", r"\1 degrees Celsius", s)
    s = re.sub(r"\b(\d+)-(\d+)\b", r"\1 to \2", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def build_manifest_and_ps1() -> list[dict]:
    """Generate JSON manifest of all 96 narration segments and PowerShell SAPI synthesis script."""
    VOICE_DIR.mkdir(parents=True, exist_ok=True)
    jobs: list[dict] = []

    for idx, recipe in enumerate(RECIPES_SEED):
        name = recipe["recipe_name"]
        category = recipe["category"]
        meta = RECIPE_METADATA[name]
        steps = _parse_steps(recipe["preparation_steps"])
        ingredients = _parse_ingredients(recipe["ingredients"])
        tips = meta["tips"]
        highlights = meta["highlights"]
        prep_short = meta["prep"].split("•")[0].strip()

        slug = Path(recipe["video"]).stem
        ing_spoken = ", ".join(_clean_for_speech(i) for i in ingredients[:6])
        hl_spoken = ", ".join(_clean_for_speech(h) for h in highlights)

        segments = [
            {
                "scene": 0,
                "start": 0.6,
                "max_dur": 8.9,
                "wav": str(VOICE_DIR / f"{slug}_s0.wav"),
                "text": _clean_for_speech(
                    f"Welcome to NutriPortal AI Kitchen! Today let's make {name}, "
                    f"a delicious and balanced {category} dish ready in {prep_short}."
                ),
            },
            {
                "scene": 1,
                "start": 10.5,
                "max_dur": 12.8,
                "wav": str(VOICE_DIR / f"{slug}_s1.wav"),
                "text": _clean_for_speech(f"Here are the fresh ingredients you will need: {ing_spoken}."),
            },
            {
                "scene": 2,
                "start": 24.5,
                "max_dur": 8.9,
                "wav": str(VOICE_DIR / f"{slug}_s2.wav"),
                "text": _clean_for_speech(f"Step one. {steps[0]} Tip: {tips[0]}"),
            },
            {
                "scene": 3,
                "start": 34.5,
                "max_dur": 8.9,
                "wav": str(VOICE_DIR / f"{slug}_s3.wav"),
                "text": _clean_for_speech(f"Step two. {steps[1]} Tip: {tips[1]}"),
            },
            {
                "scene": 4,
                "start": 44.5,
                "max_dur": 8.9,
                "wav": str(VOICE_DIR / f"{slug}_s4.wav"),
                "text": _clean_for_speech(f"Step three. {steps[2]} Tip: {tips[2]}"),
            },
            {
                "scene": 5,
                "start": 54.5,
                "max_dur": 8.4,
                "wav": str(VOICE_DIR / f"{slug}_s5.wav"),
                "text": _clean_for_speech(
                    f"Your {name} is ready to serve! Enjoy its {hl_spoken}. Eat smart and stay healthy with NutriPortal!"
                ),
            },
        ]
        jobs.append({"idx": idx, "recipe": recipe, "segments": segments})

    MANIFEST_PATH.write_text(json.dumps(jobs, indent=2), encoding="utf-8")

    ps1_script = f'''$ErrorActionPreference = "Stop"
$manifestPath = "{MANIFEST_PATH}"
$jobs = Get-Content -Raw -Encoding UTF8 $manifestPath | ConvertFrom-Json

$voice = New-Object -ComObject SAPI.SpVoice
# Prefer pleasant British/US natural desktop voice
$selected = $null
foreach ($v in $voice.GetVoices()) {{
    if ($v.GetDescription() -like "*Hazel*") {{ $selected = $v; break }}
}}
if (-not $selected) {{
    foreach ($v in $voice.GetVoices()) {{
        if ($v.GetDescription() -like "*Zira*") {{ $selected = $v; break }}
    }}
}}
if ($selected) {{
    $voice.Voice = $selected
    Write-Host "Using voice: $($selected.GetDescription())"
}}
$voice.Rate = 1
$voice.Volume = 100

$count = 0
foreach ($job in $jobs) {{
    foreach ($seg in $job.segments) {{
        $stream = New-Object -ComObject SAPI.SpFileStream
        # SAFT44kHz16BitMono = 34
        $fmt = New-Object -ComObject SAPI.SpAudioFormat
        $fmt.Type = 34
        $stream.Format = $fmt
        $stream.Open($seg.wav, 3, $false)
        $voice.AudioOutputStream = $stream
        $null = $voice.Speak($seg.text)
        $stream.Close()
        $count++
    }}
}}
Write-Host "Synthesized $count voiceover WAV clips successfully."
'''
    PS1_PATH.write_text(ps1_script, encoding="utf-8")
    print(f"Prepared manifest ({len(jobs)} recipes, {len(jobs) * 6} segments) and {PS1_PATH}")
    return jobs


def _read_wav_mono_float(path: Path) -> tuple[np.ndarray, int]:
    with wave.open(str(path), "rb") as wf:
        sr = wf.getframerate()
        nch = wf.getnchannels()
        frames = wf.readframes(wf.getnframes())
    data = np.frombuffer(frames, dtype=np.int16).astype(np.float32) / 32768.0
    if nch > 1:
        data = data.reshape(-1, nch).mean(axis=1)
    # Trim leading/trailing silence gently
    abs_d = np.abs(data)
    nz = np.where(abs_d > 0.008)[0]
    if len(nz) > 0:
        pad = int(0.06 * sr)
        i0 = max(0, nz[0] - pad)
        i1 = min(len(data), nz[-1] + pad)
        data = data[i0:i1]
    return data, sr


def _time_fit_audio(samples: np.ndarray, sr: int, max_dur: float) -> np.ndarray:
    """Resample to SAMPLE_RATE and gently speed up via ffmpeg atempo if clip exceeds max_dur."""
    if sr != SAMPLE_RATE:
        g = int(np.gcd(SAMPLE_RATE, sr))
        samples = resample_poly(samples, SAMPLE_RATE // g, sr // g).astype(np.float32)

    dur = len(samples) / SAMPLE_RATE
    if dur <= max_dur:
        return samples

    # Use ffmpeg atempo filter to speed up cleanly WITHOUT changing vocal pitch!
    ratio = min(1.65, (dur / max_dur) * 1.03)
    ff = imageio_ffmpeg.get_ffmpeg_exe()
    with tempfile.TemporaryDirectory() as td:
        in_w = Path(td) / "in.wav"
        out_w = Path(td) / "out.wav"
        pcm = np.clip(samples * 32767.0, -32768, 32767).astype(np.int16)
        with wave.open(str(in_w), "wb") as wf:
            wf.setnchannels(1)
            wf.setsampwidth(2)
            wf.setframerate(SAMPLE_RATE)
            wf.writeframes(pcm.tobytes())
        subprocess.run(
            [ff, "-y", "-loglevel", "error", "-i", str(in_w), "-filter:a", f"atempo={ratio:.3f}", "-ar", str(SAMPLE_RATE), "-ac", "1", str(out_w)],
            check=True,
        )
        fitted, _ = _read_wav_mono_float(out_w)
    max_samples = int(max_dur * SAMPLE_RATE)
    return fitted[:max_samples]


def mux_all_videos(only_slugs: set[str] | None = None) -> None:
    """Mix synthesized voiceover with auto-ducked background music and fast-remux MP4s."""
    jobs = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    if only_slugs:
        jobs = [j for j in jobs if Path(j["recipe"]["video"]).stem in only_slugs]
    ff = imageio_ffmpeg.get_ffmpeg_exe()
    n_samples = int(TOTAL_DURATION * SAMPLE_RATE)
    t_start = time.perf_counter()

    for job in jobs:
        idx = job["idx"]
        recipe = job["recipe"]
        mp4_path = STATIC_DIR / recipe["video"]
        if not mp4_path.exists():
            raise FileNotFoundError(f"Missing video to mux: {mp4_path}")

        with tempfile.TemporaryDirectory() as td:
            bg_wav = Path(td) / "bg.wav"
            mix_wav = Path(td) / "mix.wav"
            tmp_mp4 = Path(td) / "out.mp4"

            # 1. Generate stereo background music + transition chimes
            _synthesize_audio(bg_wav, recipe["category"], idx)
            with wave.open(str(bg_wav), "rb") as wf:
                bg_pcm = np.frombuffer(wf.readframes(wf.getnframes()), dtype=np.int16).astype(np.float32) / 32768.0
            bg = bg_pcm.reshape(-1, 2)
            if len(bg) < n_samples:
                bg = np.pad(bg, ((0, n_samples - len(bg)), (0, 0)))
            else:
                bg = bg[:n_samples]

            # 2. Place voiceover segments and build smooth music ducking envelope
            voice_track = np.zeros(n_samples, dtype=np.float32)
            duck_mask = np.ones(n_samples, dtype=np.float32)
            ramp_n = int(0.28 * SAMPLE_RATE)

            for seg in job["segments"]:
                wav_p = Path(seg["wav"])
                clip, sr = _read_wav_mono_float(wav_p)
                clip = _time_fit_audio(clip, sr, float(seg["max_dur"]))
                # Normalize voice clip cleanly
                peak = float(np.max(np.abs(clip))) if len(clip) else 1.0
                if peak > 1e-5:
                    clip = clip * (0.78 / peak)
                i0 = int(float(seg["start"]) * SAMPLE_RATE)
                i1 = min(n_samples, i0 + len(clip))
                clip_len = i1 - i0
                if clip_len <= 0:
                    continue
                voice_track[i0:i1] += clip[:clip_len]

                # Smoothly duck music to 0.28 during speech
                d_start = max(0, i0 - ramp_n)
                d_end = min(n_samples, i1 + ramp_n)
                duck_mask[i0:i1] = np.minimum(duck_mask[i0:i1], 0.28)
                if i0 > d_start:
                    ramp_down = np.linspace(1.0, 0.28, i0 - d_start, dtype=np.float32)
                    duck_mask[d_start:i0] = np.minimum(duck_mask[d_start:i0], ramp_down)
                if d_end > i1:
                    ramp_up = np.linspace(0.28, 1.0, d_end - i1, dtype=np.float32)
                    duck_mask[i1:d_end] = np.minimum(duck_mask[i1:d_end], ramp_up)

            # 3. Mix stereo background music (ducked) + centered crisp narrator voice
            left = bg[:, 0] * duck_mask * 0.58 + voice_track * 1.0
            right = bg[:, 1] * duck_mask * 0.58 + voice_track * 1.0
            stereo = np.stack([left, right], axis=1)

            # Soft-limiter to prevent any clipping
            peak = float(np.max(np.abs(stereo)))
            if peak > 0.95:
                stereo = stereo * (0.95 / peak)

            pcm_out = np.clip(stereo * 32767.0, -32768, 32767).astype(np.int16)
            with wave.open(str(mix_wav), "wb") as wf:
                wf.setnchannels(2)
                wf.setsampwidth(2)
                wf.setframerate(SAMPLE_RATE)
                wf.writeframes(pcm_out.tobytes())

            # 4. Fast stream-copy video + broadcast-mastered crisp 160kbps stereo AAC audio
            subprocess.run(
                [
                    ff,
                    "-y",
                    "-loglevel",
                    "error",
                    "-i",
                    str(mp4_path),
                    "-i",
                    str(mix_wav),
                    "-map",
                    "0:v:0",
                    "-map",
                    "1:a:0",
                    "-c:v",
                    "copy",
                    "-af",
                    "acompressor=threshold=-20dB:ratio=3:attack=5:release=80:makeup=2,volume=4.5dB,alimiter=limit=0.95",
                    "-c:a",
                    "libmp3lame",
                    "-b:a",
                    "192k",
                    "-ar",
                    "44100",
                    "-ac",
                    "2",
                    "-movflags",
                    "+faststart",
                    "-shortest",
                    str(tmp_mp4),
                ],
                check=True,
            )
            tmp_mp4.replace(mp4_path)
            print(f"  [SOUND OK] {recipe['video']} ({mp4_path.stat().st_size / (1024 * 1024):.2f} MB)", flush=True)

    print(f"Muxed AI voiceover + music into all {len(jobs)} videos in {time.perf_counter() - t_start:.1f}s.")


if __name__ == "__main__":
    import sys

    if len(sys.argv) > 1 and sys.argv[1] == "mux":
        slugs = set(sys.argv[2:]) if len(sys.argv) > 2 else None
        mux_all_videos(slugs)
    else:
        build_manifest_and_ps1()
