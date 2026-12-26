from html import escape
from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parents[1]
DESTINATIONS = {
    "Mercury", "Venus", "Earth", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune",
    "Sun", "Stellar", "MilkyWay", "LocalGG", "VirgoSC", "Laniakea", "Observable",
}


def label(text):
    if not isinstance(text, str) or not text.strip():
        raise ValueError("站名和按钮文字不能为空")
    return escape(text.strip())


def number(value, low, high):
    if type(value) not in (int, float) or not low <= value <= high:
        raise ValueError(f"请使用 {low} 到 {high} 之间的数值，收到 {value!r}")
    return str(value)


def render(config):
    destinations = config["destinations"]
    if not isinstance(destinations, dict) or not destinations:
        raise ValueError("destinations 至少需要一个目的地")
    unknown = destinations.keys() - DESTINATIONS
    if unknown:
        raise ValueError(f"未知目的地：{sorted(unknown)}")
    fields = {
        "title": label(config["title"]),
        "heightAngle": number(config["heightAngle"], -89, 89),
        "zoom": number(config["zoom"], -9, 11.3),
        "destinations": "\n".join(
            f'<button data-dest="{key}">{label(value)}</button>'
            for key, value in destinations.items()
        ),
    }
    template = (ROOT / "index.html").read_text(encoding="utf-8")
    return re.sub(r"{{(\w+)}}", lambda match: fields[match[1]], template)


if __name__ == "__main__":
    config = json.loads((ROOT / "site.json").read_text(encoding="utf-8"))
    output = ROOT / "dist"
    output.mkdir(exist_ok=True)
    (output / "index.html").write_text(render(config), encoding="utf-8")
