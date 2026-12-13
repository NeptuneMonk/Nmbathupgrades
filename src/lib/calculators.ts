/** Pure calculator math for the tools page. No DOM. */

export type ConcreteInput =
  | {
      mode: "rect";
      lengthFt: number;
      widthFt: number;
      thicknessIn: number;
      wastePct: number;
    }
  | {
      mode: "round";
      diameterIn: number;
      depthFt: number;
      quantity: number;
      wastePct: number;
    };

export type ConcreteResult = {
  cubicFeet: number;
  cubicYards: number;
  yardsQuarter: number;
  bags80: number;
  bags60: number;
};

export function concreteVolume(input: ConcreteInput): ConcreteResult {
  const waste = 1 + positive(input.wastePct) / 100;
  let bare = 0;
  if (input.mode === "rect") {
    bare = positive(input.lengthFt) * positive(input.widthFt) * (positive(input.thicknessIn) / 12);
  } else {
    const radiusFt = positive(input.diameterIn) / 2 / 12;
    bare = Math.PI * radiusFt * radiusFt * positive(input.depthFt) * Math.max(0, input.quantity);
  }
  const cubicFeet = bare * waste;
  const cubicYards = cubicFeet / 27;
  return {
    cubicFeet,
    cubicYards,
    yardsQuarter: Math.ceil(cubicYards * 4 - 1e-9) / 4,
    bags80: Math.ceil(cubicFeet / 0.6 - 1e-9),
    bags60: Math.ceil(cubicFeet / 0.45 - 1e-9),
  };
}

export type RoofInput = {
  lengthFt: number;
  widthFt: number;
  /** When set, this flat area is used and overhang is left to the person who measured it. */
  flatSqFt: number | null;
  overhangFt: number;
  /** Rise per 12 inches of run. 0 is a flat roof. */
  pitchRise: number;
  waste: "gable" | "hip";
};

export type RoofResult = {
  flatSqFt: number;
  multiplier: number;
  pitchedSqFt: number;
  withWasteSqFt: number;
  squares: number;
  bundles: number;
};

export function pitchMultiplier(risePer12: number): number {
  const rise = Math.max(0, risePer12);
  return Math.sqrt(1 + (rise / 12) ** 2);
}

export function roofingSquares(input: RoofInput): RoofResult {
  const overhang = Math.max(0, input.overhangFt);
  const flatSqFt =
    input.flatSqFt == null
      ? (positive(input.lengthFt) + overhang * 2) * (positive(input.widthFt) + overhang * 2)
      : positive(input.flatSqFt);
  const multiplier = pitchMultiplier(input.pitchRise);
  const pitchedSqFt = flatSqFt * multiplier;
  const waste = input.waste === "hip" ? 0.15 : 0.1;
  const withWasteSqFt = pitchedSqFt * (1 + waste);
  const squares = withWasteSqFt / 100;
  return {
    flatSqFt,
    multiplier,
    pitchedSqFt,
    withWasteSqFt,
    squares,
    bundles: Math.ceil(squares * 3 - 1e-9),
  };
}

export type AreaRow = {
  lengthFt: number;
  widthFt: number;
  cutout: boolean;
};

export type AreaResult = {
  netSqFt: number;
  withWasteSqFt: number;
  sqYards: number;
};

export function squareFootage(rows: AreaRow[], wastePct: number): AreaResult {
  let netSqFt = 0;
  for (const row of rows) {
    const area = positive(row.lengthFt) * positive(row.widthFt);
    netSqFt += row.cutout ? -area : area;
  }
  const withWasteSqFt = netSqFt * (1 + Math.max(0, wastePct) / 100);
  return {
    netSqFt,
    withWasteSqFt,
    sqYards: withWasteSqFt / 9,
  };
}

function positive(value: number): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  return value;
}
