/**
 * Shower waterproofing specs and Dec 2026 retail price anchors.
 * Do not add a street address. Location on the page stays Aberdeen, SD.
 */

export type SystemId = "kerdi" | "wedi" | "guru" | "redgard";
export type SizeId = "tub35" | "walk44" | "custom46";

export type WaterproofSystem = {
  id: SystemId;
  name: string;
  form: string;
  perms: string;
  steam: string;
  seams: string;
  thinset: string;
  flood: string;
  pros: string[];
  cons: string[];
  steps: string[];
  failures: string[];
};

export const showerSizes: { id: SizeId; name: string; floor: number; walls: number; note: string }[] = [
  {
    id: "tub35",
    name: "3×5 tub/shower",
    floor: 15,
    walls: 88,
    note: "Three walls about 8 ft high, plus the floor. Close to a 32×60 kit.",
  },
  {
    id: "walk44",
    name: "4×4 walk-in",
    floor: 16,
    walls: 128,
    note: "Four walls about 8 ft high, plus the floor.",
  },
  {
    id: "custom46",
    name: "4×6 custom",
    floor: 24,
    walls: 160,
    note: "Four walls about 8 ft high, plus the floor.",
  },
];

export const systems: WaterproofSystem[] = [
  {
    id: "kerdi",
    name: "Schluter-KERDI",
    form: "8-mil sheet membrane",
    perms: "0.90 perms. KERDI-DS is 0.18. KERDI-BOARD 1/2 in is 0.36.",
    steam: "0.90 perms is OK for occasional-use steam. A constant steam room needs KERDI-DS.",
    seams: "KERDI-BAND, minimum 2 in overlap",
    thinset: "Unmodified thinset (ANSI A118.1) or Schluter SET, ALL-SET, or FAST-SET",
    flood: "After the thinset under the membrane has cured. Modified thinset can take 14–60+ days before grout.",
    pros: [
      "The sheet is a known thickness, so coverage does not depend on how heavy a brush was loaded.",
      "A 32×60 shower kit is a common starting point for a tub-to-shower alcove.",
      "KERDI-DS (0.18 perms) and 1/2 in KERDI-BOARD (0.36 perms) are the lower-perm options when the room calls for them.",
    ],
    cons: [
      "Standard KERDI at 0.90 perms is not the constant-steam product. That job wants KERDI-DS.",
      "Modified thinset under the sheet can take 14–60+ days to cure before it is safe to grout.",
      "Seams need KERDI-BAND with at least a 2 in overlap. A short lap is a leak path.",
    ],
    steps: [
      "Hang the 8-mil sheet, or set KERDI-BOARD, over a sound backing.",
      "Bed seams with KERDI-BAND. Keep at least 2 in of overlap.",
      "Set the sheet in unmodified thinset (ANSI A118.1) or Schluter SET, ALL-SET, or FAST-SET.",
      "Let that thinset cure before grout. If modified thinset was used, plan on 14–60+ days.",
      "For a constant steam room, use KERDI-DS (0.18 perms) instead of standard KERDI.",
    ],
    failures: [
      "Grouting while modified thinset under the sheet is still soft.",
      "BAND laps shorter than 2 in.",
      "Using 0.90-perm KERDI in a constant steam room instead of KERDI-DS.",
    ],
  },
  {
    id: "wedi",
    name: "Wedi",
    form: "XPS foam panels (Building Panel) and a Fundo shower pan",
    perms: "A standard panel is not steam-room rated. Building Panel Vapor 85 plus Subliner Dry tape tested 0.03 perms as an assembly.",
    steam: "Standard panels are not for a steam room. Use Building Panel Vapor 85 or Subliner Dry.",
    seams: "wedi Joint Sealant. It skins in about 30 minutes and moisture-cures. Cold or dry rooms can add up to 48 hours.",
    thinset: "Bond panels with modified thinset (ANSI A118.4). Tile with high-performance modified thinset (ANSI A118.15) or epoxy. No mastic.",
    flood: "Flood test at most 24 hours, with the water below the seams.",
    pros: [
      "The foam panel is the wall and the waterproofing in one piece, with a Fundo pan for the floor.",
      "Joint Sealant is made for the panel seams.",
      "The Vapor 85 panel plus Subliner Dry tape is the assembly that tested at 0.03 perms.",
    ],
    cons: [
      "A standard Building Panel is not steam-room rated.",
      "Sealant skins in about 30 minutes, then keeps curing. A cold, dry room can need up to 48 hours more.",
      "Mastic is not the adhesive. Panels want A118.4. Tile wants A118.15 or epoxy.",
    ],
    steps: [
      "Set the Fundo pan, or build the slope the pan system calls for.",
      "Bond Building Panels with modified thinset, ANSI A118.4.",
      "Seal every seam with wedi Joint Sealant. Let it skin (about 30 minutes) and finish curing. Add time in a cold or dry room, up to 48 hours.",
      "Flood test no longer than 24 hours, and keep the water below the seams.",
      "Tile with high-performance modified thinset (ANSI A118.15) or epoxy. Do not use mastic.",
      "For steam, switch to Building Panel Vapor 85 or Subliner Dry, not a standard panel.",
    ],
    failures: [
      "A standard panel in a steam room.",
      "A flood test past 24 hours, or water sitting above the seams.",
      "Mastic on the foam, or panels set in the wrong thinset.",
      "Tiling before Joint Sealant has finished curing in a cold room.",
    ],
  },
  {
    id: "guru",
    name: "GURU Water-Stop",
    form: "20-mil EVA sheet with fleece on both sides",
    perms: "0.3 perms on the data sheet. Meets ANSI A118.10 and A118.12. IAPMO-listed.",
    steam: "0.3 perms is steam-suitable.",
    seams: "Overlap 2–3 in. Seal with urethane or MS polymer sealant, or with modified thinset.",
    thinset: "Modified thinset (ANSI A118.4) under the sheet and for the tile. Allow 50% more cure time than the thinset maker states.",
    flood: "Wait 24 hours before a flood test.",
    pros: [
      "A 20-mil sheet with fleece on both faces gives the thinset something to grab.",
      "It meets ANSI A118.10 and A118.12 and is IAPMO-listed.",
      "At 0.3 perms it is in the steam-suitable range.",
    ],
    cons: [
      "Seams need a real 2–3 in overlap plus sealant or modified thinset. A dry lap does not count.",
      "Cure time is the thinset maker’s number plus 50% before you trust it.",
      "The flood test waits a full 24 hours.",
    ],
    steps: [
      "Bed the 20-mil EVA sheet in modified thinset, ANSI A118.4.",
      "Lap seams 2–3 in and seal them with urethane or MS polymer sealant, or with modified thinset.",
      "Wait 24 hours, then flood test.",
      "Set tile in modified thinset, ANSI A118.4.",
      "Give the thinset 50% more cure time than the bag states before grout or use.",
    ],
    failures: [
      "Overlaps under 2 in.",
      "A flood test before 24 hours.",
      "Using the bag’s cure time with no extra 50%.",
      "Unmodified thinset where the sheet calls for A118.4.",
    ],
  },
  {
    id: "redgard",
    name: "RedGard",
    form: "Liquid-applied elastomeric membrane. No fabric in corners or coves.",
    perms: "0.35 perms at 30 mils dry. Steam rated.",
    steam: "Steam rated at 30 mils dry (0.35 perms).",
    seams: "No fabric in corners or coves. Two full coats, each at 80 sq ft per gallon, no more than 40 mils wet per coat.",
    thinset: "Tile after the membrane has dried and turned from pink to red.",
    flood: "Flood test once the membrane is dry.",
    pros: [
      "Corners and coves do not need fabric.",
      "Each coat turns from pink to red in about 1–1.5 hours, so you can see when it has dried.",
      "At 30 mils dry it is 0.35 perms and steam rated.",
    ],
    cons: [
      "Thickness is on the installer. Each coat is 80 sq ft per gallon and must stay at or under 40 mils wet.",
      "It needs 40°F or warmer for 72 hours.",
      "One coat is not the system. It takes two.",
    ],
    steps: [
      "Apply the first coat at 80 sq ft per gallon. Stay at or under 40 mils wet.",
      "Wait until it turns from pink to red, about 1–1.5 hours.",
      "Apply the second coat the same way: 80 sq ft per gallon, 40 mils wet maximum.",
      "Keep the room at 40°F or above for 72 hours.",
      "Flood test only after the membrane is dry.",
    ],
    failures: [
      "Stopping after one coat.",
      "A coat heavier than 40 mils wet.",
      "Flood testing while it is still pink.",
      "Applying it below 40°F, or letting it drop below 40°F during the 72 hours.",
    ],
  },
];

const REDGARD_GALLON = 55.97;

export type MaterialEstimate = {
  low: number;
  high: number;
  summary: string;
  lines: string[];
};

function round10(value: number): number {
  return Math.round(value / 10) * 10;
}

function areaOf(size: SizeId): number {
  const found = showerSizes.find((item) => item.id === size);
  if (!found) return 0;
  return found.floor + found.walls;
}

export function materialEstimate(system: SystemId, size: SizeId): MaterialEstimate {
  const area = areaOf(size);
  const base = areaOf("tub35");
  const scale = area / base;
  const sizeName = showerSizes.find((item) => item.id === size)?.name ?? size;

  if (system === "redgard") {
    const gallonsLow = Math.ceil((area * 2) / 80);
    const gallonsHigh = gallonsLow + 1;
    const low = Math.round(gallonsLow * REDGARD_GALLON);
    const high = Math.round(gallonsHigh * REDGARD_GALLON);
    return {
      low,
      high,
      summary: `${sizeName}: about ${gallonsLow}–${gallonsHigh} gallons`,
      lines: [
        `Two coats at 80 sq ft per gallon over about ${area} sq ft of floor and wall.`,
        `RedGard is $55.97 a gallon at Home Depot (Dec 2026). ${gallonsLow} gallons is about $${low}. One extra gallon is about $${high}.`,
        "Roller or brush. No fabric in the corners or coves.",
        "Keep the job at 40°F or warmer for 72 hours.",
      ],
    };
  }

  if (system === "wedi") {
    const walls = showerSizes.find((item) => item.id === size)?.walls ?? 0;
    const floor = showerSizes.find((item) => item.id === size)?.floor ?? 0;
    const panels = Math.ceil(walls / 15);
    const panScale = floor / 15;
    const low = round10(panels * 41 + 416 * panScale + 40);
    const high = round10(panels * 68 + 743 * panScale + 90);
    return {
      low,
      high,
      summary: `${sizeName}: about ${panels} wall panels, plus a pan`,
      lines: [
        `wedi Fundo Primo 36×60 is $416–$743. This ${sizeName} floor is scaled from that pan by floor area.`,
        `Building Panel 3×5×1/2 in is $41–$68. About ${panels} panels cover the walls.`,
        "Add wedi Joint Sealant. Bond panels with ANSI A118.4 modified thinset. No mastic.",
        "A standard panel is not steam-room rated. Steam wants Building Panel Vapor 85 or Subliner Dry.",
      ],
    };
  }

  const kit = system === "guru" ? [470, 816] : [498, 569];
  const label =
    system === "guru"
      ? "GURU Superkit is $470–$816 for a kit-sized shower."
      : "A Schluter KERDI 32×60 shower kit is $498–$569.";
  const low = size === "tub35" ? kit[0] : round10(kit[0] * scale);
  const high = size === "tub35" ? kit[1] : round10(kit[1] * scale);
  const extra =
    system === "guru"
      ? "Larger showers add sheet and seam sealant. Seams overlap 2–3 in. Use modified thinset (ANSI A118.4) and add 50% to the cure time."
      : "Larger showers add sheet, KERDI-BAND, and thinset. Seams need at least 2 in of overlap. Use unmodified thinset or Schluter SET, ALL-SET, or FAST-SET.";
  return {
    low,
    high,
    summary: `${sizeName}, scaled from the shelf kit by floor and wall area`,
    lines: [label, extra, "The 3×5 figure is the shelf range. Larger sizes are scaled, then rounded to the nearest $10."],
  };
}

export function formatDollarRange(low: number, high: number): string {
  const money = (value: number) =>
    value.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  return `${money(low)}–${money(high)}`;
}
