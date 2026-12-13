import assert from "node:assert/strict";
import test from "node:test";
import { concreteVolume, pitchMultiplier, roofingSquares, squareFootage } from "../src/lib/calculators.ts";
import { materialEstimate } from "../src/data/waterproofing.ts";

test("10 by 10 ft slab at 4 inches with 10% waste is 1.36 yards and orders 1.5", () => {
  const result = concreteVolume({
    mode: "rect",
    lengthFt: 10,
    widthFt: 10,
    thicknessIn: 4,
    wastePct: 10,
  });
  assert.ok(Math.abs(result.cubicFeet - 36.6666666667) < 1e-6);
  assert.equal(Number(result.cubicYards.toFixed(2)), 1.36);
  assert.equal(result.yardsQuarter, 1.5);
  assert.equal(result.bags80, 62);
  assert.equal(result.bags60, 82);
});

test("a round column uses pi and quantity", () => {
  const result = concreteVolume({
    mode: "round",
    diameterIn: 12,
    depthFt: 4,
    quantity: 2,
    wastePct: 0,
  });
  const expected = Math.PI * 0.5 * 0.5 * 4 * 2;
  assert.ok(Math.abs(result.cubicFeet - expected) < 1e-9);
  assert.equal(result.yardsQuarter, 0.25);
});

test("4/12 pitch multiplier and overhang", () => {
  assert.ok(Math.abs(pitchMultiplier(4) - Math.sqrt(1 + (4 / 12) ** 2)) < 1e-12);
  const result = roofingSquares({
    lengthFt: 20,
    widthFt: 30,
    flatSqFt: null,
    overhangFt: 1,
    pitchRise: 4,
    waste: "gable",
  });
  assert.equal(result.flatSqFt, 22 * 32);
  assert.ok(result.bundles >= 3 * result.squares);
  assert.equal(result.bundles, Math.ceil(result.squares * 3 - 1e-9));
});

test("square footage subtracts cutouts before waste", () => {
  const result = squareFootage(
    [
      { lengthFt: 10, widthFt: 12, cutout: false },
      { lengthFt: 2, widthFt: 3, cutout: true },
    ],
    10,
  );
  assert.equal(result.netSqFt, 114);
  assert.ok(Math.abs(result.withWasteSqFt - 125.4) < 1e-9);
  assert.ok(Math.abs(result.sqYards - 125.4 / 9) < 1e-9);
});

test("waterproofing estimates stay ranges, not a single fake price", () => {
  const kerdi = materialEstimate("kerdi", "tub35");
  assert.equal(kerdi.low, 498);
  assert.equal(kerdi.high, 569);
  const redgard = materialEstimate("redgard", "tub35");
  assert.ok(redgard.high > redgard.low);
  assert.equal(redgard.low, Math.round(3 * 55.97));
  const larger = materialEstimate("kerdi", "custom46");
  assert.ok(larger.low > kerdi.low);
  assert.ok(larger.high > larger.low);
});
