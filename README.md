# colincritchley.com

My personal site: [who I am, what I've built and what I'm writing](index.html). It's plain HTML, CSS and JavaScript, with no framework and no build step.

I designed it and directed the build with Claude, which wrote most of the code.

## What's in it

- **`points.js`**: the opening animation. Up to 90,000 WebGL points draw my portrait. As you scroll, 10,000 of them rearrange into a map of my agents, a golf score distribution, a simplified language model and a theater. The movement runs in the vertex shader.
- **`portrait.js`**: the portrait as point coordinates, made from a photo with weighted Voronoi stippling.
- **`page.js`**: the interactive parts, including the human-in-the-loop demo, attention, temperature (real softmax math), KV-cache memory and the golf line.
- **`index.html`**: the content and styles.

## About the data

- The golf chart uses 10,000 simulated rounds from the pricing engine I built with Claude for SANDBAGR. The golfer is a test profile.
- KV-cache figures are calculated for Llama 3.1 8B at 16-bit precision.
- Attention weights and starting word scores are illustrative, and the page says so.

## Run it

```
python3 -m http.server
```

Then open http://localhost:8000.

The code is here to read. The writing, portrait and images are mine; please don't reuse them. The typeface is [Geist](https://github.com/vercel/geist-font), under the SIL Open Font License.
