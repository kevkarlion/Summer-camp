# Mobile organization pass — /nosotros

A design pass over the mobile experience of the **about page**, driven by the
`impeccable` skill (critique: assessment A design review + assessment B
detector/browser evidence). The goal is a better organization on a phone:
section order, chunking, hierarchy and the parent's decision path.

## Specs

- S1 — On mobile the page must open with what the page IS: the heading and the
  lead come first, the founder portrait follows. Today the portrait sits above
  the title, so the first thing a parent meets is a face with no context.
- S2 — The portrait must not swallow the first screen: the frame keeps the
  photograph's own ratio and the title lands inside the first viewport.
- S3 — The page must offer the next step inside the body, not only in the
  footer five screens down: a primary action closes the camp story.
- S4 — The action is the site's existing conversion path (`/contacto`), with the
  same wording the home uses for it, and it must stay legible on the lake
  band (light button on the dark field).
- S5 — The change touches only `/nosotros`: no other route, navigation or
  shared component changes.

## Tasks

- T1 — S1, S2 — Mobile order: copy before portrait. Route: inline.
- T2 — S3, S4 — Primary action at the end of the camp story, paper button on
  the lake band. Route: inline.
- T3 — S5 — Verify at 390x844 and 1440x900: order, action position, no
  horizontal overflow, ES and EN. Route: inline.

## Log

L1 — "uemos nuestros skills para darle una mejor organizacion en mobile."
(The user wrote it without the initial "v": "vamos nuestros skills para darle una mejor organizacion en mobile".)

L5 — Scope corrected by the user: "te pedi solo mejroar /nosotros con los skills.
nada mas" (sic). The site-wide slices that were queued were cancelled and the
files the cancelled writer had already touched were reverted with
`git checkout`, leaving the tree clean. Only `/nosotros` is in scope from here.

L2 — Decision (implementer): the impeccable critique command requires two isolated
assessments. A (`gentle-ai-verify`, design review) and B (`gentle-ai-verify`, bundled
detector + browser evidence) were launched as two parallel background sub-agents with
self-contained briefs; neither can see the other's output. The dev server at
http://localhost:3000 was reused, no second server was started.

L3 — Context loaded through the skill launcher
(`.agents/skills/impeccable/scripts/impeccable context`): PRODUCT.md, DESIGN.md and the
incumbent visual world ("El cuaderno de campo", mineral paper + camp green + lake green,
Barlow Condensed display over Arial body) are the truth this pass is judged against.
