#!/usr/bin/env python3
"""
Generate bundled Vietnamese (vi) and English (en) MP3 audio clips for all static greetings
and curated lesson questions so pronunciation works 100% reliably on every browser/device
without Referer/CORS blocking.
"""
import hashlib
import json
import os
import re
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AUDIO_DIR = ROOT / "public" / "audio"
MANIFEST_TS = ROOT / "src" / "data" / "audioManifest.ts"


def clean_speech_text(raw: str) -> str:
    # Keep identical normalization logic with src/utils/sound.ts
    text = re.sub(r"[\U0001F300-\U0001FAFF\u2600-\u27BF]", " ", raw)
    text = re.sub(r"___+", " chỗ trống ", text)
    text = text.replace("×", " nhân ").replace("÷", " chia ").replace("−", " trừ ")
    text = re.sub(r"\s+", " ", text).strip()
    return text


def make_key(lang: str, cleaned: str) -> str:
    h = hashlib.sha1(f"{lang}:{cleaned}".encode("utf-8")).hexdigest()[:12]
    return f"{lang}_{h}"


def extract_strings_from_ts(file_path: Path, field_name: str) -> list[str]:
    content = file_path.read_text(encoding="utf-8")
    # Match single-quoted strings like speechText: '...'
    matches = re.findall(rf"{field_name}:\s*'([^']+)'", content)
    return matches


def collect_phrases() -> list[tuple[str, str]]:
    phrases: list[tuple[str, str]] = []

    # Static Welcome / Parent / Navigation Vietnamese phrases
    vi_static = [
        "Xin chào! Hôm nay bạn nào học thế nhỉ? Con hãy chạm vào tên của mình nhé!",
        "Xin chào hai anh em! Đây là giọng đọc tiếng Việt của Học Viện Hai Thế Giới!",
        "Chào Công chúa Công Chúa Nhỏ! Chúng mình vào Vương Quốc Công Chúa học thôi nào!",
        "Chào Chỉ huy Chỉ Huy Nhí! Trạm Vũ Trụ Khối Vuông đã sẵn sàng!",
        "Chào công chúa nhỏ! Chúng mình vào Vương Quốc Công Chúa học thôi nào!",
        "Chào chỉ huy nhí! Trạm Vũ Trụ Khối Vuông đã sẵn sàng!",
        "Chào Công Chúa Nhỏ! Bấm 2 biểu tượng bí mật để mở cửa nhé!",
        "Chào Chỉ Huy Nhí! Bấm 2 biểu tượng bí mật để mở cửa nhé!",
        # Girl math prompts
        "Con nhìn xem đây là hình gì nhé?",
        "Con nhìn đồng hồ xem đang là mấy giờ đúng nào?",
        "Con hãy đếm xem có tất cả bao nhiêu bông hoa nhé!",
        "Con hãy đếm xem có tất cả bao nhiêu quả dâu nhé!",
        "Con hãy đếm xem có tất cả bao nhiêu chú bướm nhé!",
        "Con hãy đếm xem có tất cả bao nhiêu ngôi sao nhé!",
        "Con hãy đếm xem có tất cả bao nhiêu chiếc bánh kem nhé!",
        "Con hãy đếm xem có tất cả bao nhiêu bé mèo nhé!",
        "Con hãy đếm xem có tất cả bao nhiêu quả bóng bay nhé!",
        "Con hãy đếm xem có tất cả bao nhiêu quả táo nhé!",
        # Boy math clock prompt
        "Đồng hồ trên trạm vũ trụ đang chỉ mấy giờ mấy phút?",
    ]
    for p in vi_static:
        phrases.append(("vi", p))

    girl_ts = ROOT / "src" / "data" / "questionsGirl.ts"
    boy_ts = ROOT / "src" / "data" / "questionsBoy.ts"

    for p in extract_strings_from_ts(girl_ts, "speechText"):
        phrases.append(("vi", p))
    for p in extract_strings_from_ts(girl_ts, "prompt"):
        if "${" not in p:
            phrases.append(("vi", p))
    for p in extract_strings_from_ts(girl_ts, "englishSpeech"):
        phrases.append(("en", p))

    for p in extract_strings_from_ts(boy_ts, "prompt"):
        if "${" not in p:
            phrases.append(("vi", p))
    for p in extract_strings_from_ts(boy_ts, "englishSpeech"):
        phrases.append(("en", p))

    # Deduplicate by (lang, cleaned)
    seen: set[tuple[str, str]] = set()
    unique: list[tuple[str, str]] = []
    for lang, raw in phrases:
        cleaned = clean_speech_text(raw)
        if not cleaned or len(cleaned) > 190:
            continue
        k = (lang, cleaned)
        if k not in seen:
            seen.add(k)
            unique.append((lang, cleaned))
    return unique


def download_tts(lang: str, text: str, dest: Path) -> bool:
    if dest.exists() and dest.stat().st_size > 500:
        return True
    q = urllib.parse.quote(text)
    url = f"https://translate.google.com/translate_tts?ie=UTF-8&tl={lang}&client=tw-ob&q={q}"
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36"
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            if resp.status == 200:
                data = resp.read()
                if len(data) > 400:
                    dest.write_bytes(data)
                    return True
    except Exception as exc:
        print(f"WARN failed [{lang}] {text[:40]}: {exc}")
    return False


def main():
    AUDIO_DIR.mkdir(parents=True, exist_ok=True)
    phrases = collect_phrases()
    print(f"Found {len(phrases)} unique phrases to synthesize...")

    manifest: dict[str, str] = {}
    ok_count = 0
    for idx, (lang, cleaned) in enumerate(phrases, 1):
        key = make_key(lang, cleaned)
        out_file = AUDIO_DIR / f"{key}.mp3"
        if download_tts(lang, cleaned, out_file):
            manifest[f"{lang}:{cleaned}"] = f"./audio/{key}.mp3"
            ok_count += 1
        if idx % 15 == 0:
            print(f"  Progress: {idx}/{len(phrases)} ({ok_count} ok)")
        time.sleep(0.08)

    ts_lines = [
        "// Auto-generated bundled Vietnamese & English audio manifest",
        "export const BUNDLED_AUDIO_MAP: Record<string, string> = "
        + json.dumps(manifest, ensure_ascii=False, indent=2)
        + ";",
        "",
    ]
    MANIFEST_TS.write_text("\n".join(ts_lines), encoding="utf-8")
    total_kb = sum(f.stat().st_size for f in AUDIO_DIR.glob("*.mp3")) / 1024
    print(f"Done! Synthesized {ok_count}/{len(phrases)} clips ({total_kb:.1f} KB total).")


if __name__ == "__main__":
    main()
