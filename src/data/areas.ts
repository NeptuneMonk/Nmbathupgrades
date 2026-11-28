/**
 * Service-area list. This is the file to edit.
 * Add a town by copying a block and writing new paragraphs for that town.
 * Do not reuse another town's paragraphs with the name swapped. Thin pages
 * do not help anyone find the shop, and the content test will fail the build.
 */
export type AreaFaq = { question: string; answer: string };

export type Area = {
  slug: string;
  name: string;
  county: string;
  drive: string;
  title: string;
  description: string;
  h1: string;
  paragraphs: string[];
  angleHeading: string;
  angle: string[];
  nearby: string[];
  faqs: AreaFaq[];
};

const areaEntries: Area[] = [
  {
    slug: "aberdeen",
    name: "Aberdeen",
    county: "Brown County",
    drive: "The shop is based in Aberdeen.",
    title: "Quote a Bathroom in Aberdeen, SD | NM Bath Upgrades",
    description:
      "Bathroom upgrades in Aberdeen, SD. Tub-to-shower conversions, walk-in showers, tile, and vanities from NM Bath Upgrades. Call (605) 290-6399.",
    h1: "Bathroom upgrades in Aberdeen, South Dakota",
    paragraphs: [
      "Aberdeen is home base. NM Bath Upgrades is based in Aberdeen, where U.S. 12 and U.S. 281 meet in the Brown County seat. A quote visit here is a drive across town, not a scheduled run out the highway.",
      "The housing mix is the reason the service list is wide. Older houses near the core often have one full bath and a tub that has been in the alcove for decades. Newer edges of town show up with a shower that was builder-basic and a vanity that has given up. Both are quote conversations. Neither one gets a price from the curb.",
      "Northern State University is in Aberdeen. We do not publish a map of finished jobs, and we do not publish a street address. If you want to know whether a crew is already in your part of town, call and ask. Quote visits happen at the bathroom, not at a published shop pin.",
    ],
    angleHeading: "At the shop, not a drive away",
    angle: [
      "Because the shop is in Aberdeen, this is the page for people who can point at a bathroom and have someone there without planning a highway day. Call (605) 290-6399, say what the room is doing wrong, and we set a time to look at it.",
      "If the work is in Mina, Groton, Warner, Frederick, or farther out, those towns have their own pages with the drive spelled out. The services themselves, from a tub conversion to a full remodel, are written up once and linked below so this page does not pretend to be six different companies.",
    ],
    nearby: ["groton", "mina", "warner", "ipswich"],
    faqs: [
      {
        question: "Where do I meet NM Bath Upgrades in Aberdeen?",
        answer:
          "NM Bath Upgrades is based in Aberdeen, South Dakota. We do not publish a street address. Quote visits are at your bathroom. Call (605) 290-6399 to set that up.",
      },
    ],
  },
  {
    slug: "groton",
    name: "Groton",
    county: "Brown County",
    drive: "About 20 miles east of Aberdeen on U.S. Highway 12, with Bath near the halfway point.",
    title: "Bathroom Upgrades in Groton, SD | NM Bath Upgrades",
    description:
      "Bathroom upgrades in Groton, SD, about 20 miles east of our Aberdeen shop on U.S. 12. Call NM Bath Upgrades at (605) 290-6399.",
    h1: "Bathroom upgrades in Groton, South Dakota",
    paragraphs: [
      "Groton sits east of Aberdeen on U.S. Highway 12, about 20 miles from the shop and still in Brown County. Bath is the small town near the halfway point, which is a useful way to picture the drive: half an hour, not an expedition, and not a same-hour stop between other calls.",
      "The houses we expect to quote here are in-town places along the highway corridor and farm homes at the edge of town. A common layout in towns this size is one hall bath with a tub. That is a conversion conversation or a walk-in conversation, not an automatic whole-house remodel. If the vanity and the floor are fine, the quote can stay on the shower.",
      "We schedule Groton the way we schedule any town that is not Aberdeen: you call, we agree on a time, and someone drives out to look at the room before a price is written. There is no standing claim on this page that a crew is in Groton every week.",
    ],
    angleHeading: "A short eastbound visit",
    angle: [
      "Groton is the east neighbor. Webster is farther along the same highway, in Day County, and that trip is a different page because it takes about an hour and sits in lake country. Do not use this page to judge a Webster quote, or the other way around.",
      "If you are between Aberdeen and Groton, say so on the call. The service list is the same. The only thing that changes is the drive from Aberdeen.",
    ],
    nearby: ["aberdeen", "webster", "frederick"],
    faqs: [
      {
        question: "Do you quote bathrooms in Groton?",
        answer:
          "Yes. Groton is on the list. Plan on about 20 miles east from Aberdeen on U.S. 12, with Bath near the middle of the drive. Call and we will set a time to see the bathroom.",
      },
    ],
  },
  {
    slug: "warner",
    name: "Warner",
    county: "Brown County",
    drive: "About 13 miles south of Aberdeen on U.S. Highway 281.",
    title: "Bathroom Upgrades in Warner, SD | NM Bath Upgrades",
    description:
      "Bathroom upgrades in Warner, SD, about 13 miles south of Aberdeen on U.S. 281. Call NM Bath Upgrades at (605) 290-6399.",
    h1: "Bathroom upgrades in Warner, South Dakota",
    paragraphs: [
      "Warner is the close town south of Aberdeen, about 13 miles down U.S. Highway 281 and still in Brown County. Mina is a similar distance, but west on U.S. 12, so the two trips are not interchangeable. A Warner visit can be a morning stop without eating the whole day, which is not true of Redfield, Mobridge, or Watertown.",
      "Houses here are often one-bath town houses and farm places. The work that fits that kind of room is usually practical: a shower you can step into, a vanity that matches the plumbing wall, and a floor that can take wet feet from the door to the shower. A full remodel is on the list if the room needs it. It is not the assumption.",
      "Redfield is farther south on the same highway, about 42 miles from Aberdeen, and it is the Spink County seat rather than a Brown County neighbor. If you are in Warner, you are not asking us to plan a Redfield day. Say Warner when you call so the drive is quoted for the right town.",
    ],
    angleHeading: "The close one, south on 281",
    angle: [
      "People mix Warner up with towns that only share a highway. The useful difference is distance. Thirteen miles south of the shop is a different promise than an hour northeast to Britton or an hour and a half west to Mobridge.",
      "Call (605) 290-6399 and describe the bathroom. We will tell you if a visit this week is realistic. This page does not promise same-day service.",
    ],
    nearby: ["aberdeen", "redfield"],
    faqs: [
      {
        question: "How far is Warner from the shop?",
        answer:
          "About 13 miles south of Aberdeen on U.S. 281. Mina is about the same distance west, on a different highway. The visit is still scheduled by phone.",
      },
    ],
  },
  {
    slug: "ipswich",
    name: "Ipswich",
    county: "Edmunds County",
    drive: "About 28 miles west of Aberdeen on U.S. Highway 12.",
    title: "Bathroom Upgrades in Ipswich, SD | NM Bath Upgrades",
    description:
      "Bathroom upgrades in Ipswich, SD, about 28 miles west of Aberdeen on U.S. 12. Quotes are scheduled. Call (605) 290-6399.",
    h1: "Bathroom upgrades in Ipswich, South Dakota",
    paragraphs: [
      "Ipswich is the Edmunds County seat, about 28 miles west of Aberdeen on U.S. Highway 12. The drive is long enough that we schedule it on purpose. It is not a gap we fill on the way back from a south-side Aberdeen stop.",
      "The town is a county seat with houses in town and farmsteads around it. Quote requests from Ipswich are often a single primary bath: a tub that should be a shower, or a main-floor bath someone wants to keep using. We look at that room. We do not arrive with a whole-house plan unless you asked for one.",
      "Mobridge is the next named stop west on U.S. 12, and it is much farther, on the Missouri River, about 85 miles from Aberdeen. An Ipswich visit is not a Mobridge visit. If you want both towns looked at in one day, say that when you call and we will tell you whether the calendar allows it. We do not imply that it is routine.",
    ],
    angleHeading: "Edmunds County, by appointment",
    angle: [
      "West of Aberdeen, Mina is the closer stop on U.S. 12, and Ipswich is the Edmunds County seat about half an hour out. That is the planning fact. The bathroom work is the same list used in Aberdeen: showers, vanities, tile, accessibility changes, and full remodels.",
      "Have the address ready, and say whether anyone in the house needs a lower entry or a seat. Those details change the quote more than the county line does.",
    ],
    nearby: ["mina", "aberdeen", "mobridge"],
    faqs: [
      {
        question: "Will you come to Ipswich for a quote?",
        answer:
          "Yes, by appointment. Ipswich is about 28 miles west of the Aberdeen shop on U.S. 12. Call (605) 290-6399 and we will set a time to see the bathroom.",
      },
    ],
  },
  {
    slug: "redfield",
    name: "Redfield",
    county: "Spink County",
    drive: "About 42 miles south of Aberdeen on U.S. Highway 281, roughly 45 minutes.",
    title: "Bathroom Upgrades in Redfield, SD | NM Bath Upgrades",
    description:
      "Bathroom upgrades in Redfield, SD, about 42 miles south of Aberdeen on U.S. 281. Call NM Bath Upgrades at (605) 290-6399.",
    h1: "Bathroom upgrades in Redfield, South Dakota",
    paragraphs: [
      "Redfield is the Spink County seat, about 42 miles south of Aberdeen on U.S. Highway 281, roughly a 45-minute drive. Warner is on that same road and much closer. A Redfield quote is a planned trip past Warner, not a quick south-edge errand.",
      "Older in-town houses here often have small baths. The quote might be a shower conversion, a vanity that finally has drawers, or a floor that meets the hallway cleanly. Because the drive is longer, we would rather group the visit than treat it as a drop-in. Call with a couple of times that work, and we will match that against the calendar.",
      "Spink County is not Brown County, and the shop does not have a second base in Redfield. Every visit starts from Aberdeen. If that drive does not make sense for a very small repair, we will say so on the phone before anyone burns the gas.",
    ],
    angleHeading: "Farther south, still on 281",
    angle: [
      "Use this page if the bathroom is in Redfield or just outside it. If you are in Warner, that shorter trip has its own page and its own expectation. Mixing them up is how a 15-minute drive becomes a 45-minute one in the wrong direction.",
      "The service pages linked below describe the work. This page is only about getting there and what kind of rooms we expect to be asked about.",
    ],
    nearby: ["warner", "aberdeen"],
    faqs: [
      {
        question: "Do you schedule Redfield separately from Warner?",
        answer:
          "Yes. Warner is about 13 miles south of Aberdeen. Redfield is about 42 miles south, in Spink County. They are both on U.S. 281, and they are not the same trip.",
      },
    ],
  },
  {
    slug: "webster",
    name: "Webster",
    county: "Day County",
    drive: "About 54 miles east of Aberdeen on U.S. Highway 12, past Groton.",
    title: "Bathroom Upgrades in Webster, SD | NM Bath Upgrades",
    description:
      "Bathroom upgrades in Webster, SD, about 54 miles east of Aberdeen on U.S. 12. Call NM Bath Upgrades at (605) 290-6399.",
    h1: "Bathroom upgrades in Webster, South Dakota",
    paragraphs: [
      "Webster is the Day County seat, about 54 miles east of Aberdeen on U.S. Highway 12, past Groton. The drive is about an hour. Day County is lake country, and Waubay's lakes sit in that same neighborhood of the map. That geography is why a Webster quote is not a Groton quote with a different city name.",
      "In-town bungalows and houses farther toward the lakes both show up. A lake-season house and a year-round house do not always want the same floor or the same ventilation. We talk about moisture and about who uses the room in January. We do not advertise a lake-house specialty, and we do not take work so far past Webster that the drive stops making sense. If the address is a stretch, the phone call is where we say no.",
      "Groton is the Brown County town on the way. If your bathroom is in Groton, use that page. If it is in Webster, plan on the longer eastbound drive and a scheduled visit from the Aberdeen shop.",
    ],
    angleHeading: "Day County and the lakes",
    angle: [
      "The practical topics on a Webster visit are the ones the climate and the houses suggest: a shower entry someone can use year-round, a fan that actually moves air, and a floor that can handle wet feet. Those are remodeling choices. They are written into a quote after we see the room.",
      "Britton is northeast of Aberdeen in Marshall County and is not on this U.S. 12 run. A Webster day and a Britton day are separate. Tell us which town, not just 'east of Aberdeen.'",
    ],
    nearby: ["groton", "britton", "watertown"],
    faqs: [
      {
        question: "Is Webster close enough for a quote visit?",
        answer:
          "It is on the list, with a real drive attached: about 54 miles east of Aberdeen on U.S. 12, past Groton, about an hour. We schedule it. We do not treat it as a local stop.",
      },
    ],
  },
  {
    slug: "mobridge",
    name: "Mobridge",
    county: "Walworth County",
    drive: "About 85 miles west of Aberdeen on U.S. Highway 12, roughly an hour and a half, on the Missouri River.",
    title: "Bathroom Upgrades in Mobridge, SD | NM Bath Upgrades",
    description:
      "Bathroom upgrades in Mobridge, SD, about 85 miles west of Aberdeen on U.S. 12. Visits are scheduled. Call (605) 290-6399.",
    h1: "Bathroom upgrades in Mobridge, South Dakota",
    paragraphs: [
      "Mobridge is the west end of this list. It sits on the Missouri River in Walworth County, about 85 miles west of Aberdeen on U.S. Highway 12, through Ipswich and Mina. Plan on about an hour and a half. That distance is the point of a separate page: we will not describe Mobridge as if it were a neighboring subdivision. Watertown is a different direction and a longer drive.",
      "Quote visits are scheduled on purpose, sometimes on a day that also makes sense for Ipswich if you asked for that and the calendar agrees. They are not same-day emergency calls, and this site does not offer a 24-hour promise. If the bathroom can wait for a planned trip, call and we will say whether we can put Mobridge on the book.",
      "The work itself is the same set of bathroom upgrades: a tub that should become a shower, a walk-in entry, a vanity, tile, or changes that make the room easier to use. The river town does not get a different trade. It gets an honest drive time.",
    ],
    angleHeading: "The Missouri River end of the route",
    angle: [
      "Ipswich is the Edmunds County seat partway along U.S. 12. If you are there, you are not in Mobridge, and the drive from the shop is about a third as long. Use the Ipswich page for that quote.",
      "From Mobridge, the shop phone is still (605) 290-6399 and the company is still based in Aberdeen. There is no second office on the river.",
    ],
    nearby: ["ipswich"],
    faqs: [
      {
        question: "Will you really drive to Mobridge for a bathroom quote?",
        answer:
          "Mobridge is on the service list, and the drive is about 85 miles west, roughly an hour and a half. We schedule those visits. Call first so we can tell you if the timing works.",
      },
    ],
  },
  {
    slug: "britton",
    name: "Britton",
    county: "Marshall County",
    drive: "Roughly an hour northeast of Aberdeen, in Marshall County. It is not a stop on U.S. 12.",
    title: "Bathroom Upgrades in Britton, SD | NM Bath Upgrades",
    description:
      "Bathroom upgrades in Britton, SD, roughly an hour northeast of Aberdeen. NM Bath Upgrades schedules the trip. Call (605) 290-6399.",
    h1: "Bathroom upgrades in Britton, South Dakota",
    paragraphs: [
      "Britton is the Marshall County seat, northeast of Aberdeen, roughly an hour from the shop. It is not on the U.S. 12 line that runs east through Groton and Webster, and it is not on the U.S. 281 line that runs south through Warner. A Britton quote is its own trip. We do not pick it up on the way to somewhere else.",
      "The houses are the in-town stock of a county seat and the farm homes around it. The bathroom requests match the rest of this site: a shower that is easier to enter, a vanity, tile, or a full room when the fixtures have all aged together. Because the drive stands alone, we want a clear description of the room before we put the miles on the truck.",
      "Frederick is north of Aberdeen and still in Brown County, closer than Britton. Webster is east, in Day County. If you are looking at this page from one of those towns, switch to that page so the drive you hear on the phone matches the driveway we are going to.",
    ],
    angleHeading: "A separate trip northeast",
    angle: [
      "Tell us the address and what has to change. A grab bar and a handheld sprayer are a different visit from a gutted bathroom, and on a one-hour drive that difference decides whether the trip is worth making.",
      "The phone number does not change with the county. Call (605) 290-6399. The company is Neptune Monkey LLC, doing this work as NM Bath Upgrades, based in Aberdeen.",
    ],
    nearby: ["sisseton", "webster", "frederick"],
    faqs: [
      {
        question: "Is Britton on the way to Webster?",
        answer:
          "No. Webster is east on U.S. 12. Britton is northeast, in Marshall County, roughly an hour from Aberdeen, and it is scheduled as its own trip.",
      },
    ],
  },
  {
    slug: "frederick",
    name: "Frederick",
    county: "Brown County",
    drive: "About 30 miles north of Aberdeen, around a 40-minute drive, still in Brown County.",
    title: "Bathroom Upgrades in Frederick, SD | NM Bath Upgrades",
    description:
      "Bathroom upgrades in Frederick, SD, about 30 miles north of Aberdeen. Call NM Bath Upgrades at (605) 290-6399.",
    h1: "Bathroom upgrades in Frederick, South Dakota",
    paragraphs: [
      "Frederick is north of Aberdeen, about 30 miles and around 40 minutes, and it is still in Brown County. It is not Warner, which is 13 miles south, and it is not Britton, which is a Marshall County trip of about an hour to the northeast. North is its own direction from the shop.",
      "The town is small. Bathrooms we get asked about in towns this size are often the original full bath in an older house, and the upgrade is the thing that makes the house easier to keep living in: a shower entry, a seat, a vanity that stores more than a toothbrush. That is the conversation. A full remodel is available when the room needs more than one fixture.",
      "We schedule Frederick as a half-day style visit, not as an errand taped onto a south-side Aberdeen job. Call with the address. If the work is tiny enough that the drive is the whole cost, we would rather tell you that before we come.",
    ],
    angleHeading: "North of Aberdeen, still Brown County",
    angle: [
      "Brown County on this site includes Aberdeen, Groton to the east, Warner to the south, and Frederick to the north. The company is based in Aberdeen for all four. The drive is not.",
      "Accessibility upgrades and solid showers are the requests that come up most in a phone call from a smaller town. Read those service pages for the work itself. Use this page for the trip.",
    ],
    nearby: ["aberdeen", "britton"],
    faqs: [
      {
        question: "How far north is Frederick from the shop?",
        answer:
          "About 30 miles north of Aberdeen, around a 40-minute drive, still in Brown County. Call (605) 290-6399 to schedule a look at the bathroom.",
      },
    ],
  },
  {
    slug: "mina",
    name: "Mina",
    county: "Edmunds County",
    drive: "About 13 miles west of Aberdeen on U.S. Highway 12.",
    title: "Bathroom Upgrades in Mina, SD | NM Bath Upgrades",
    description:
      "Bathroom upgrades in Mina, SD, about 13 miles west of Aberdeen on U.S. 12. Call NM Bath Upgrades at (605) 290-6399.",
    h1: "Bathroom upgrades in Mina, South Dakota",
    paragraphs: [
      "Mina is the close town west of Aberdeen, about 13 miles out on U.S. Highway 12, just over the line into Edmunds County. Warner is a similar distance, but south on U.S. 281. A Mina visit is the westbound neighbor trip, not the southbound one.",
      "Mina Lake Recreation Area sits off that same highway, about 12 miles west of Aberdeen. Some houses are in the little town, and some are lake places. We quote the bathroom that is there. We do not treat a lake cabin as a different trade, and we do not publish a street address for ourselves.",
      "Ipswich is farther west on U.S. 12, the Edmunds County seat, about 28 miles from Aberdeen. If the bathroom is in Mina, say Mina. If it is in Ipswich, that is a longer scheduled visit. The two are not one stop.",
    ],
    angleHeading: "The west neighbor, before Ipswich",
    angle: [
      "Because Mina is close, a quote can be a short trip without becoming an all-day highway run. It is still scheduled by phone. Call (605) 290-6399 and say whether the house is in town or out by the lake.",
      "The work is the same list used in Aberdeen: a tub that should be a shower, a walk-in entry, a vanity, tile, or a full room when more than one fixture is tired. The page for each of those jobs is linked below.",
    ],
    nearby: ["aberdeen", "ipswich"],
    faqs: [
      {
        question: "Is Mina the same trip as Ipswich?",
        answer:
          "No. Mina is about 13 miles west of Aberdeen on U.S. 12. Ipswich is the county seat farther west, about 28 miles out. Tell us which one when you call.",
      },
    ],
  },
  {
    slug: "sisseton",
    name: "Sisseton",
    county: "Roberts County",
    drive: "About 65 miles northeast of Aberdeen, roughly an hour and a quarter, in Roberts County.",
    title: "Bathroom Upgrades in Sisseton, SD | NM Bath Upgrades",
    description:
      "Bathroom upgrades in Sisseton, SD, about 65 miles northeast of Aberdeen in Roberts County. Call (605) 290-6399.",
    h1: "Bathroom upgrades in Sisseton, South Dakota",
    paragraphs: [
      "Sisseton is the Roberts County seat, about 65 miles northeast of Aberdeen, roughly an hour and a quarter. It is not Britton, which is closer, in Marshall County, about an hour out. It is not Watertown, which is southeast in Codington County and a longer drive.",
      "The town sits up on the Coteau, with Lake Traverse to the east. Quote requests here are scheduled as their own trip. We do not pick Sisseton up on the way to Webster, because Webster is the U.S. 12 town and Sisseton is not on that line. Call with the address of the bathroom and what has to change before we put the miles on the truck.",
      "A unique project past Sisseton, or anywhere else in South Dakota that is not on this regular list, is the statewide conversation. We make special trips for unique projects, by arrangement, and each one is considered case by case. Sisseton itself is a regular scheduled town on this list.",
    ],
    angleHeading: "Roberts County, not a Webster stop",
    angle: [
      "Have the town right when you call. Britton, Webster, Sisseton, and Watertown are four different drives from Aberdeen. Mixing them up is how a one-hour trip becomes a two-hour one.",
      "The bathroom work does not change with the county: showers, vanities, tile, accessibility changes, and full remodels. This page is about the trip. The service pages describe the work.",
    ],
    nearby: ["britton", "watertown", "webster"],
    faqs: [
      {
        question: "Do you schedule Sisseton separately from Britton?",
        answer:
          "Yes. Britton is in Marshall County, roughly an hour northeast of Aberdeen. Sisseton is the Roberts County seat, about 65 miles northeast, roughly an hour and a quarter. They are not the same appointment.",
      },
    ],
  },
  {
    slug: "watertown",
    name: "Watertown",
    county: "Codington County",
    drive: "About 100 miles southeast of Aberdeen, roughly an hour and 45 minutes.",
    title: "Bathroom Upgrades in Watertown, SD | NM Bath Upgrades",
    description:
      "Bathroom upgrades in Watertown, SD, about 100 miles southeast of Aberdeen. Visits are scheduled. Call (605) 290-6399.",
    h1: "Bathroom upgrades in Watertown, South Dakota",
    paragraphs: [
      "Watertown is the Codington County seat, about 100 miles southeast of Aberdeen, roughly an hour and 45 minutes. It is the southeast end of the regular list. Webster is closer and more nearly due east, on U.S. 12 in Day County. Sisseton is northeast, in Roberts County. A Watertown day is not either of those.",
      "Lake Kampeska is in Watertown, and the city is larger than the highway towns between here and there. The bathrooms we get asked about are still ordinary house baths: a tub that should become a shower, a walk-in entry, a vanity, tile, or a full room. The size of the city does not change the quote. We still look at the room before we price it.",
      "Because the drive is long, Watertown visits are scheduled on purpose. They are not same-day calls. If the project is somewhere in South Dakota beyond this list, that is a special trip for a unique project, by arrangement, and it is considered case by case. Watertown itself is on the regular list.",
    ],
    angleHeading: "The southeast end of the regular list",
    angle: [
      "Call (605) 290-6399 with the address and whether this is the only bathroom. On a drive this long, a single fixture and a full remodel are different decisions, and we would rather sort that out before anyone leaves Aberdeen.",
      "The company is Neptune Monkey LLC, doing this bathroom work as NM Bath Upgrades, based in Aberdeen. There is no second office in Watertown, and we do not publish a street address.",
    ],
    nearby: ["webster", "sisseton"],
    faqs: [
      {
        question: "Is Watertown a regular quote trip or a special statewide trip?",
        answer:
          "Watertown is on the regular list, about 100 miles southeast of Aberdeen, and the visit is scheduled. A project somewhere else in South Dakota, off this list, is the special trip we consider case by case.",
      },
    ],
  },
];

const areaOrder = [
  "aberdeen",
  "groton",
  "mina",
  "ipswich",
  "warner",
  "redfield",
  "webster",
  "britton",
  "frederick",
  "mobridge",
  "sisseton",
  "watertown",
] as const;

export const areas: Area[] = areaOrder.map((slug) => {
  const area = areaEntries.find((item) => item.slug === slug);
  if (!area) throw new Error(`Missing service-area entry: ${slug}`);
  return area;
});

export function getArea(slug: string): Area | undefined {
  return areas.find((area) => area.slug === slug);
}
