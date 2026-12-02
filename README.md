# Ènvoque Tenant Handbook: the journey

A full-width scrolling microsite of the Ènvoque Tenant Handbook, "Your Leasing Journey Reimagined", in the style of the Brand Guide and Landlord Handbook journeys. Hero colour is Property Management Ivy Green, measured from the print book.

**Status: complete. All 13 print sheets (24 pages) are carried: intro, The meaning of Ènvoque, Welcome, Meet your leasing journey, The fundamentals, Who you deal with, Real talk, Tenant power moves, Tenant myth busters, Jargon and lingo, Vacating like a legend, and the back cover.** Built one chapter at a time, each verified before the next. The print replica lives in the sibling repo `envoque-tenant-handbook`.

## Source and copy
Copy follows the printed handbook, every word carried. Typos are corrected and em and en dashes become full stops or commas. Every change is logged in `corrections.md` (kept outside the public repo until approved).

## Rules carried from the Brand Guide and Landlord journeys
- Never put overflow on `html` (it breaks position:sticky). Clip locally.
- Reveal state class is `.is-in`, never a layout class name.
- Nothing under 11px, no black text. White or light tints only.
- Every Panchang heading is sized `min(clamp(), (100vw - 2*pad) / N)` where N is the widest unbreakable line in em, measured from the real font.
- Only the pinned section on screen drives its beats.

## Local preview
`python3 -m http.server 8822` here, then open http://localhost:8822/
