// Önéletrajz sablon. A tartalom a hu.yml / en.yml fájlokban van.
// Fordítás: typst compile --input lang=en cv/cv.typ public/cv-szarvas-tamas-en.pdf
// (vagy: npm run cv). Kell hozzá a Manrope és a JetBrains Mono betűtípus.

#let lang = sys.inputs.at("lang", default: "en")
#let d = yaml(lang + ".yml")

// Színek és betűtípusok (a docx forrás alapján)
#let ink = rgb("1F2429")
#let accent = rgb("0F6E56")
#let muted = rgb("5B6470")
#let panel = rgb("F2F4F5")
#let rule = rgb("D8DCDF")
#let sans = "Manrope"
#let mono = "JetBrains Mono"

// Oldalgeometria (pt)
#let margin-x = 29pt
#let margin-y = 19pt
#let side-w = 182.7pt     // bal oszlop szélessége
#let side-top = 84.3pt    // a szürke sáv teteje az oldal tetejétől (a fejléc vonala alatt)
#let side-pad = 8pt
#let main-pad = 11pt

#set document(title: d.name + " — CV", author: "Tamás Szarvas", date: none)
#set page(
  paper: "a4",
  margin: (x: margin-x, y: margin-y),
  background: place(top + left, dx: margin-x, dy: side-top,
    rect(width: side-w, height: 100% - side-top - margin-y + 3pt, fill: panel,
      stroke: (right: 0.5pt + rule))),
)
// Sormagasság: line-top + line-bottom em. A Manrope saját metrikája 1.37 em lenne, ez egy oldalra szorítja az anyagot.
#let line-top = 0.955em
#let line-bottom = -0.295em
#set text(font: sans, size: 10pt, fill: ink, lang: lang, hyphenate: false, top-edge: line-top, bottom-edge: line-bottom)
#set par(leading: 0pt, spacing: 0pt, justify: false)

// Kis segédek: térköz előtte/utána, mint a docx bekezdéseinél
#let gap(before: 0pt, after: 0pt, body) = block(above: 0pt, below: 0pt, {
  v(before, weak: false)
  body
  v(after, weak: false)
})
#let mono-text(size: 8.5pt, fill: muted, body) = text(font: mono, size: size, fill: fill, body)
// A "CI/CD", "React/Flutter" jellegű szavakat nem törjük sorba
#let nb(s) = s.split(" ").map(w => if w.len() > 1 and "/" in w { box(w) } else { w }).join(" ")
// A tételek (hely, időszak) egyben maradnak, sortörés csak a pont utáni szóközön lehet
#let sep = h(1.2em) + "·" + h(0.6em) + " "
#let meta-line(items, fill: muted) = mono-text(fill: fill, items.map(i => box(i)).join(sep))

// Fejléc
#block(above: 0pt, below: 0pt, {
  text(size: 27pt, weight: "bold")[#d.name]
  v(1pt)
  text(size: 12pt, fill: accent)[#d.role]
})
#v(7pt)
#line(length: 100%, stroke: 0.5pt + rule)
#v(8pt)

// Bal oszlop
#let side-heading(body) = gap(before: 15pt, after: 5pt,
  text(size: 10.5pt, weight: "bold", fill: accent, body))

#let sidebar = {
  side-heading(d.labels.contact)
  for line in d.contact { gap(after: 4pt, mono-text(line)) }

  side-heading(d.labels.skills)
  for g in d.skills {
    gap(after: 1pt, text(weight: "bold")[#g.title])
    gap(after: 6pt, mono-text(nb(g.items)))
  }

  side-heading(d.labels.languages)
  for l in d.languages { gap(after: 4.5pt, l) }
}

// Jobb oszlop
#let main-heading(body, first: false) = gap(before: if first { 0pt } else { 6pt }, after: 3pt,
  block(width: 100%, stroke: (bottom: 0.75pt + accent), inset: (bottom: 4pt),
    text(size: 11pt, weight: "bold", fill: accent, body)))

#let entry-title(body, first: false) = gap(before: if first { 0pt } else { 5pt }, after: 0.5pt,
  text(size: 10.5pt, weight: "bold", body))

#let main = {
  main-heading(d.labels.profile, first: true)
  gap(after: 2pt, nb(d.profile))

  main-heading(d.labels.experience)
  for (i, e) in d.experience.enumerate() {
    entry-title(e.title, first: i == 0)
    gap(after: 2.5pt, meta-line(e.meta))
    gap(after: 0.5pt, nb(e.text))
  }

  main-heading(d.labels.projects)
  for (i, p) in d.projects.enumerate() {
    entry-title(p.title, first: i == 0)
    // Opcionális kontextus-sor (megbízás típusa, év), mint a tapasztalatoknál
    if "meta" in p { gap(after: 2.5pt, meta-line(p.meta)) }
    gap(after: 1pt, nb(p.text))
    gap(after: 0.5pt, mono-text(fill: accent, nb(p.tags.join(" · "))))
  }

  main-heading(d.labels.education)
  for e in d.education {
    entry-title(e.title, first: true)
    gap(after: 0pt, meta-line(e.meta))
  }
}

#grid(
  columns: (side-w, 1fr),
  column-gutter: 0pt,
  pad(x: side-pad, sidebar),
  pad(left: main-pad, main),
)
