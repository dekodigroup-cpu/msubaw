# Design

This site reproduces the original msubaw.com. Match it; do not restyle it.

- **Color:** maroon `#5A1725`, black, white, mist `#F8F8F8`, ink `#2A2B3C`, taupe `#847D7D`, label `#918989`, field line `#696969`, social discs `#36373F`, footer text `#C7C7C7`.
- **Type:** Spectral 800 for headlines and photo buttons. Work Sans for everything else. Sizes are in `app/globals.css`.
- **Buttons:** square, 2 px black outline, fill black on hover over 0.2 s.
- **Breakpoints:** phone to 767, tablet 768 to 1024, desktop from 1025.
- **Motion:** easing `cubic-bezier(.16,1,.3,1)`. Transform, opacity and clip-path, plus the original background drift. Everything ends in the original layout, runs once, and is off under reduced motion. Content is visible without JavaScript.
