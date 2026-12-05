---
name: update-cv
description: Update the CV text in cv/*.yml and rebuild the CV PDFs in public/ with Typst.
disable-model-invocation: true
---

# Update CV

The CV PDFs are built from `cv/` with Typst: `cv/cv.typ` is the layout (Manrope + JetBrains Mono), `cv/hu.yml` and `cv/en.yml` hold the text.

1. Edit the text in **both** `cv/hu.yml` and `cv/en.yml`. Layout changes go to `cv/cv.typ`.
2. Run `npm run cv`. It needs `typst` (`brew install typst`) and the Manrope and JetBrains Mono fonts installed; Typst warns about an unknown font family if one is missing, so do not commit a PDF built with that warning.
3. Check both PDFs are exactly 1 page and use only Manrope and JetBrains Mono (`pdffonts`, or open them and look). If the content overflows, shorten the text before touching the line height.
4. The output names `public/cv-szarvas-tamas-hu.pdf` and `public/cv-szarvas-tamas-en.pdf` must not change: the links are built per locale from them.
5. `npm run build` and confirm both PDFs are in `dist/`.
6. Commit only if the user asks.
