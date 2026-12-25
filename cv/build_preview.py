"""Regenerate the browser preview after replacing assets/cv.pdf. Requires PyMuPDF."""
from html import escape
from pathlib import Path
import pymupdf

root = Path(__file__).resolve().parents[1]
assets = root / "assets"
pages = []
with pymupdf.open(assets / "cv.pdf") as document:
    for number, page in enumerate(document, 1):
        filename = f"cv-{number}.svg"
        (assets / filename).write_text(page.get_svg_image(), encoding="utf-8")
        w, h = page.rect.width, page.rect.height
        label = f"Page {number} of {len(document)}"
        content = [f'    <article aria-label="{label}">',
                   f'      <img src="assets/{filename}" width="{round(w)}" height="{round(h)}" alt="">',
                   f'      <div class="sr-only">{escape(page.get_text())}</div>']
        for link in page.get_links():
            uri = link.get("uri", "")
            if not uri.startswith(("https://", "http://", "mailto:")):
                continue
            box = link["from"]
            style = (f"left:{100*box.x0/w:.3f}%;top:{100*box.y0/h:.3f}%;"
                     f"width:{100*box.width/w:.3f}%;height:{100*box.height/h:.3f}%")
            name = page.get_textbox(box).strip() or uri
            content.append(f'      <a href="{escape(uri)}" aria-label="{escape(name)}" style="{style}"></a>')
        pages.append("\n".join(content + ["    </article>"]))

template = (root / "cv/preview.template").read_text(encoding="utf-8")
(root / "cv.html").write_text(template.replace("<!-- pages -->", "\n".join(pages)), encoding="utf-8")
