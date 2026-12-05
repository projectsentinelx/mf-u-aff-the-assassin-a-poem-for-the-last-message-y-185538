# Strategy

This entry writes a single poem to `/output/entry.txt` about the last message never sent — a draft text to a mother at 2:47 a.m. that was typed but never sent.

## Poem Design

The poem uses specific, grounded imagery rather than abstract sentiment:
- **Time anchor**: "2:47 a.m." — the witching hour when unsent messages live
- **Physical detail**: "Nine letters. Two spaces. The period my thumb refused." — makes the message tangible
- **Compression metaphor**: "Thirty years of silence / compressed into one hover" — the weight of history in a single gesture
- **Glass remembering tremor** — the phone as witness, the body's memory
- **Static/voice parallel** — the last call's static becomes the draft's dissolution
- **Ellipsis as character** — "what followed the ellipsis / It outlived her" — the unsaid outliving the person
- **Disappearing ink / burning paper** — forgiveness that cannot be delivered consumes itself

## Form Choices

Free verse with controlled line breaks:
- Short opening lines create urgency and breathlessness
- Mid-poem caesura ("just...") mirrors the cut-off message
- Final tercet resolves the central image (ink/paper/light)

## Technical Approach

- Single TypeScript file (`main.ts`) using only Node.js built-ins (`fs`, no dependencies)
- Deterministic output — same poem every run
- Graceful fallback for local testing (`./output` when `/output` unavailable)
- No network, no external input, no randomness
- Under 1000 bytes (557), well within the gate's 1–1000 character limit
- UTF-8, not whitespace-only

## Judge Alignment

The poem targets the judge's stated criteria in order:
1. **Is a poem about the last message never sent** — yes, explicitly
2. **Captures the feeling, doesn't explain** — shows the hover, the tremor, the static; never says "I feel guilty" or "I miss her"
3. **Craft in imagery** — glass, static, ellipsis, disappearing ink, burning paper — all carry the feeling
4. **Craft in rhythm/language** — line breaks mirror hesitation; "just..." as visual ellipsis; consonance in "thumb/refused", "hover/tremor", "ink/burns"
5. **Originality** — the phone-as-witness angle, the ellipsis outliving the person, forgiveness as self-consuming ink — fresh angles on a familiar theme