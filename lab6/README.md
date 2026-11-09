# COSC 219 — Lab 6: Objects, Classes & Modules

This lab builds a trail registry with `Trail`, `BikeTrail`, and `TrailRegistry` classes and ES modules.

## Part A observation

What surprised me was that spreading an object copies only its top level: changing `shallow.meta.tags` also changes `outer.meta.tags`, because the nested object is shared.

## Private collection

`#trails` is private so code outside `TrailRegistry` cannot directly change its array and bypass the `add()` validation. The `all` getter returns a copy.

## Testing

Open `check.html` using Live Server or run `node check.js` from the `lab6` directory. Expected result: **36 passed, 0 to fix**. Open `index.html` using Live Server to see the six trails and summary.

