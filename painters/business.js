// The fill-in painter website. To make a real one: copy this folder, then replace every [bracket] below with the painter's real info.
// Anything still in [brackets] shows as a marked blank on the page. Photos: put the file in photos/ and write its name; "" shows an empty photo spot.
// Never make up a review, a year, a license or a before photo. Leave the blank or delete the line. Set demo: false when it is a real client.
globalThis.BUSINESS = {
  name: "Your Painting Co.",
  phone: "+15555550123",
  phoneDisplay: "(555) 555-0123",
  demo: true,
  examplePrices: true,
  rangeTop: 1.35,
  inspectText: "Free visit first",
  visit: {
    firstDay: 2, daysAhead: 60, closed: [0],
    windows: [{ id: "am", label: "Morning", time: "8 – 11 AM" }, { id: "mid", label: "Midday", time: "11 AM – 2 PM" }, { id: "pm", label: "Afternoon", time: "2 – 5 PM" }],
    saturday: ["am", "mid"]
  },
  starts: ["As soon as possible", "In 2 to 4 weeks", "In 1 to 3 months", "Just planning"],
  walls: [["Forest", "#4A6656"], ["Harbor", "#35536E"], ["Clay", "#BF6B4A"], ["Butter", "#E8BE62"], ["Barn red", "#96362F"], ["Charcoal", "#3B4148"]],
  wordmark: "Your Painting",
  // the big line you scroll into after the first photo
  since: ["Painting [your town]", "since [2012]"],
  // lights up word by word as you scroll
  lead: "Walls, siding, cabinets, porches, and the repairs underneath. You make one call, and one crew does all of it.",
  // the fan of photos: [file, caption]. Use their real jobs.
  gallery: [["pinkdoor.jpg", "Brick and front door"], ["porch.jpg", "Porch and ceiling"], ["bluedoor.jpg", "Front door"], ["white.jpg", "Full exterior"], ["cabinets.jpg", "Kitchen and cabinets"], ["brick.jpg", "Painted brick"], ["interior.jpg", "Living room"]],
  // four quick facts
  facts: [["[4.9]", "stars on Google"], ["[120]", "Google reviews"], ["[12]", "years painting"], ["[Licensed]", "and insured"]],
  steps: [
    ["Tell us about the job", "Pick what needs painting and see a price range right away."],
    ["We come take a look", "Pick a day. The visit is free, and you get the final price in writing."],
    ["We paint it", "We cover, prep, paint and clean up. Then you walk it with us before we're done."]
  ],
  jobs: [
    { title: "[Two-story exterior]", town: "[Town, ST]", note: "[What was wrong, what you did and how long it took.]", before: "", after: "" },
    { title: "[Kitchen cabinets]", town: "[Town, ST]", note: "[What was wrong, what you did and how long it took.]", before: "", after: "" },
    { title: "[Living room and hall]", town: "[Town, ST]", note: "[What was wrong, what you did and how long it took.]", before: "", after: "" }
  ],
  reviews: {
    link: "", // their Google reviews page
    note: "Real ones, word for word, straight from your Google page.",
    list: [
      { text: "[Your best Google review goes here, word for word. Pick one that talks about how clean and on time you were.]", who: "[Customer name]", when: "[Month and year]" },
      { text: "[A review about a big exterior job.]", who: "[Customer name]", when: "[Month and year]" },
      { text: "[A review from somebody who hired you twice.]", who: "[Customer name]", when: "[Month and year]" }
    ]
  },
  story: {
    title: "Ask for [your name]", photo: "owner.jpg",
    text: ["[Your name] started painting in [year] and still walks every job. This is where your story and your photo go."]
  },
  towns: ["[Your town]", "[Town 2]", "[Town 3]", "[Town 4]", "[Town 5]", "[Town 6]"],
  faq: [
    ["Is the estimate free?", "Yes. Pick a day, we come look, and you get the price in writing."],
    ["Do I need to be home?", "[Your answer. Most painters say: only for the first walk-through and the last one.]"],
    ["What paint do you use?", "[The brands you use and why.]"],
    ["How long does it take?", "Most rooms take a day or two. A full exterior is usually most of a week. We tell you before we start."],
    ["Do you guarantee your work?", "[Your guarantee: how long and what it covers.]"],
    ["How do I pay?", "[Cards, checks, cash, financing, and when each part is due.]"]
  ],
  hours: "[Mon to Fri 8 to 5, Sat 9 to 1]", email: "[you@yourcompany.com]", license: "[License number]",
  social: [["Instagram", ""], ["Facebook", ""], ["Google", ""]],
  services: [
    { id: "exterior", photo: "exterior", name: "Exterior painting", short: "Exterior", blurb: "Siding, brick, trim and shutters.", price: 0, days: [3, 5],
      questions: [
        { id: "size", label: "How tall is the house?", options: [{ id: "1", label: "One story", add: 3200 }, { id: "2", label: "Two stories", add: 4800, addDays: 1 }, { id: "3", label: "Three stories", add: 6800, addDays: 3 }] },
        { id: "wall", label: "What are we painting?", options: [{ id: "siding", label: "Siding" }, { id: "brick", label: "Brick", mult: 1.3, addDays: 1 }, { id: "stucco", label: "Stucco", mult: 1.15 }, { id: "trim", label: "Trim and shutters only", mult: .4 }] },
        { id: "extra", label: "Anything else?", multi: true, options: [{ id: "rot", label: "Rotted wood to fix", add: 400, mode: "from", addDays: 1 }, { id: "wash", label: "Pressure washing", add: 350 }] }
      ], text: "We wash it, scrape it and fix the bad wood before we paint.", tags: ["Siding", "Brick", "Trim and shutters", "Wood repair"] },
    { id: "interior", photo: "interior", name: "Interior painting", short: "Interior", blurb: "Walls, ceilings, trim and doors.", price: 0, days: [1, 2],
      questions: [
        { id: "rooms", label: "How much of the house?", options: [{ id: "1", label: "One room", add: 450 }, { id: "3", label: "2 to 3 rooms", add: 1200, addDays: 1 }, { id: "6", label: "4 to 6 rooms", add: 2600, addDays: 3 }, { id: "all", label: "Whole house", add: 5200, addDays: 5 }] },
        { id: "what", label: "What else gets painted?", multi: true, options: [{ id: "ceil", label: "Ceilings", mult: 1.2 }, { id: "trim", label: "Trim and doors", mult: 1.25, addDays: 1 }, { id: "patch", label: "Drywall repair", add: 250, mode: "from" }] }
      ], text: "Furniture and floors covered. Straight lines, clean edges.", tags: ["Walls", "Ceilings", "Trim and doors"] },
    { id: "cabinets", photo: "cabinets", name: "Cabinet painting", short: "Cabinets", blurb: "A new kitchen without a new kitchen.", price: 0, days: [4, 6],
      questions: [{ id: "size", label: "How big is the kitchen?", options: [{ id: "s", label: "Small", note: "up to 15 doors", add: 2400 }, { id: "m", label: "Medium", note: "16 to 30 doors", add: 3600, addDays: 1 }, { id: "l", label: "Large", note: "over 30 doors", add: 5200, addDays: 2 }] }],
      text: "Keep the cabinets you have. Change the whole kitchen.", tags: ["Doors and drawers", "Islands", "Built-ins"] },
    { id: "repair", photo: "repair", name: "Drywall repair", short: "Drywall", blurb: "Holes, cracks and water stains.", price: 0, days: [1, 2],
      questions: [{ id: "size", label: "How much needs fixing?", options: [{ id: "s", label: "A few small holes", add: 250 }, { id: "m", label: "One big patch", add: 450 }, { id: "l", label: "A whole wall or ceiling", add: 900, addDays: 1 }] }],
      text: "Patched, sanded and painted, so you can't find the spot later.", tags: ["Holes", "Cracks", "Water stains"] },
    { id: "deck", photo: "porch", name: "Porches and decks", short: "Porches", blurb: "Wash, sand, stain and seal.", price: 0, days: [1, 2],
      questions: [{ id: "size", label: "How big is it?", options: [{ id: "s", label: "Small deck", add: 700 }, { id: "m", label: "Large deck", add: 1300, addDays: 1 }, { id: "f", label: "Fence", add: 1100, addDays: 1 }] }],
      text: "Washed, sanded, then stained or painted to stand up to the weather.", tags: ["Decks", "Porches", "Fences"] }
  ]
};
