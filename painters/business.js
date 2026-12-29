// The made-up "Your Painting Co." Handled shows painters. Everything here is an example. Keep demo: true.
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
  walls: [["Linen", "#EFE6D2"], ["Sage", "#7C9A82"], ["Harbor", "#4C6B8A"], ["Clay", "#BF7A5A"], ["Butter", "#EBC877"], ["Slate", "#5C6675"], ["Barn red", "#96362F"], ["White", "#F6F5F1"]],
  doors: [["Marigold", "#F0B541"], ["Black", "#1B2433"], ["Red", "#B8322A"], ["Teal", "#1F7A78"]],
  services: [
    { id: "exterior", art: "still", name: "Exterior painting", short: "Exterior", blurb: "Siding, brick, trim and shutters.", price: 0, days: [3, 5],
      questions: [
        { id: "size", label: "How tall is the house?", options: [{ id: "1", label: "One story", add: 3200 }, { id: "2", label: "Two stories", add: 4800, addDays: 1 }, { id: "3", label: "Three stories", add: 6800, addDays: 3 }] },
        { id: "wall", label: "What are we painting?", options: [{ id: "siding", label: "Siding" }, { id: "brick", label: "Brick", mult: 1.3, addDays: 1 }, { id: "stucco", label: "Stucco", mult: 1.15 }, { id: "trim", label: "Trim and shutters only", mult: .4 }] },
        { id: "extra", label: "Anything else?", multi: true, options: [{ id: "rot", label: "Rotted wood to fix", add: 400, mode: "from", addDays: 1 }, { id: "wash", label: "Pressure washing", add: 350 }] }
      ], text: "We wash it, scrape it, fix the bad wood, then paint. In that order.", tags: ["Siding", "Brick", "Trim", "Wood repair"] },
    { id: "interior", art: "interior", name: "Interior painting", short: "Interior", blurb: "Walls, ceilings, trim and doors.", price: 0, days: [1, 2],
      questions: [
        { id: "rooms", label: "How much of the house?", options: [{ id: "1", label: "One room", add: 450 }, { id: "3", label: "2 to 3 rooms", add: 1200, addDays: 1 }, { id: "6", label: "4 to 6 rooms", add: 2600, addDays: 3 }, { id: "all", label: "Whole house", add: 5200, addDays: 5 }] },
        { id: "what", label: "What else gets painted?", multi: true, options: [{ id: "ceil", label: "Ceilings", mult: 1.2 }, { id: "trim", label: "Trim and doors", mult: 1.25, addDays: 1 }, { id: "patch", label: "Drywall repair", add: 250, mode: "from" }] }
      ], text: "Furniture covered, floors covered, edges you could check with a ruler.", tags: ["Walls", "Ceilings", "Trim and doors"] },
    { id: "cabinets", art: "cabinets", name: "Cabinet painting", short: "Cabinets", blurb: "A new kitchen without a new kitchen.", price: 0, days: [4, 6],
      questions: [{ id: "size", label: "How big is the kitchen?", options: [{ id: "s", label: "Small", note: "up to 15 doors", add: 2400 }, { id: "m", label: "Medium", note: "16 to 30 doors", add: 3600, addDays: 1 }, { id: "l", label: "Large", note: "over 30 doors", add: 5200, addDays: 2 }] }],
      text: "Keep the cabinets you have. Change how the whole kitchen feels.", tags: ["Kitchens", "Bathrooms", "Built-ins"] },
    { id: "garage", art: "garage", name: "Garage and epoxy", short: "Garage floors", blurb: "Epoxy floors and painted walls.", price: 0, days: [2, 3],
      questions: [{ id: "size", label: "How many cars fit?", options: [{ id: "1", label: "1 car", add: 1100 }, { id: "2", label: "2 cars", add: 1900 }, { id: "3", label: "3 or more", add: 2700, addDays: 1 }] }, { id: "walls", label: "Add to it", multi: true, options: [{ id: "walls", label: "Paint the garage walls", add: 700, addDays: 1 }] }],
      text: "Epoxy that wipes clean and a garage you'd leave open.", tags: ["Epoxy floors", "Garage walls"] },
    { id: "deck", art: "deck", name: "Decks and fences", short: "Decks", blurb: "Wash, sand, stain and seal.", price: 0, days: [1, 2],
      questions: [{ id: "size", label: "How big is it?", options: [{ id: "s", label: "Small deck", add: 700 }, { id: "m", label: "Large deck", add: 1300, addDays: 1 }, { id: "f", label: "Fence", add: 1100, addDays: 1 }] }],
      text: "Sun and rain wear wood out fast. Stain buys you years.", tags: ["Stain", "Seal", "Fences"] },
    { id: "store", art: "store", name: "Commercial painting", short: "Commercial", blurb: "Storefronts, offices and rentals.", mode: "inspect", price: 0,
      questions: [{ id: "kind", label: "What kind of place?", options: [{ id: "s", label: "Store or restaurant" }, { id: "o", label: "Office" }, { id: "r", label: "Rental or apartments" }, { id: "w", label: "Warehouse" }] }],
      text: "Nights and weekends, so you can stay open.", tags: ["Storefronts", "Offices", "Rentals"] }
  ]
};
