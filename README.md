# colincritchley.com

My personal site: [who I am, what I've built and what I'm writing](index.html). It's plain HTML, CSS and JavaScript, with no framework and no build step.

I designed it and directed the build with Claude, which wrote most of the code.

## Two versions, one address

- **On a computer**, `index.html`: a scroll-driven opening where up to 90,000 WebGL points draw my portrait, then rearrange into my agents, a golf score distribution, a simplified language model and a theater.
- **On a phone**, `phone.html`: one scroll built for a small screen: the same dots rearrange at the top (with a lighter portrait), then a menu that follows along, and lists that fold.

A one-line check at the top of each page sends you to the right one, based on screen width.

## Files

- **Computer:** `index.html`, `points.js` (the dots), `page.js` (demos), `portrait.js` (portrait as point coordinates, made with weighted Voronoi stippling)
- **Phone:** `phone.html`, `phone.css`, `phone.js`, `phone-data.js`, `portrait-s.js`
- **Shared:** `extras.js` and `extras.css` (the agents at work, the app walkthrough, context, skills, payback and hidden thinking), `img/`, `sandbagr-demo.mp4` and the fonts

## About the data

- The golf chart uses 10,000 simulated rounds from the pricing engine I built with Claude for SANDBAGR. The golfer is a test profile.
- The hidden-thinking example is made up to show the idea.
- The agent runs, context sizes and skill file are examples with made-up details, and the page says so.

## Run it

```
python3 -m http.server
```

Then open http://localhost:8000.

The code is here to read. The writing, portrait and images are mine; please don't reuse them. The typeface is [Geist](https://github.com/vercel/geist-font), under the SIL Open Font License.
