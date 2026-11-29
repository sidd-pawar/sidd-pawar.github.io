#!/usr/bin/env python3
"""Blog helper — plain Python 3, nothing to install.

Create a new post (also refreshes the index):
    python3 tools/posts.py new "What I learned about dbt" --category Event

Rebuild posts/index.json after editing or deleting posts:
    python3 tools/posts.py index

Categories: Learning | Reading | Event | "Project log"
Files starting with "_" (like _template.md) and posts with `draft: true` are skipped.
"""
import argparse
import datetime
import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parent.parent
POSTS = ROOT / "posts"

TEMPLATE = '''---
title: "{title}"
category: {category}
tags: []
summary: "One line that appears on the card."
draft: false
---

Write here in Markdown.

## What it was

## What I took away

1.
2.
3.

## What I'll do with it
'''


def slugify(text):
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def read_front_matter(path):
    text = path.read_text(encoding="utf-8")
    match = re.match(r"^---\s*\n(.*?)\n---\s*\n", text, re.S)
    meta = {}
    if not match:
        return meta
    for line in match.group(1).splitlines():
        if ":" not in line:
            continue
        key, value = line.split(":", 1)
        value = value.strip()
        if value.startswith("[") and value.endswith("]"):
            value = [t.strip().strip("\"'") for t in value[1:-1].split(",") if t.strip()]
        else:
            value = value.strip("\"'")
        meta[key.strip()] = value
    return meta


def build_index():
    items = []
    for path in sorted(POSTS.glob("*.md")):
        if path.name.startswith("_"):
            continue
        meta = read_front_matter(path)
        if str(meta.get("draft", "")).lower() in ("true", "yes"):
            continue
        items.append({
            "slug": path.stem,
            "date": meta.get("date", path.stem[:10]),
            "title": meta.get("title", path.stem),
            "category": meta.get("category", "Learning"),
            "tags": meta.get("tags", []),
            "summary": meta.get("summary", ""),
        })
    items.sort(key=lambda p: (p["date"], p["slug"]), reverse=True)
    (POSTS / "index.json").write_text(json.dumps(items, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"posts/index.json updated — {len(items)} post(s)")


def new_post(title, category):
    today = datetime.date.today().isoformat()
    path = POSTS / f"{today}-{slugify(title)}.md"
    if path.exists():
        raise SystemExit(f"{path.name} already exists")
    path.write_text(TEMPLATE.format(title=title.replace('"', '\\"'), category=category), encoding="utf-8")
    print(f"Created {path.relative_to(ROOT)} — open it, write, save, refresh the browser.")
    build_index()


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd", required=True)
    n = sub.add_parser("new", help="create a new post")
    n.add_argument("title")
    n.add_argument("--category", default="Learning")
    sub.add_parser("index", help="rebuild posts/index.json")
    args = ap.parse_args()
    if args.cmd == "new":
        new_post(args.title, args.category)
    else:
        build_index()
