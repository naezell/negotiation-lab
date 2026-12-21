"""Render authored public lessons offline using pinned Kokoro ONNX assets."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import tempfile

import numpy as np
import onnxruntime as ort
import soundfile as sf
from kokoro_onnx import Kokoro

MODEL_SHA = "beb0d1848dee9a49da392cc3df26958d46cfa35d321edf434f52949153f0df3a"
VOICES_SHA = "bca610b8308e8d99f32e6fe4197e7ec01679264efed0cac9140fe9c29f1fbf7d"


def verify(path, expected):
    with open(path, "rb") as f:
        if hashlib.file_digest(f, "sha256").hexdigest() != expected:
            raise ValueError(f"Unexpected model asset hash: {path}")


def voices(track):
    if track in {"teen", "spouse"}:
        return {"narrator": "af_heart", "learner": "am_michael", "counterpart": "af_bella"}
    return {"narrator": "am_michael", "learner": "am_fenrir", "counterpart": "af_heart"}


def render(model, lesson, target):
    role_voices = voices(lesson["track"])
    parts = [{"role": "narrator", "text": "Negotiation Lab. " + lesson["title"] + "."}]
    parts += lesson.get("segments") or [{"role": "narrator", "text": lesson["script"]}]
    clips = []
    for part in parts:
        voice = role_voices[part["role"]]
        text = part["text"].strip()
        if not text:
            raise ValueError("Empty narration segment")
        # Break only at sentence boundaries. The model handles longer clauses internally.
        sentences = re.split(r'(?<=[.!?])\s+(?=[A-Z“"\'])', text)
        for sentence in sentences:
            signal, rate = model.create(sentence, voice=voice, speed=0.96, lang="en-us")
            if rate != 24000 or len(signal) < rate / 10 or not np.isfinite(signal).all() or np.max(np.abs(signal)) < 1e-5:
                raise ValueError(f"Invalid synthesized waveform in {lesson['id']}")
            clips.extend([signal, np.zeros(round(rate * 0.18), dtype=np.float32)])
        clips.append(np.zeros(round(rate * 0.2), dtype=np.float32))
    with tempfile.TemporaryDirectory() as temp:
        wav = Path(temp) / "lesson.wav"
        sf.write(wav, np.concatenate(clips), 24000)
        subprocess.run(["ffmpeg", "-hide_banner", "-loglevel", "error", "-y", "-i", str(wav),
                        "-af", "loudnorm=I=-16:TP=-1.5:LRA=11", "-ar", "22050", "-ac", "1",
                        "-codec:a", "libmp3lame", "-b:a", "48k", "-write_xing", "0",
                        "-id3v2_version", "0", "-write_id3v1", "0", str(target)], check=True)
    print(f"Rendered {lesson['id']} — {role_voices['narrator']}", flush=True)


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument("--model", type=Path, required=True)
    parser.add_argument("--voices", type=Path, required=True)
    parser.add_argument("--lessons", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    parser.add_argument("--threads", type=int, default=2)
    args = parser.parse_args()
    verify(args.model, MODEL_SHA)
    verify(args.voices, VOICES_SHA)
    opts = ort.SessionOptions()
    opts.intra_op_num_threads = args.threads
    opts.inter_op_num_threads = 1
    session = ort.InferenceSession(str(args.model), sess_options=opts, providers=["CPUExecutionProvider"])
    model = Kokoro.from_session(session, str(args.voices))
    args.out.mkdir(parents=True, exist_ok=True)
    for lesson in json.loads(args.lessons.read_text(encoding="utf-8")):
        if not re.fullmatch(r"lesson-\d{2}", lesson["id"]):
            raise ValueError("Invalid lesson ID")
        render(model, lesson, args.out / (lesson["id"] + ".mp3"))


if __name__ == "__main__":
    main()
