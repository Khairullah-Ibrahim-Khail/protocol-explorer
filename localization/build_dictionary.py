# -*- coding: utf-8 -*-
"""Build localization/dictionary.json for the expanded protocol lessons.

The app ships in Pashto (ps) and English. English is the source text, so only
Pashto needs translations. They live in localization/dictionary_ps.json
(English source string -> Pashto) and are written here as {"<English>": {"ps": "<Pashto>"}},
the format inject_translations.js reads.

Usage (from the repository root):
    python localization/build_dictionary.py
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
PS_FILE = os.path.join(HERE, 'dictionary_ps.json')
OUT_FILE = os.path.join(HERE, 'dictionary.json')


def build():
    with open(PS_FILE, encoding='utf-8') as f:
        ps = json.load(f)
    return {en: {'ps': value} for en, value in ps.items()}


if __name__ == '__main__':
    data = build()
    with open(OUT_FILE, 'w', encoding='utf-8') as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    print(f"Generated dictionary.json with {len(data)} Pashto entries.")
