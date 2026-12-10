// Shared catalog of web apps and desktop downloads for both the dashboard
// (index.html) and the 3D stock room view (stockroom.html).
//
// Web apps:
// - repo: GitHub repo name (used for the link and the last-updated date)
// - url: optional override if the app lives somewhere other than /<repo>/
// - wrap: stock-room packet wrapper (stripe, kraft, check, dots, gloss, band, wave)
// - features: bullet points shown in the details modal
// - shot: optional screenshot path; web apps fall back to a live preview
// - wip: true marks the tool as "Work in progress"
// - floor: true places it in Side projects (and on the floor pallet in stockroom.html)
// - offline: optional single-file HTML build inside the app's folder for offline download
const OWNER = "mylandurray";
const APPS = [
  {
    repo: "browser-vdp",
    name: "PressFlow VDP",
    blurb: "Variable data printing in the browser. Merge spreadsheets, sequential numbers, QR codes and Code 128 barcodes onto press-ready PDFs in true CMYK.",
    section: "Prepress",
    tags: ["VDP", "CMYK", "Numbering"],
    features: [
      "Non-destructive PDF overlay: original vectors, fonts, CMYK profiles and TrimBox/BleedBox stay untouched",
      "Import CSV/XLSX spreadsheets or run standalone multi-counter sequential numbering",
      "Visual mm editor with blank-line suppression, custom TTF/OTF fonts, longest-value overflow check and JSON presets",
      "Single-up or N-Up Cut & Stack imposition with crop marks and chunked batch export"
    ],
    wrap: "dots"
  },
  {
    repo: "bleedline",
    name: "Bleedline",
    blurb: "Add mirrored or stretched bleed and trim marks to finished-size artwork. Drop in a PDF, JPG or PNG, get a print-ready PDF back.",
    section: "Prepress",
    tags: ["PDF", "Bleed", "Offline"],
    features: [
      "Mirrored or stretched edge bleed, sized in mm",
      "Optional trim marks on the output",
      "Takes PDF, JPG or PNG; returns a print-ready PDF",
      "Runs in the browser; files never leave your machine"
    ],
    offline: "Bleedline.html",
    wrap: "stripe"
  },
  {
    repo: "Sales-QuickCheck",
    name: "Sales QuickCheck",
    blurb: "Check customer artwork before quoting or booking in: finished size, bleed, resolution, RGB/CMYK, spot colours, fonts and safe zone — with one-click bleed fix.",
    section: "Sales",
    tags: ["PDF", "Preflight", "Bleed", "Offline"],
    features: [
      "Finished size, trim/bleed warnings and optional one-click Add Bleed fix",
      "Effective image resolution (ppi) and safe-zone checks, clickable on preview",
      "CMYK/RGB detection, Pantone & finishing spot swatches, and unembedded font checks",
      "Trimmed & booklet spread previews plus a copyable summary; files never leave your machine"
    ],
    offline: "QuickCheck.html",
    wrap: "check"
  },
  {
    repo: "FollowTheSheet",
    name: "How It's Done",
    blurb: "Follow one sheet through a production digital press, from feeder to finished stack.",
    section: "Explainers",
    tags: ["Walkthrough", "Digital press"],
    features: [
      "Step-by-step path of a sheet through the press",
      "Covers feeding, imaging, fusing and stacking",
      "Made for new starters and curious customers"
    ],
    wip: true,
    floor: true,
    wrap: "kraft"
  },
  {
    repo: "Mailroom",
    name: "Mailroom",
    blurb: "Turn a spreadsheet of addresses into a print-ready PDF for A4 address labels, C5 or C4 envelopes, or your own mailer design.",
    section: "Mailroom",
    tags: ["Labels", "Envelopes", "Mail merge"],
    features: [
      "A4 label sheets (Avery L7160 / J8160, 21 per sheet) or any sheet you describe",
      "Prints straight onto C5 or C4 envelopes",
      "Merges names and addresses onto your own PDF or image design",
      "Spreadsheets and addresses never leave your computer"
    ],
    offline: "mailroom.html",
    wrap: "band"
  },
  {
    repo: "ExpoPreview",
    name: "Expo Preview",
    blurb: "Lay out an exhibition stand in 3D from the stock catalogue, apply client artwork, and export a mockup PDF to send.",
    section: "Exhibitions",
    tags: ["3D", "Stands", "Mockups"],
    features: [
      "Island, peninsula, corner or inline stands with shell-scheme walls",
      "Pixlip lightboxes, backdrops, pull-ups, counters and drum tables",
      "Drop an image or PDF onto any surface for the client's artwork",
      "Exports a PDF with every view, a dimensioned floor plan and an artwork checklist"
    ],
    wrap: "wave"
  }
];

// Desktop downloads:
// Installers are published as GitHub Releases on one public repo (DOWNLOADS_REPO).
// Each tool's releases are tagged "<id>-v<version>", e.g. "kongcut-v1.4.0".
// Each release carries a Windows file (.exe/.msi/.zip) and Mac files named
// "...-mac-apple-silicon..." and "...-mac-intel..." (.dmg or .zip).
const DOWNLOADS_REPO = "downloads";
const DOWNLOADS = [
  {
    id: "kongcut",
    name: "KongCut",
    source: "KongCut",
    blurb: "Lay out tagged PDFs for the Kongsberg table. Get a matched print PDF and i-script cut file, coordinate-locked.",
    mac: "untested",
    shot: "shots/kongcut.png",
    tags: ["Cutting", "Kongsberg"],
    features: [
      "Lays out tagged PDFs on the sheet for the Kongsberg table",
      "Writes a matched print PDF and i-script cut file together",
      "Print and cut coordinates are locked to each other"
    ],
    wip: true,
    wrap: "check"
  },
  {
    id: "prepress-check",
    name: "Prepress Check",
    source: "Pre-Press-QuickCheck",
    blurb: "Preflight a PDF from the right-click menu. A popup flags missing bleed, spot colours, RGB, low-res images and unembedded fonts.",
    mac: "untested",
    shot: "shots/prepress-check.png",
    tags: ["PDF", "Preflight"],
    features: [
      "Right-click any PDF, then Prepress Check (on a Mac, drop it on the app)",
      "Flags missing trim/bleed, spot colours, RGB and overprint",
      "Low-res image check (300/150 ppi) and unembedded fonts",
      "Results in a popup in well under a second; no Python needed"
    ],
    wrap: "dots"
  }
];
