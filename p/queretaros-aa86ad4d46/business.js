globalThis.BUSINESS = {
  name: "Queretaro's Painting & Remodeling",
  shortName: "Queretaro's",
  phone: "+16788861127",
  phoneDisplay: "678-886-1127",
  instagram: "https://www.instagram.com/qppaintigllc/",
  demo: true,
  examplePrices: true,
  rangeTop: 1.35,
  inspectText: "Free visit first",
  visit: {
    firstDay: 2,
    daysAhead: 60,
    closed: [0],          // 0 = Sunday
    windows: [
      { id: "am", label: "Morning", time: "8 – 11 AM" },
      { id: "mid", label: "Midday", time: "11 AM – 2 PM" },
      { id: "pm", label: "Afternoon", time: "2 – 5 PM" }
    ],
    saturday: ["am", "mid"]
  },
  starts: ["As soon as possible", "In 2 to 4 weeks", "In 1 to 3 months", "Just planning"],
  services: [
    { id: "exterior", name: "Exterior painting", short: "Exterior", image: "photos/crew-brick.jpg", blurb: "Siding, brick, trim and shutters.", price: 0, days: [3, 5],
      questions: [
        { id: "size", label: "How tall is the house?", options: [{ id: "1", label: "One story", add: 3200 }, { id: "2", label: "Two stories", add: 4800, addDays: 1 }, { id: "3", label: "Three stories", add: 6800, addDays: 3 }] },
        { id: "wall", label: "What are we painting?", options: [{ id: "siding", label: "Siding" }, { id: "brick", label: "Brick", mult: 1.3, addDays: 1 }, { id: "stucco", label: "Stucco", mult: 1.15 }, { id: "trim", label: "Trim and shutters only", mult: .4 }] },
        { id: "extra", label: "Anything else?", multi: true, options: [{ id: "rot", label: "Rotted wood to fix", add: 400, mode: "from", addDays: 1 }, { id: "wash", label: "Pressure washing", add: 350 }, { id: "deck", label: "Deck or fence", add: 900, addDays: 1 }] }
      ] },
    { id: "interior", name: "Interior painting", short: "Interior", image: "photos/door.jpg", blurb: "Walls, ceilings, trim and doors.", price: 0, days: [1, 2],
      questions: [
        { id: "rooms", label: "How much of the house?", options: [{ id: "1", label: "One room", add: 450 }, { id: "3", label: "2 to 3 rooms", add: 1200, addDays: 1 }, { id: "6", label: "4 to 6 rooms", add: 2600, addDays: 3 }, { id: "all", label: "Whole house", add: 5200, addDays: 5 }] },
        { id: "what", label: "What else gets painted?", multi: true, options: [{ id: "ceil", label: "Ceilings", mult: 1.2 }, { id: "trim", label: "Trim and doors", mult: 1.25, addDays: 1 }, { id: "patch", label: "Drywall repair", add: 250, mode: "from" }] }
      ] },
    { id: "cabinets", name: "Cabinet refinishing", short: "Cabinets", image: "photos/cabinets.jpg", blurb: "Lacquer finish on the cabinets you have.", price: 0, days: [4, 6],
      questions: [{ id: "size", label: "How big is the kitchen?", options: [{ id: "s", label: "Small", note: "up to 15 doors", add: 2400 }, { id: "m", label: "Medium", note: "16 to 30 doors", add: 3600, addDays: 1 }, { id: "l", label: "Large", note: "over 30 doors", add: 5200, addDays: 2 }] }] },
    { id: "garage", name: "Garage and epoxy floor", short: "Epoxy floor", image: "photos/garage.jpg", blurb: "Painted walls and an epoxy floor.", price: 0, days: [2, 3],
      questions: [
        { id: "size", label: "How many cars fit?", options: [{ id: "1", label: "1 car", add: 1100 }, { id: "2", label: "2 cars", add: 1900 }, { id: "3", label: "3 or more", add: 2700, addDays: 1 }] },
        { id: "walls", label: "Add to it", multi: true, options: [{ id: "walls", label: "Paint the garage walls", add: 700, addDays: 1 }] }
      ] },
    { id: "floors", name: "Hardwood floors", short: "Hardwood floors", image: "photos/floor.jpg", blurb: "Repair, sanding and refinishing.", price: 0, days: [2, 4],
      questions: [{ id: "size", label: "How much floor?", options: [{ id: "1", label: "One room", add: 900 }, { id: "3", label: "A few rooms", add: 2200, addDays: 1 }, { id: "all", label: "Whole house", add: 4200, addDays: 3 }] }] },
    { id: "other", name: "Commercial or remodeling", short: "Commercial or remodel", image: "photos/commercial.jpg", blurb: "Storefronts, offices, carpentry, tile.", mode: "inspect", price: 0,
      questions: [{ id: "kind", label: "What kind of job?", options: [{ id: "com", label: "Commercial painting" }, { id: "car", label: "Carpentry" }, { id: "tile", label: "Masonry or tile" }, { id: "rem", label: "Remodeling" }] }] }
  ],
  pairs: [],

  steps: [
    { photo: "photos/repair.jpg", title: "Repair", text: "Rotted wood comes out and new wood goes in." },
    { photo: "photos/prep.jpg", title: "Prep", text: "Sanding first, so the paint has something to hold." },
    { photo: "photos/door.jpg", title: "Paint", text: "Walls, trim and doors." },
    { photo: "photos/finish.jpg", title: "Finish", text: "Fresh paint, and the place cleaned up." }
  ],
  gallery: [
    { photo: "photos/crew-brick.jpg", caption: "Painted brick, crew at work" },
    { photo: "photos/azul.jpg", caption: "Exterior in blue" },
    { photo: "photos/suwanee.jpg", caption: "Exterior, finished" },
    { photo: "photos/epoxy.jpg", caption: "Epoxy floor" },
    { photo: "photos/floor.jpg", caption: "Hardwood floor repair" },
    { photo: "photos/garage.jpg", caption: "Garage: paint and epoxy" }
  ],
  areas: ["Johns Creek", "Alpharetta", "Cumming", "Suwanee", "Milton", "Sandy Springs", "Dawsonville", "Atlanta"]
};
