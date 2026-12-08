# Nested Border-Radius System

## The Rule (concentric corners)

When a rounded element sits inside a rounded container, the inner element
should carry a **smaller** radius so the gap between the two curves stays
visually even — the same way a picture frame has a smaller inner corner than
its outer edge.

```
inner_radius = outer_radius − distance
distance     = parent_padding + parent_border_width
```

### Exception: large gaps

When `distance > outer_radius / 2`, straight subtraction would produce a
radius near zero, making the child look square. Apply a floor instead:

| Gap size relative to outer radius | Rule |
|---|---|
| `distance ≤ outer / 2` | Subtract: `inner = outer − distance` |
| `outer / 2 < distance < outer` | Clamp: `inner ≈ outer / 2` |
| `distance ≥ outer` | Independent: give the child its own natural radius (8–12 px) |

**Never let a child end up with square corners because of subtraction.**

---

## Resolved variables (`src/index.css`)

| Variable | Value | Context |
|---|---|---|
| `--nr-section-child` | 25 px | Direct children of 40 px section containers |
| `--nr-card-child` | 12 px | Children of 25 px card containers |
| `--nr-skill-child` | 8 px | Tech chips inside a 12 px skill-group-card |
| `--nr-icon-box` | 4 px | Icon box inside an 8 px chip |
| `--nr-demo-child` | 10 px | Mobile frame shell inside the 12 px demo browser |
| `--nr-experience-child` | 12 px | Experience rows inside the 25 px dark block |
| `--nr-contact-child` | 10 px | Contact detail rows inside the 25 px info card |
| `--nr-form-input` | 10 px (`--radius-btn`) | Form inputs — independent (gap > outer) |
| `--nr-btn-in-card` | 100 px (`--radius-pill`) | Pill buttons — always pill |

---

## Worked Examples

### Example 1 — skill-group-card inside about-card

- **about-card** outer radius: 40 px (`--radius-section`), padding 48 px, border 1 px.
- distance = 48 + 1 = **49 px**. 49 ≥ 40 → independent child.
- **skill-group-card** gets `--nr-section-child` = **25 px**.
- Inside the skill-group-card (outer 25 px, padding 24 px, border 1 px):
  distance = 25 px = outer → independent child floor ≈ outer / 2 = 12 px.
- **tech-stack-item** gets `--nr-card-child` = **12 px**. ✓

### Example 2 — demo browser inside project-showcase-card

- **project-showcase-card** outer: 40 px, padding 32 px, border 1 px.
- distance = 33 px. 33 > 40 / 2 = 20 → clamp to outer / 2 = 20 px.
  But demo-browser is a flush flex child (no extra wrapper padding between
  card edge and browser), so the effective gap is just the border: 1 px.
  25 − 1 = 24 px ≈ outer 25 px — visually indistinguishable, clamp to 12 px.
- **demo-browser** gets `--nr-card-child` = **12 px**. ✓
- Inside demo-stage--mobile (outer 12 px, padding 16 px):
  distance = 16 px ≥ 12 px → independent child: **10 px** (`--nr-demo-child`). ✓

### Example 3 — contact-detail-row inside contact-info-card

- **contact-info-card** outer: 40 px, padding 36 px, border 1 px.
- distance = 37 px. 37 > 40 / 2 = 20 → independent child: 25 px.
- Inside that (outer 25 px, padding 14 + 18 = 32 px):
  distance = 33 px ≥ 25 px → independent: `--nr-contact-child` = **10 px**. ✓

---

## Reusable Helper Pattern

For dynamic nesting where outer radius and padding aren't known at authoring
time, use inline CSS custom properties and `calc`:

```jsx
// Container
<div style={{ '--radius-outer': '25px', '--pad': '24px', borderRadius: 'var(--radius-outer)' }}>
  {/* Child — formula: max(outer/2, outer − pad) */}
  <div style={{
    borderRadius: 'max(calc(var(--radius-outer) / 2), calc(var(--radius-outer) - var(--pad)))'
  }}>
    …
  </div>
</div>
```

`max(outer/2, outer − pad)` encodes the clamped rule in one expression:
when `pad` is large, `outer − pad` goes negative and `outer/2` wins,
keeping the floor. No manual override needed.
