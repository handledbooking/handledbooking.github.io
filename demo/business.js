/* =====================================================================================
   BUSINESS SETTINGS: "Your Shop", the made-up sample shop on the Handled website (handled site /demo/).
   It lets shop owners tap through a real booking page without anyone else's brand on it.
   Every price here is an example. demo: true, so nothing is sent anywhere; calls and texts
   from the page reach Handled's own number, which is the point: interested owners reach us.
   Artwork in photos/ is drawn by make-art.mjs (no stock photos).
   ===================================================================================== */
globalThis.BUSINESS = {
  // ---------- Who they are ----------
  name: "Your Shop",
  shortName: "Your Shop",
  legalName: "Sample shop by Handled · prices are examples",
  tagline: "This could be your shop's booking page",
  timezone: "America/New_York",

  // ---------- Contact (Handled's own, so owners who tap "call" reach us) ----------
  phone: "+17703154960",
  phoneDisplay: "(770) 315-4960",
  email: "handledbooking@gmail.com",
  website: "../",
  socials: {},
  reviewUrl: "",

  // ---------- Location (made up: no real address) ----------
  locations: [
    { id: "atl", name: "Your City", address: "Your address here", phone: "+17703154960", phoneDisplay: "(770) 315-4960",
      map: "https://maps.google.com/?q=auto+shop+near+me", photo: "photos/shop.svg",
      hours: { 0: null, 1: [8, 18], 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 18], 6: [9, 16] } },
  ],
  bookingDays: 7,
  lastDropOffBeforeClose: 2,

  // ---------- Look (Handled's colors: black, blue, red) ----------
  logo: "photos/logo.svg",
  favicon: "photos/favicon.svg",
  heroPhoto: "photos/hero.svg",
  shopPhoto: "photos/shop.svg",
  colors: { bg: "#07070B", card: "#0E0E15", line: "#2A2433", pink: "#2E6BFF", red: "#FF2E3E", text: "#FFFFFF", muted: "#A3A2B0" },
  fonts: { heading: "Barlow Condensed", body: "DM Sans" },

  // ---------- Words on the page ----------
  headline: ["Your shop.", "Booked online."],
  intro: "This is a sample booking page from Handled. Tap any service, add your car and see the price, then pick a time. Prices are examples; your page uses your menu.",
  slogan: "Price it. Book it. Handled.",
  area: "Sample shop",
  hoursPill: "Mon–Fri 8–6 · Sat 9–4",
  steps: [
    ["Build it", "Pick everything you need done: oil change, brakes, tint, tires. Stack it all in one visit."],
    ["See your price", "Instant prices on menu services. Bigger jobs show a starting price, repairs get a free inspection."],
    ["Book it", "Pick an open drop-off time. The shop gets the booking by text and email, you get a reminder."],
  ],
  seo: {
    title: "Sample booking page · Handled",
    description: "Try a Handled instant-quote booking page: pick services, see the price and book a time. Prices are examples.",
    shareTitle: "Try a sample booking page",
    shareDescription: "Pick services, see your price, book a time. A Handled demo for auto shops.",
    shareImage: "photos/hero.svg",
  },
  searchEngines: false,
  photoReviewAbout: "a general auto repair and customization shop (oil changes, brakes, tint, tires, alignment, detailing, diagnostics)",

  // ---------- Pricing (all examples) ----------
  rangeTop: 1.2,
  bodies: [ ["Car", "Car / coupe"], ["SUV", "SUV"], ["Truck", "Truck"], ["Van", "Van"] ],
  sizeMultipliers: { Car: 1, SUV: 1.2, Truck: 1.25, Van: 1.25 },
  deposit: { percent: 25, minimum: 75 },

  services: [
    { id: "oil", name: "Oil change", short: "Oil change", icon: "wrench", image: "photos/oil.svg", mode: "instant", price: 0, flat: true, comeBackMonths: 5,
      blurb: "Oil, filter and a quick safety check.",
      questions: [
        { id: "oil", label: "Oil type", options: [
          { id: "conv", label: "Conventional", add: 49, short: "Conventional oil change" },
          { id: "blend", label: "Synthetic blend", add: 69, short: "Synthetic blend oil change" },
          { id: "full", label: "Full synthetic", add: 89, short: "Full synthetic oil change" } ] },
      ] },

    { id: "brakes", name: "Brakes", short: "Brakes", icon: "brake", image: "photos/brakes.svg", mode: "inspect", price: 0, photosHelp: true,
      blurb: "Free brake check, honest quote.",
      questions: [
        { id: "axle", label: "Which brakes", options: [ { id: "front", label: "Front" }, { id: "rear", label: "Rear" }, { id: "both", label: "Front & rear" }, { id: "unsure", label: "Not sure" } ] },
        { id: "issue", label: "What's going on", multi: true, options: [
          { id: "squeal", label: "Squealing" }, { id: "grind", label: "Grinding" }, { id: "shake", label: "Shaking / vibration" }, { id: "light", label: "Warning light" } ] },
      ] },

    { id: "tint", name: "Window tint", short: "Tint", icon: "tint", image: "photos/tint.svg", mode: "instant", price: 0, flat: true,
      blurb: "Every side and back window, any shade.",
      questions: [
        { id: "vehicle", label: "Tint price for", options: [
          { id: "car", label: "2 or 4 door car", add: 199, short: "Car tint", bodies: ["Car"] },
          { id: "suv", label: "SUV or van", add: 239, short: "SUV tint", bodies: ["SUV", "Van"] },
          { id: "truck", label: "Pickup truck", add: 249, short: "Truck tint", bodies: ["Truck"] } ] },
        { id: "shade", label: "Shade", options: [
          { id: "35", label: "35%", note: "Georgia legal" }, { id: "50", label: "50%", note: "Georgia legal" },
          { id: "20", label: "20%", note: "Not GA legal on side windows" }, { id: "5", label: "5% limo", note: "Not GA legal on side windows" } ] },
      ] },

    { id: "tires", name: "Tires", short: "Tires", icon: "tire", image: "photos/tires.svg", mode: "from", price: 0, photosHelp: true,
      blurb: "New tires, mounted and balanced.",
      questions: [
        { id: "size", label: "Wheel size", options: [
          { id: "t17", label: "Up to 17\"", add: 480 }, { id: "t20", label: "18–20\"", add: 680 }, { id: "t22", label: "21\" and up", add: 900 } ] },
        { id: "qty", label: "How many", options: [
          { id: "four", label: "Set of 4", short: "4 tires" }, { id: "two", label: "2 tires", mult: 0.5, short: "2 tires" }, { id: "one", label: "1 tire", mult: 0.25, short: "1 tire" } ] },
      ] },

    { id: "alignment", name: "Wheel alignment", short: "Alignment", icon: "wheel", image: "photos/alignment.svg", mode: "instant", price: 0, flat: true,
      blurb: "Stops pulling and uneven tire wear.",
      questions: [
        { id: "type", label: "Alignment", options: [
          { id: "two", label: "Front-end (2 wheel)", add: 79, short: "2-wheel alignment" },
          { id: "four", label: "4 wheel", add: 109, short: "4-wheel alignment" } ] },
      ] },

    { id: "detail", name: "Detailing", short: "Detail", icon: "wash", image: "photos/detail.svg", mode: "instant", price: 0, sizeScaled: true, comeBackMonths: 4,
      blurb: "Hand wash to full detail.",
      questions: [
        { id: "pkg", label: "Package", options: [
          { id: "wash", label: "Hand wash", add: 35, short: "Hand wash" },
          { id: "interior", label: "Interior detail", add: 129, short: "Interior detail" },
          { id: "full", label: "Full detail", add: 199, short: "Full detail" } ] },
      ] },

    { id: "engine", name: "Check engine light", short: "Diagnostics", icon: "bolt", image: "photos/engine-light.svg", mode: "inspect", price: 0, photosHelp: true,
      blurb: "Free code scan, quote before any work.",
      questions: [
        { id: "symptom", label: "What's going on", multi: true, options: [
          { id: "light", label: "Light is on" }, { id: "flash", label: "Light is flashing" }, { id: "rough", label: "Running rough" }, { id: "noise", label: "Strange noise" }, { id: "other", label: "Something else" } ] },
      ] },

    { id: "ceramic", name: "Ceramic coating", short: "Ceramic coating", icon: "shield", image: "photos/ceramic.svg", mode: "instant", price: 0, sizeScaled: true, deposit: true,
      blurb: "Deep gloss, easy washes.",
      questions: [
        { id: "term", label: "Protection", options: [
          { id: "y1", label: "1 year", add: 399 }, { id: "y3", label: "3 years", add: 799 }, { id: "y5", label: "5 years", add: 1199 } ] },
      ] },
  ],

  // No "Recent builds" for the sample shop: it has no real work to show.
  photos: [],

  // Demo mode: nothing is sent anywhere. Keep it true: this is a sample.
  demo: true,

  supabase: { url: "", publishableKey: "" },
};
