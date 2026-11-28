export type Faq = { question: string; answer: string };
export type ServiceSection = { heading: string; paragraphs: string[] };

export type Service = {
  slug: string;
  name: string;
  short: string;
  indexNote: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  included: string[];
  sections: ServiceSection[];
  faqs: Faq[];
  related: string[];
};

export const services: Service[] = [
  {
    slug: "tub-to-shower",
    name: "Tub-to-shower conversions",
    short: "Turn a bathtub alcove into a shower when the tub is no longer the fixture you use.",
    indexNote:
      "The visit is about the alcove you already have: the drain, the width, and what the walls will hold.",
    title: "Tub-to-Shower Conversions in Aberdeen | NM Bath Upgrades",
    description:
      "Replace a bathtub with a shower in Aberdeen, SD. NM Bath Upgrades quotes tub-to-shower conversions for homes that no longer need the tub. Call (605) 290-6399.",
    h1: "Tub-to-shower conversions in Aberdeen",
    lead: "A lot of houses around Aberdeen still have a bathtub that nobody uses. A conversion keeps the alcove and replaces the tub with a shower. It is not a promise that the whole room has to be rebuilt.",
    included: [
      "Removing the existing tub",
      "Checking the alcove, drain, and wall condition",
      "A shower base or a built pan that fits the opening",
      "Valve, trim, and a shower head",
      "Wall surround or tile, quoted for that alcove",
      "A door, or a rod and curtain, depending on the opening",
    ],
    sections: [
      {
        heading: "What the quote visit is actually deciding",
        paragraphs: [
          "A phone photo cannot tell us whether the drain sits where a base expects it, or whether the studs will take a door and a grab bar. The visit is that look. Waterproofing and the exact base follow what we find, and both are written into the quote.",
          "The tan shower in the photos on this page is a finished tub-to-shower conversion. The bench is a solid built-in seat, not a folding seat, and the grab bars are fixed to the surround.",
          "Bring the measurements if you have them, and any product you already like. We still confirm the opening on site before anything is ordered.",
        ],
      },
      {
        heading: "When the house has one bathroom",
        paragraphs: [
          "Plenty of Aberdeen homes have a single full bath. That changes the schedule, not the fixture. Before any work is put on the calendar we talk through how long the room will be out of use. We do not promise you can shower in it every night while it is open.",
        ],
      },
      {
        heading: "A conversion is not always the right job",
        paragraphs: [
          "If the alcove is too narrow, the floor is soft, or you also need the vanity, the fan, and the floor done, a conversion quote can turn into a remodel quote. We would rather say that at the house than stretch a tub swap past what it can do.",
        ],
      },
    ],
    faqs: [
      {
        question: "Can every bathtub become a shower?",
        answer:
          "No. The alcove, the drain, and the walls decide it. That is what the quote visit is for. If a conversion is a poor fit, we say so.",
      },
      {
        question: "Do I pick the base and the door?",
        answer:
          "Yes. We go over the options that fit the opening you have. The quote names the base, the walls, and the door or curtain before work starts.",
      },
      {
        question: "What if this is the only bathroom?",
        answer:
          "Tell us that when you call. We talk through timing before the work is scheduled. We do not promise the room stays usable every day.",
      },
    ],
    related: ["walk-in-showers", "tile-and-flooring", "accessibility"],
  },
  {
    slug: "walk-in-showers",
    name: "Walk-in showers",
    short: "A shower you step into, with a low curb or a flush entry instead of a tub wall.",
    indexNote:
      "Walk-in describes the entry. It can be the result of a tub conversion or part of a larger remodel.",
    title: "Walk-in Showers in Aberdeen, SD | NM Bath Upgrades",
    description:
      "Walk-in showers in Aberdeen, SD, including low curbs, seats, and handheld sprayers. Quoted by NM Bath Upgrades, a d/b/a of NM Construction LLC.",
    h1: "Walk-in showers in Aberdeen",
    lead: "Walk-in, here, means you step into the shower instead of climbing over a tub wall. The entry might be a low curb or closer to flush. Which one is possible depends on the floor and the drain, and that is a site decision, not a catalog promise.",
    included: [
      "Entry height that fits the existing floor and drain",
      "A seat, when you want one and the footprint allows it",
      "Solid backing where a grab bar will go",
      "A handheld sprayer on a slide bar",
      "Wall and floor finishes quoted for a wet room",
      "A door or panel sized to the opening",
    ],
    sections: [
      {
        heading: "How this differs from a tub conversion",
        paragraphs: [
          "A tub-to-shower conversion is one way to get a walk-in: the tub comes out and a shower takes its place. A walk-in can also be part of a bathroom that is being rebuilt, where the entry, the seat, and the drain are planned together.",
          "If you only need the tub gone, start with the conversion page. If the step into the shower is the problem, start here.",
        ],
      },
      {
        heading: "Curbs, seats, and bars",
        paragraphs: [
          "A flush entry needs the right drain and enough room to slope the floor. A low curb is often the straightforward version in an existing house. We say which one the floor will actually do.",
          "A seat and a grab bar are common requests. The bar has to land on solid backing. On an existing wall that can mean opening the wall. The quote says which approach holds.",
        ],
      },
      {
        heading: "Slip resistance is a conversation, not a slogan",
        paragraphs: [
          "We talk about the floor surface, a handheld sprayer, and lighting you can actually see by. We do not sell a particular product as slip-proof. The quote names the surface so you can stand on a sample or an offcut before it is installed.",
        ],
      },
    ],
    faqs: [
      {
        question: "What does walk-in mean on this site?",
        answer:
          "A shower you step into without climbing over a tub wall. The curb height depends on the floor and the drain.",
      },
      {
        question: "Can you add a seat and a grab bar?",
        answer:
          "Those are common parts of the quote. A grab bar needs solid backing, and we say whether the wall already has it.",
      },
      {
        question: "Is a walk-in the same as a tub-to-shower conversion?",
        answer:
          "A conversion is one way to get there. A walk-in can also be built as part of a larger remodel.",
      },
    ],
    related: ["tub-to-shower", "accessibility", "tile-and-flooring"],
  },
  {
    slug: "bathroom-remodels",
    name: "Bathroom remodels",
    short: "The whole room: shower, vanity, toilet, fan, light, and floor, quoted together.",
    indexNote:
      "Choose this when one new fixture will not fix the room. Layout changes are discussed, not assumed.",
    title: "Bathroom Remodels in Aberdeen, SD | NM Bath Upgrades",
    description:
      "Full bathroom remodels in Aberdeen, SD. NM Bath Upgrades quotes the shower, vanity, toilet, fan, light, and floor together. Call (605) 290-6399.",
    h1: "Bathroom remodels in Aberdeen",
    lead: "A remodel is the quote for the whole room, not a single fixture. Shower, vanity, toilet, ventilation, light, and floor can be priced together. Moving plumbing is a separate decision, and we do not treat it as automatic.",
    included: [
      "A look at the existing layout before anything is drawn up in a quote",
      "Shower or tub work, as the room needs",
      "Vanity, top, and faucet",
      "Toilet replacement when it is part of the job",
      "Fan and lighting so the room can dry and be seen",
      "Flooring and the transition at the door",
    ],
    sections: [
      {
        heading: "When a full remodel is the honest quote",
        paragraphs: [
          "If the shower walls are tired, the vanity is swollen, and the floor flexes, replacing one of those leaves the others. The remodel quote is for that situation. If the tub is the only problem, a conversion is the smaller job and we will say so.",
          "We price after we have seen the room. Bathrooms in the same neighborhood can hide very different framing and plumbing.",
        ],
      },
      {
        heading: "Layout changes",
        paragraphs: [
          "Keeping the toilet, sink, and shower on the walls they already use is usually the sensible plan. Moving a drain or a toilet costs more and is not always worth it in a small room. If you want the door swung the other way or the vanity on a new wall, we look at it and tell you whether it helps.",
        ],
      },
      {
        heading: "Living with one bathroom during the work",
        paragraphs: [
          "Dust and a closed door are part of a remodel. We talk through that before the schedule is set, especially if this is the only full bath. We do not publish a standard number of days, because the room sets the duration.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you only replace showers?",
        answer:
          "No. A remodel quote can include the shower, vanity, toilet, fan, light, and flooring. A smaller quote can cover one of those.",
      },
      {
        question: "Can the layout change?",
        answer:
          "Sometimes. Moving a drain or a toilet is a bigger job and is not always worth it. We say so after we see the room.",
      },
      {
        question: "How do you price a remodel?",
        answer:
          "After we have seen the bathroom. We do not publish a flat price, because the rooms vary.",
      },
    ],
    related: ["tub-to-shower", "vanities-and-sinks", "tile-and-flooring"],
  },
  {
    slug: "vanities-and-sinks",
    name: "Vanities and sinks",
    short: "Replace a worn vanity, top, and faucet, usually on the plumbing wall you already have.",
    indexNote:
      "Storage, the top, and the faucet. The sink usually stays on the existing supply and drain.",
    title: "Vanities and Sinks in Aberdeen, SD | NM Bath Upgrades",
    description:
      "Vanity and sink replacement in Aberdeen, SD. NM Bath Upgrades fits storage and a new top to the plumbing you already have. Call (605) 290-6399.",
    h1: "Vanities and sinks in Aberdeen",
    lead: "A new vanity is the upgrade when the cabinet is worn out, the top is stained, or there is nowhere to put anything. In most houses the new cabinet stays on the supply and drain that are already there.",
    included: [
      "Removing the old vanity and setting the new one",
      "Top, sink, and faucet",
      "Connecting to the existing supply and drain when they are sound",
      "A look at the wall behind the old cabinet",
      "Clearance for doors, drawers, and the bathroom door",
    ],
    sections: [
      {
        heading: "Same wall, most of the time",
        paragraphs: [
          "Moving the sink to another wall means new supply and drain lines. That can be the right call in a remodel and a poor one if the cabinet is the only problem. We start from the plumbing you have.",
          "If the shutoffs or the drain are in bad shape, the quote includes replacing them. We do not hook a new sink to fittings that will not hold.",
        ],
      },
      {
        heading: "Tops, sinks, and what to measure",
        paragraphs: [
          "Width, height, and the swing of the bathroom door matter more than a catalog photo. A door that hits a drawer is an expensive surprise. If you are buying the cabinet yourself, measure twice and still have us confirm before it is installed.",
          "Replacing only the top is sometimes enough when the cabinet boxes are solid. We can tell that once the doors and the toe kick are looked at.",
        ],
      },
      {
        heading: "Part of a remodel, or the whole request",
        paragraphs: [
          "A vanity quote can stand alone. It can also be one line on a remodel quote next to the shower and the floor. Tell us which conversation you want when you call, and we will not expand the job on our own.",
        ],
      },
    ],
    faqs: [
      {
        question: "Will the plumbing move?",
        answer:
          "Usually the new vanity stays on the existing supply and drain. Moving it to another wall is a larger project.",
      },
      {
        question: "Can you replace just the top?",
        answer:
          "Often, if the cabinet is still sound. We look at the box that is there before recommending a whole new vanity.",
      },
      {
        question: "What should I measure before I call?",
        answer:
          "Width, height, and the space the bathroom door needs. We still confirm those measurements on site.",
      },
    ],
    related: ["bathroom-remodels", "tile-and-flooring"],
  },
  {
    slug: "tile-and-flooring",
    name: "Tile and flooring",
    short: "Shower walls, bathroom floors, and the transition at the doorway.",
    indexNote:
      "Tile where water lives, and a floor that can meet the hallway without a trip lip.",
    title: "Bathroom Tile and Flooring in Aberdeen | NM Bath Upgrades",
    description:
      "Bathroom tile and flooring in Aberdeen, SD. Shower walls, floors, and thresholds quoted by NM Bath Upgrades before any work starts.",
    h1: "Tile and flooring for Aberdeen bathrooms",
    lead: "Bathroom floors and shower walls take water, cleaning, and foot traffic from a wet room into a hallway. The quote covers the surface you see and what has to be true underneath it.",
    included: [
      "Shower wall tile or a solid surround, as the quote specifies",
      "Floor tile or another bath floor that fits the room",
      "A check of the subfloor before anything is stuck down",
      "Waterproofing details named in the quote, not assumed",
      "Transitions at the bathroom door",
    ],
    sections: [
      {
        heading: "Walls and floors are different jobs",
        paragraphs: [
          "Shower walls need a waterproof layer and a surface that can be cleaned. The bathroom floor needs to be stiff enough for tile, or a different floor if the structure will not take tile. We do not tile over a soft spot and hope.",
          "You can ask for walls only, a floor only, or both. A tub-to-shower conversion often includes the walls. A remodel often includes the floor as well.",
        ],
      },
      {
        heading: "What belongs under the tile",
        paragraphs: [
          "Movement in the floor shows up later as cracked grout. Water behind a shower wall shows up as a soft spot outside the shower. Both are reasons the quote talks about the prep, not only the tile color.",
          "If a different floor is the better fit, we say that. Tile is not the only honest answer for every bathroom.",
        ],
      },
      {
        heading: "Matching tile you already have",
        paragraphs: [
          "Sometimes the old tile is still made. Often it is not. Bring a loose piece or a clear photo, and we will tell you if a match is real before the quote depends on it. We do not promise a match we have not confirmed.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you tile shower walls, floors, or both?",
        answer:
          "Both, and we will also say where tile is worth it and where another floor is the better fit.",
      },
      {
        question: "What about the floor under the tile?",
        answer:
          "It has to be stiff enough, and wet areas have to be protected. We check that before tiling over it.",
      },
      {
        question: "Can you match the existing tile?",
        answer:
          "Only if that tile is still available. Bring a piece or a photo. We will not promise a match we have not confirmed.",
      },
    ],
    related: ["walk-in-showers", "bathroom-remodels", "tub-to-shower"],
  },
  {
    slug: "accessibility",
    name: "Accessibility upgrades",
    short: "Practical changes that make the bathroom easier to enter and use.",
    indexNote:
      "Easier entries, a seat, grab bars with real backing, and a handheld sprayer. Not a medical service.",
    title: "Accessibility Upgrades in Aberdeen | NM Bath Upgrades",
    description:
      "Aging-in-place bathroom upgrades in Aberdeen, SD: easier entries, seats, grab bars, and handheld sprayers. Call NM Bath Upgrades at (605) 290-6399.",
    h1: "Accessibility upgrades in Aberdeen",
    lead: "These are remodeling changes that make a bathroom easier to use: a better entry, a seat, grab bars that are actually anchored, a handheld sprayer, and light you can see by. We are a bathroom remodeler. We are not a medical provider, and we do not claim a certification we have not put on this site.",
    included: [
      "A shower entry without a tub wall to climb",
      "A seat, built or bought, that fits the footprint",
      "Grab bars on solid backing",
      "A handheld sprayer",
      "Clearance at the door and the vanity, discussed on site",
      "Lighting changes when the room is hard to see",
    ],
    sections: [
      {
        heading: "What we will and will not call this",
        paragraphs: [
          "People ask for these changes so they can stay in the house, or so a parent visiting can use the bath safely. That is remodeling. It is not a therapy plan, and it is not a promise that a particular product prevents falls.",
          "If a catalog uses clinical language, we still quote the carpentry and the plumbing in plain words: what is removed, what is installed, and what the wall has to hold.",
        ],
      },
      {
        heading: "Grab bars need something to hold",
        paragraphs: [
          "A bar screwed only into drywall is not a bar. The quote includes solid backing, whether that backing is already in the wall or has to be added. We will not hide that step.",
          "Tell us who will use the bar and which side they reach from. Height and location are part of the visit, not a guess from the doorway.",
        ],
      },
      {
        heading: "You do not have to remodel the whole room",
        paragraphs: [
          "A lot of these requests are smaller than a full remodel: a new entry, a seat, a bar, a sprayer. If the rest of the room can stay, the quote stays there. If the floor or the walls will not support the change, we say that before the smaller list is treated as final.",
        ],
      },
    ],
    faqs: [
      {
        question: "Are you a medical contractor?",
        answer:
          "No. We are a bathroom remodeler. We install practical features people ask for so the room is easier to use.",
      },
      {
        question: "Do grab bars need special walls?",
        answer:
          "They need solid backing. On an existing wall we open it or use a method that actually holds. The quote says which one.",
      },
      {
        question: "Can this be done without remodeling the whole room?",
        answer:
          "Often, yes. A quote can cover just the entry, a seat, bars, and a handheld sprayer.",
      },
    ],
    related: ["walk-in-showers", "tub-to-shower", "vanities-and-sinks"],
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((service) => service.slug === slug);
}
