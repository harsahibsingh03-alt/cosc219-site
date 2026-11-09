/* COSC 219 — Lab 6: protected collection */
import { Trail, BikeTrail } from "./trail.js";

export class TrailRegistry {
  #trails = [];

  constructor(trails = []) {
    trails.forEach(trail => this.add(trail));
  }

  get size() {
    return this.#trails.length;
  }

  get all() {
    return [...this.#trails];
  }

  add(trail) {
    if (!(trail instanceof Trail)) {
      throw new TypeError("Only Trail instances can be added");
    }
    this.#trails.push(trail);
    return this;
  }

  find(name) {
    return this.#trails.find(trail => trail.name.toLowerCase() === name.toLowerCase());
  }

  byRating(rating) {
    return this.#trails.filter(trail => trail.rating === rating);
  }

  get openTrails() {
    return this.#trails.filter(trail => !trail.isClosed);
  }

  get totalDistance() {
    const total = this.#trails.reduce((sum, trail) => sum + trail.km, 0);
    return Math.round(total * 10) / 10;
  }

  get steepest() {
    return this.#trails.reduce((best, trail) =>
      !best || trail.steepness > best.steepness ? trail : best, undefined);
  }

  describeAll() {
    return this.#trails.map(trail => trail.describe());
  }

  static fromData(rows) {
    const registry = new TrailRegistry();
    for (const row of rows) {
      const { name, km, rating, gain = 0, surface } = row;
      const trail = Object.hasOwn(row, "surface")
        ? new BikeTrail(name, km, rating, gain, surface)
        : Trail.fromObject(row);
      registry.add(trail);
    }
    return registry;
  }
}
