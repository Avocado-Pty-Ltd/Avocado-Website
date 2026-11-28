---
name: Avocado Digital
description: Session Sleeve. A flat gold field, black bands, a clean white work room, duotone photography cropped hard to an edge, a high-contrast sentence-case serif for display over a precise grotesk, softly rounded objects.
colors:
  gold: "#caa75c"
  gold-deep: "#b8954b"
  ink: "#0c0c0c"
  ink-soft: "#3a2e14"
  on-ink-soft: "#d9c79c"
  paper: "#ffffff"
  on-paper-soft: "#4a4a46"
  field-on-ink: "#1a1710"
  placeholder-on-ink: "#a08f69"
  error-on-ink: "#f0a08c"
  error-stroke: "#e7836b"
typography:
  display:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(72px, 9.6vw, 148px)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(44px, 5.4vw, 80px)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "-0.02em"
  title-display:
    fontFamily: "Gloock, Georgia, serif"
    fontSize: "clamp(32px, 3.8vw, 56px)"
    fontWeight: 400
    lineHeight: 0.92
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Hanken Grotesk, Helvetica Neue, sans-serif"
    fontSize: "22px"
    fontWeight: 700
    lineHeight: 1.25
  lede:
    fontFamily: "Hanken Grotesk, Helvetica Neue, sans-serif"
    fontSize: "clamp(20px, 1.6vw, 24px)"
    fontWeight: 400
    lineHeight: 1.5
  body:
    fontFamily: "Hanken Grotesk, Helvetica Neue, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.55
  button:
    fontFamily: "Hanken Grotesk, Helvetica Neue, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1
  label:
    fontFamily: "Hanken Grotesk, Helvetica Neue, sans-serif"
    fontSize: "14px"
    fontWeight: 600
    lineHeight: 1.45
rounded:
  sm: "10px"
  md: "12px"
  lg: "20px"
  pill: "999px"
spacing:
  edge: "clamp(20px, 4.4vw, 64px)"
  section: "clamp(88px, 11vw, 168px)"
  head-gap: "clamp(48px, 6vw, 88px)"
  column-gap: "clamp(40px, 6vw, 96px)"
  grid-gap: "clamp(16px, 2vw, 28px)"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.gold}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "18px 26px"
  button-primary-hover:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
  button-on-ink:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "18px 26px"
  button-on-ink-hover:
    backgroundColor: "transparent"
    textColor: "{colors.gold}"
  nav-cta:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.gold}"
    rounded: "{rounded.pill}"
    padding: "11px 18px"
  title-line:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.gold}"
    typography: "{typography.title-display}"
    padding: "clamp(18px, 2vw, 28px) 18px"
  title-line-active:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
  sleeve:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.gold}"
    rounded: "{rounded.lg}"
  sleeve-field:
    backgroundColor: "{colors.gold-deep}"
    textColor: "{colors.ink}"
    rounded: "{rounded.lg}"
  photo-figure:
    backgroundColor: "{colors.gold}"
    rounded: "{rounded.lg}"
  form-panel:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.gold}"
    rounded: "{rounded.lg}"
    padding: "clamp(28px, 3.5vw, 52px)"
  input-field:
    backgroundColor: "{colors.field-on-ink}"
    textColor: "{colors.gold}"
    rounded: "{rounded.sm}"
    padding: "14px 15px"
---

# Design System: Avocado Digital

## Overview

**Creative North Star: "The Session Sleeve"**

Every surface is a record sleeve with the builders on the cover. A flat gold field owns the opening and the close; black arrives in whole bands and solid objects; the work sits in a clean white room so the products read like shipped software rather than signage. Photography is real studio photography of the people who build the work, pushed through a black-and-gold duotone and cropped hard to one edge of its frame. Two voices, both sentence case: a high-contrast serif (Gloock) for every display role, and a precise grotesk (Hanken Grotesk) for reading, labels, buttons and forms.

The system was steered here deliberately. An earlier pressing set condensed heavy caps on a fixed tilt with square corners everywhere, and read as construction signage; the user asked for "less construction company, more software company". The tilt and the caps are gone, objects took soft corners, and the work moved into a white room. The display voice was then chosen by the user in a live variant session: Gloock, a high-contrast serif at its single weight, replacing the semibold grotesk display. The gold field, black ink, duotone and the sleeve metaphor survive unchanged. Proof is still presented as numbered sessions (sleeves with a catalogue number in the corner), and controls still behave like title lines on a track listing that reverse out of their band. The binding gold geometric wordmark sits in black on gold and in gold on black.

Density is low and confident: big gutters, generous section rhythm, one claim per band. Motion is reserved; the hero has one authored entrance (the founder photograph slides in, the claim settles upward), and everything else is state feedback.

**Key Characteristics:**
- Three rooms: gold field, black bands, and one white room for the work.
- Gloock (400, -0.02em, 0.92) for every display role; Hanken Grotesk for everything read, labelled or pressed. All sentence case. Nothing is tilted.
- Real studio photography in a black-and-gold duotone, cropped hard to a frame edge, with a fine halftone dot screen.
- Softly rounded objects (20px sleeves and form, 12px fill bands, 10px inputs) and fully round pill buttons.
- Flat at rest; sleeves lift with a soft offset shadow on hover.
- Numbered sessions (catalogue marks) as the proof device.

## Colors

Gold and black carry the brand; white is the quiet room where the work is shown.

### Primary
- **Session Gold** (gold): the field. Page background of the hero and closing band, text and controls on black bands, the reversal fill of an active title line, the wordmark on black. It is the wordmark's own gold, so field and logo are one material.
- **Pressed Gold** (gold-deep): fill of "field" sleeves, so a gold object reads as an object on any room.

### Neutral
- **Sleeve Black** (ink): display and body type on gold and white, black bands, buttons on gold, the form panel, sleeves, focus outlines. A pure `#000` variant is used for one product-screen sleeve so the screenshot sits seamlessly.
- **Tobacco** (ink-soft): secondary text on gold (aside copy in the closing band). Tinted from the field.
- **Parchment Gold** (on-ink-soft): secondary text on black (summaries, liner-note body, footer links, meta on black sleeves).
- **Paper** (paper): the work room's background, the only white surface.
- **Graphite** (on-paper-soft): secondary text in the white room; a warm grey that sits with the gold sleeves.
- **Lacquer** (field-on-ink): input fill inside the black form panel, a breath warmer than black so the field reads as a well.
- **Faded Gold** (placeholder-on-ink): input placeholder text on black.
- **Error** (error-on-ink, error-stroke): status text and invalid-input border on black. The only hue outside the gold, black and white axis; validation only.

Hairlines on black are gold at 35% opacity (`rgba(202,167,92,.35)`); input borders at 45%.

### Named Rules
**The Tinted Secondary Rule.** Secondary text takes a tint of the room it sits in: Tobacco on gold, Parchment Gold on black, Graphite on white. Never a cool or neutral grey.

**The Three Rooms Rule.** A band is gold, black or white, flat and full-bleed. Gold opens and closes the page; white is reserved for showing work; black carries the explaining bands, the form and the footer. No tints between rooms, no gradient fills.

## Typography

**Display Font:** Gloock 400 (with Georgia, serif), loaded from Google Fonts
**Body Font:** Hanken Grotesk 400 to 700 (with Helvetica Neue, sans-serif), loaded from Google Fonts

**Character:** A high-contrast serif for the claims and a plain grotesk for the reading. Gloock gives the titles the weight of a pressed sleeve cover at a single 400 weight; Hanken Grotesk keeps everything functional precise and product-like. Every display role takes the serif through one shared display style; nothing below title size does.

### Hierarchy
- **Display** (Gloock 400, clamp 72 to 148px, 0.92, -0.02em): the hero claim (clamp 56 to 88px under 760px). The closing "Start a project." runs at clamp 56 to 108px. One per page end.
- **Headline** (Gloock 400, clamp 44 to 80px, 0.92, -0.02em): one section title per band.
- **Title Display** (Gloock 400, clamp 32 to 56px, 0.92, -0.02em): title-line names; sleeve titles run at clamp 34 to 64px (32 to 48px under 760px).
- **Title** (Hanken Grotesk 700, 22px, 1.25): liner-note headings; the form heading runs at 26px, the sent confirmation at 30px.
- **Lede** (Hanken Grotesk 400, clamp 20 to 24px, 1.5): the one plain sentence under the hero claim, max 32ch. Section intros use 19px, max 36 to 46ch.
- **Body** (400, 18px, 1.55; 17px under 760px): reading copy, max 52ch.
- **Button** (600, 17px, 1): button and nav labels.
- **Label** (600, 14px): sleeve catalogue numbers ("AVO 01 · Product · Legal"). Field labels 15px/600; footer column heads 13px/600. Sentence case, never tracked caps.

### Named Rules
**The Two Voices Rule.** Gloock sets display roles only (hero, section headlines, title-line names, sleeve titles, the closing call). Reading text, labels, buttons, nav and form text are always Hanken Grotesk. The serif never drops to body or label size, and display is never bolded; Gloock has one weight.

**The Sentence Case Rule.** Every role, display included, is sentence case. No uppercase transforms, no tracked-out caps labels.

**The Level Line Rule.** Nothing is rotated. Titles, labels and controls sit on the horizontal.

## Layout

The page is a stack of full-bleed bands at a section rhythm of clamp 88 to 168px, padded to a shared edge gutter (clamp 20 to 64px), in the order gold hero, black "What we build", white "The work", black liner notes, gold "Start a project", black footer. The hero splits 40/60: a full-height duotone photograph of the founder on the left, gold field on the right with the header, the claim, the lede and the primary action anchored to the bottom.

Section heads are two-part: headline on one side and a short intro on the other, aligned to the baseline, with clamp 48 to 88px below. Work is a 12-column sleeve grid with deliberately unequal spans (7/5, 5/7, then a centred 8-span 16:9 sleeve) so the sleeves sit like a crate of records rather than a row of equal tiles. Liner notes flow in two balanced text columns (min 260px), with a 4:3 duotone photograph under the section intro. The closing band carries a 16:10 duotone photograph (max 520px) under the contact lines. Photograph figures sit 44px below the text they follow.

At 1100px the two-part heads, notes and contact split stack to one column and secondary nav links hide. At 760px the hero becomes photograph-over-copy (photograph 46svh, min 300px), the header turns into a gold bar with only the "Start a project" pill, and every sleeve becomes a full-width square.

## Elevation & Depth

Flat at rest, lifted on touch. Depth comes from the ink inversion between rooms, duotone photography multiplied into the field, a fine halftone dot screen over photographs (a material the wordmark carries), and one soft offset shadow that appears only when a sleeve is hovered.

### Shadow Vocabulary
- **Sleeve lift** (`box-shadow: 0 24px 48px -24px rgba(12,12,12,.45)`): sleeve hover only, paired with a 6px rise. Soft and offset downward, never a hard edge.
- **Ink outline** (`box-shadow: inset 0 0 0 2px <ink or gold>`): hover state of a solid pill button, which empties to an outline of its own ink. A border substitute, not elevation.
- **Field focus** (`box-shadow: 0 0 0 2px #caa75c`): focus ring on inputs inside the black form.

### Named Rules
**The Flat Until Touched Rule.** Surfaces carry no shadow at rest. Only a hovered sleeve casts one; buttons answer hover by emptying to an outline.

## Shapes

Soft, consistent corners on objects; full-bleed bands stay square. Sleeves and the form panel are 20px; the title-line fill band is 12px; inputs and selects are 10px; buttons and the nav call to action are full pills (999px). Photographs inside a sleeve are cropped hard against its edges and inherit its rounded clip; they are never inset with margins or framed. Free-standing photograph figures in a band take the 20px object corner; the hero photograph is full-bleed and square. Lines are 1px gold hairlines at 35% on black, ruling the track listing, credits and footer. List bullets are 6px solid gold squares. The sleeve is the signature silhouette: a square (1:1), with a 16:9 variant for a single wide pressing.

## Components

### Buttons
Solid, round-ended and certain; they empty to an outline when touched.
- **Shape:** full pill (999px).
- **Primary:** Sleeve Black fill, Session Gold text, 600 17px, 18px by 26px, followed by an 18px square-capped arrow.
- **Hover / Focus:** fill goes transparent, text takes the ink, a 2px inset outline in the ink appears, the arrow slides 4px right (0.25s, ease-out-expo `cubic-bezier(.16,1,.3,1)`). Active presses down 1px. Focus is a 3px outline offset 3px in the band's ink.
- **On black:** the exact inverse (gold fill, black text, gold outline on hover).
- **Text link:** 600 weight, underlined at 1px with 0.22em offset; hover thickens to 2px.

### Title Lines (signature control)
The track listing on black. Each line is a full-width row ruled by gold hairlines: a sentence-case display name on the left, a one-line summary in Parchment Gold on the right. Hover or open fills the row with a 12px-rounded gold band rising from the bottom (scaleY, 0.45s) and reverses both texts to black. One line is open at a time; the detail (paragraph, square-bulleted list, text link) opens below in the right column.

### Sleeves (signature card)
The proof object: 20px corners, no border, no shadow at rest.
- **Black sleeve:** Sleeve Black fill, gold title, Parchment Gold meta.
- **Field sleeve:** Pressed Gold fill, black title and meta.
- **Anatomy:** a sentence-case display title at bottom-left (6% / 8%) or top-left; a catalogue number ("AVO 0n · Kind · Audience") at top-left in 14px/600; a short meta block (bold status line plus one sentence) opposite the title; a duotone photograph, video or product mark cropped hard into one corner or edge.
- **Hover:** lifts 6px and casts the sleeve-lift shadow (0.5s ease-out-expo).
- **Placeholder state (not system):** a pending case study renders as a pale `#f4f4f1` sleeve with a 1px inset hairline at 14% ink and Graphite meta. It marks missing content and is removed when real work lands; it is not a sleeve variant for new surfaces.

### Photo Figures
Real studio photographs, never stock or generated. Every figure is a gold well with the image in grayscale (contrast 1.15, brightness 1.02) multiplied into it, plus the 4px halftone dot screen over the top. Figures crop with object-fit cover and a per-image focal point.
- **Hero photograph:** full-height left column of the hero, square-edged, full-bleed.
- **Band figures:** 20px corners; 4:3 in liner notes, 16:10 at max 520px in the closing band.
- **Sourcing:** supplied photographs live in the studio image folder as WebP with an embedded origin record beside each file.

### Inputs / Fields
- **Style:** Lacquer fill, 1px gold border at 45%, 10px corners, 14px by 15px, 17px gold text; labels 15px/600 gold above.
- **Hover / Focus:** border becomes solid gold; focus adds a 2px gold ring and drops the outline.
- **Error:** border goes to the error stroke; status line below in error text.
- **Select:** native appearance removed, a small gold chevron drawn in.

### Form Panel
A solid black object on the gold field with 20px corners (clamp 28 to 52px padding), holding a 26px title, a one-line promise and the fields. On success the body is replaced by a short confirmation.

### Navigation
Black wordmark top-left of the gold field; 16px/500 links with underline on hover; a compact black "Start a project" pill (11px by 18px) as the last item. Under 760px only the wordmark and pill remain.

### Footer
A black band: gold wordmark and one sentence, three link columns (13px/600 heads, 16px Parchment Gold links that turn gold and underline on hover), a hairline, and a legal line at 14px.

## Do's and Don'ts

### Do:
- **Do** open and close the page on the gold field (#caa75c), carry explanation on black, and show work in the white room.
- **Do** set every display role in Gloock 400, sentence case, -0.02em tracking, 0.92 line-height, level; set everything else in Hanken Grotesk.
- **Do** use real studio photographs of the people and the work, push every one through the duotone (grayscale, contrast 1.15, multiplied into the field) with the halftone screen, and crop it hard to an edge of its frame.
- **Do** tint secondary text from its room: Tobacco (#3a2e14) on gold, Parchment Gold (#d9c79c) on black, Graphite (#4a4a46) on white.
- **Do** use the four corner steps exactly: 20px objects, 12px fill bands, 10px inputs, pill buttons.
- **Do** present work and products as numbered sleeves in the unequal 12-column crate.
- **Do** make controls reverse out of their band (gold fill on black, black fill on gold) for hover and active.
- **Do** keep the hero entrance as the one authored motion moment and honour reduced motion.

### Don't:
- **Don't** set display type in condensed caps or rotate any text; that read as construction signage and was removed at the user's request.
- **Don't** use gradients as fills, glows, or shadows at rest. The halftone dot screen and the drawn select chevron are the only gradient-built marks, and both are texture or glyph, not fill.
- **Don't** introduce a cool grey or a new accent hue; validation red is the only exception.
- **Don't** build rows of equal service cards or chip tags; use title lines and sleeves. Pills are for buttons only.
- **Don't** show colour photography raw; duotone or nothing.
- **Don't** replace or recolour the geometric wordmark beyond black on gold and gold on black.
