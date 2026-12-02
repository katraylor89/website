# Haviticus — image sizes

"Make it" = 2× the on-screen size, so images stay sharp on phones and high-res screens.

| Area | Shows on screen at (desktop) | Make it | Shape | File type |
|---|---|---|---|---|
| Header (top left) | 331 × 97 | **700 × 200** | about 3.5 : 1 | PNG, transparent |
| Image slot A (right of box 1) | 510 × 180 | **1020 × 360** | about 2.8 : 1 | PNG, transparent |
| Image slot B (left of box 2) | 510 × 180 | **1020 × 360** | about 2.8 : 1 | PNG, transparent |
| Image slot C (under box 3, beside reviews) | 510 × 274 | **1020 × 550** | about 1.9 : 1 | PNG, transparent |
| Banner (middle of page) | full width × 244 | **2560 × 490** | about 5.2 : 1 | JPG or PNG |
| HAVITICUS (footer) | 1060 wide, height follows image | **2120 × 430** | about 5 : 1 | PNG, transparent |
| Glowing corner pieces | 72 × 72 | **144 × 144** | square | PNG, transparent |
| Payment logos | 28 tall | **56 tall** | any width | PNG or SVG |

## Notes

- **Image slots** fit the image inside without cropping. A different shape just leaves transparent space.
  Slot A and B heights match the box beside them; slot C fills down to the bottom of the reviews box.
  Adding more text to a box makes its slot taller.
- **Banner** fills the band and crops what doesn't fit. On phones only the middle ~40% shows.
  Keep important things in the center and away from the top-left and bottom-right corners (slanted edges).
- **Footer HAVITICUS** stretches to full width and keeps its shape, so any height works.
- **Corner pieces**: draw them pointing to the top-right; the code flips them for other corners.
  The glow follows the non-transparent shape, so use a transparent background.
- **File size**: keep each image under ~500 KB (banner under ~1 MB). tinypng.com can shrink them.

## Adding an image

Images go in the `images` folder. In `index.html`, remove the `<!--` and `-->` around the
`<img ...>` line for that spot and change the file name to match yours exactly
(capital letters and the file ending matter).
