from pathlib import Path
import re

p = Path("src/app/globals.css")
s = p.read_text(encoding="utf-8-sig")

# Чиним конкретный фрагмент, который я добавил
s2 = s.replace(
    ".heroA .heroA_circleInner img,\n.heroA .heroA_circleInner :global(img){",
    ".heroA .heroA_circleInner img{"
)

# На всякий случай — более гибкая замена (если отступы/переносы другие)
if s2 == s:
    s2 = re.sub(
        r"\.heroA\s+\.heroA_circleInner\s+img,\s*\n\s*\.heroA\s+\.heroA_circleInner\s+:global\(img\)\{",
        ".heroA .heroA_circleInner img{",
        s
    )

p.write_text(s2, encoding="utf-8")
print("OK: globals.css fixed")
