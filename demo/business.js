/* =====================================================================================
   BUSINESS SETTINGS: "Halfmoon Auto Studio", the made-up sample shop on the Handled website (/demo/).
   We send this page to shop owners as an example of what theirs could look like.
   MADE UP: the shop, its name, prices, hours and warranty. Never add reviews, ratings or customer counts,
   and never tell anyone it's a customer. demo: true, so nothing is sent anywhere. Calls and texts from the
   page reach Handled's own number, so interested owners reach us.
   Photos: Unsplash (free license), (color-*.jpg, mustang.jpg: unsplash.com/photos/ nkwkZX2xf1Q, rz07qNlthTA, 96WWtao4I60,
   ofLvD6Vgtbs, gx6m7BflPQc, RVVRYVxkKrQ, M09yaKs0z1I, uRbbJM3WL0g), by Yuvraj Singh (silver 911), studio.jpg (top of page): jbHbnz3lR3E, Priscilla Du Preez,
   Jeab Rosales, Kreit, Andre Tan, Eyosias G, Abhinav Choudhary, Luay Barani (2), mintosko, Zac Nielson,
   Bruno van der Kraan. The logo is ours.
   ===================================================================================== */
globalThis.BUSINESS = {
  // ---------- Who they are ----------
  name: "Halfmoon Auto Studio",
  shortName: "Halfmoon",
  legalName: "Halfmoon Auto Studio is a sample shop made by Handled. Prices, hours and warranty are examples. Photos from Unsplash.",
  tagline: "Detailing, wraps, film, coating and tint",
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
    { id: "main", name: "Your City", address: "Your address goes here", phone: "+17703154960", phoneDisplay: "(770) 315-4960",
      map: "https://maps.google.com/", photo: "photos/shop.jpg",
      hours: { 0: null, 1: [8, 18], 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 18], 6: [9, 16] } },
  ],
  bookingDays: 7,
  lastDropOffBeforeClose: 2,

  // ---------- Look ----------
  logo: "photos/logo.png",
  favicon: "photos/favicon.svg",
  heroPhoto: "photos/studio.jpg",
  heroStyle: "showcase", // shows the whole car beside the words, and above them on a phone
  shopPhoto: "photos/shop.jpg",
  colors: { bg: "#070A0F", card: "#0F151D", card2: "#16202B", line: "#253241", pink: "#5CC8FF", red: "#5CC8FF", btnText: "#04121C", text: "#FFFFFF", muted: "#A9B8C6" },
  fonts: { heading: "Barlow Condensed", body: "DM Sans" },

  // ---------- Words on the page ----------
  headline: ["Your car.", "Your price."],
  intro: "Detailing, wraps, paint protection, ceramic coating and tint. Choose what you want, see the price and book a time in about two minutes.",
  slogan: "Price it. Book it. Pull up.",
  area: "Sample shop",
  hoursPill: "Mon to Fri 8 to 6 · Sat 9 to 4",
  steps: [
    ["Pick the job", "A detail, a wrap, film, coating or tint. Stack as many as you want in one visit."],
    ["See your price", "It changes with your car and what you choose, before you talk to anybody."],
    ["Book it", "Pick an open time. The shop gets a text with the car, the job and the time."],
  ],
  // The strip across the top of the live page (instead of the usual preview notice). It has to say this is a sample.
  demoNote: { text: "Sample shop by Handled. Nothing here is really booked.", link: "../", linkText: "Get one for your shop" },
  seo: {
    title: "Sample shop booking page · Handled",
    description: "Try a sample booking page by Handled: pick a car, see the price and book a time. The shop is made up and prices are examples.",
    shareTitle: "Pick a car. See the price. Book it.",
    shareDescription: "A sample booking page for auto shops, made by Handled.",
    shareImage: "https://handledbooking.com/demo/photos/og.jpg",
  },
  heroCta: "See my price",
  stats: [["2 min", "to a price and a time"], ["24/7", "booking, even after closing"], ["8", "services to pick from"], ["1", "visit for all of it"]],
  stickyCta: ["Detail, wrap, film or tint", "Price and book in 2 minutes"],
  galleryTitle: ["Your work", "goes here"],
  combos: [
    { name: "Fresh again", note: "Full detail, inside and out", items: [{ service: "detail", answers: { pkg: "full", dirt: "light" } }] },
    { name: "New car day", note: "Film on the bumper and a 1-year coating", items: [{ service: "ppf", answers: { cover: "bumper" } }, { service: "coating", answers: { term: "y1" } }] },
    { name: "Whole new look", note: "Full color change and carbon tint", items: [{ service: "wrap", answers: { coverage: "full", finish: "satin" } }, { service: "carbon", answers: { shade: "s20", extras: [] } }] },
  ],
  suggest: [
    { service: "detail", question: "extras", option: "headlights", name: "Clear up the headlights", note: "Takes the yellow haze off while it's here." },
    { service: "detail", question: "extras", option: "clay", name: "Add clay and wax", note: "Smooth paint and a few months of protection." },
    { service: "carbon", upgradeTo: "ceramic", name: "Switch to ceramic film", note: "Same windows, and it blocks more heat." },
    { service: "ceramic", question: "extras", option: "strip", name: "Add a sun strip", note: "Cuts the glare across the top of your windshield." },
    { service: "carbon", question: "extras", option: "strip", name: "Add a sun strip", note: "Cuts the glare across the top of your windshield." },
  ],
  // The photo has clear windows. Dark film is laid over the real glass, so a shade only darkens what is really there.
  shadePreview: {
    photo: "photos/mustang.jpg", size: [1600, 1067], view: "440 400 960 558", alt: "Mustang parked on a city street with the chosen shade on its side windows", film: true,
    sub: "Tap a shade and watch the windows change.",
    glass: "M679 669L1000 659L1060 654L1120 649L1150 645Q1166 642 1176 634L1187 619Q1186 616 1180 614L1165 609L1130 598L1090 588L1050 579L1010 572L980 567L940 564L900 562L850 562L810 566L770 573L730 585L700 597L675 610L661 620Q670 624 674 640Z",
  },
  // Wrap colors: a real photo of a real car in each color. Nothing is painted over.
  wrapPreview: {
    service: "wrap", answers: { coverage: "full", finish: "gloss" },
    sub: "Real cars in each color. Then tap Window tint and try a shade.",
    photos: {
      blue: { src: "photos/color-blue.jpg", alt: "Blue Audi RS 7 parked on a road" },
      purple: { src: "photos/color-purple.jpg", alt: "Purple Lamborghini against a white wall" },
      green: { src: "photos/color-green.jpg", alt: "Dark green Porsche 911 on gravel" },
      lime: { src: "photos/color-lime.jpg", alt: "Lime green BMW M4 outside a cafe" },
      orange: { src: "photos/color-orange.jpg", alt: "Orange BMW sedan in front of a stone wall" },
      teal: { src: "photos/color-teal.jpg", alt: "Teal BMW coupe driving by the water" },
      black: { src: "photos/color-black.jpg", alt: "Dark satin Mercedes parked on a street" },
    },
  },
  films: {
    title: ["Clean it.", "Protect it."], sub: "Three ways to start, on a budget or all in.",
    cards: [
      { service: "detail", name: "Detailing", note: "From a hand wash to a full detail.", points: ["Hand wash, never a machine", "Interior shampoo", "Headlights and engine bay", "Done the same day"], button: "Price a detail" },
      { service: "coating", top: true, flag: "Easiest to keep clean", name: "Ceramic coating", note: "1, 3 or 5 years.", points: ["Water beads right off", "Bugs and dirt wash off easy", "Deep gloss", "Warranty for the full term (example)"], button: "Price a coating" },
      { service: "ppf", name: "Paint film", note: "Bumper, full front or the whole car.", points: ["Takes the rock chips", "Clear, so the color shows", "Light scratches heal with heat", "10-year warranty (example)"], button: "Price paint film" },
    ],
  },
  faq: [
    ["Is this the final price?", "It's the price for what you picked on a normal car of that size. The shop looks at the car and confirms it before any work starts."],
    ["How long does it take?", "A wash or tint is usually a couple of hours. Film, wraps and coatings can take one to several days. You'll know before you drop off."],
    ["Do I pay a deposit?", "Only on bigger jobs, like wraps, film and coatings. It comes off your total."],
    ["Which shade is legal?", "Every state is different. The shop will tell you what's allowed on your front windows before you choose."],
    ["Can I do more than one thing?", "Yes. Stack a detail, a wrap, film and tint in one visit and see one total."],
  ],
  showOwnerText: true,
  searchEngines: false,
  photoReviewAbout: "an auto styling shop (window tint, paint protection film, vinyl wraps, ceramic coating, paint correction and detailing)",

  // ---------- Pricing (all examples) ----------
  rangeTop: 1.2,
  bodies: [["Car", "Car / coupe"], ["SUV", "SUV"], ["Truck", "Truck"], ["Van", "Van"]],
  sizeMultipliers: { Car: 1, SUV: 1.2, Truck: 1.2, Van: 1.25 },
  deposit: { percent: 25, minimum: 75 },

  services: [
    { id: "detail", name: "Detailing", short: "Detail", icon: "wash", image: "photos/interior.jpg", mode: "from", price: 0, sizeScaled: true, comeBackMonths: 4,
      blurb: "Hand wash up to a full detail.",
      questions: [ { id: "pkg", label: "Package", options: [ { id: "wash", label: "Hand wash", add: 45, short: "Hand wash" }, { id: "interior", label: "Interior detail", add: 149, short: "Interior detail" }, { id: "full", label: "Full detail", add: 249, short: "Full detail" } ] },
        { id: "dirt", label: "How dirty", ask: "How dirty is it?", options: [ { id: "light", label: "Light", note: "Dust and crumbs" }, { id: "medium", label: "Medium", note: "Mud, stains, pet hair", add: 40 }, { id: "heavy", label: "Heavy", note: "Hasn't been cleaned in years", add: 95 } ] },
        { id: "extras", label: "Extras", ask: "Want to add anything?", multi: true, options: [ { id: "clay", label: "Clay and wax", add: 60 }, { id: "headlights", label: "Clear up the headlights", add: 80 }, { id: "engine", label: "Clean the engine bay", add: 50 } ] },
      ] },

    { id: "wrap", name: "Vinyl wrap", short: "Wrap", icon: "wrap", image: "photos/wrap.jpg", mode: "from", price: 0, sizeScaled: true, deposit: true, photosHelp: true,
      blurb: "A full color change, or just the details.",
      questions: [
        { id: "coverage", label: "What gets wrapped", options: [
          { id: "full", label: "Full wrap", add: 2900, short: "Full wrap" }, { id: "roof", label: "Roof", add: 350, short: "Roof wrap" }, { id: "hood", label: "Hood", add: 300, short: "Hood wrap" }, { id: "chrome", label: "Chrome delete", add: 450, short: "Chrome delete" } ] },
        { id: "color", label: "Color", options: [ { id: "blue", label: "Blue", hex: "#1f56c4" }, { id: "purple", label: "Purple", hex: "#5b25a8" }, { id: "green", label: "Dark green", hex: "#12503f" }, { id: "lime", label: "Lime", hex: "#b9dc1e" }, { id: "orange", label: "Orange", hex: "#d9481f" }, { id: "teal", label: "Teal", hex: "#119aa8" }, { id: "black", label: "Satin black", hex: "#2c2b31" }, { id: "help", label: "Help me pick" } ] },
        { id: "finish", label: "Finish", options: [ { id: "gloss", label: "Gloss" }, { id: "satin", label: "Satin" }, { id: "matte", label: "Matte" }, { id: "shift", label: "Color shift", add: 400 } ] },
      ] },

    { id: "ppf", name: "Paint protection film", short: "Paint film", icon: "film", image: "photos/film.jpg", mode: "from", price: 0, sizeScaled: true, deposit: true,
      blurb: "Clear film that takes the rock chips.",
      questions: [
        { id: "cover", label: "Coverage", ask: "How much do you want covered?", options: [
          { id: "bumper", label: "Front bumper", add: 650, short: "PPF front bumper" }, { id: "front", label: "Full front", add: 1800, short: "PPF full front" }, { id: "full", label: "Whole car", add: 5500, short: "PPF whole car" } ] },
      ] },

    { id: "coating", name: "Ceramic coating", short: "Ceramic coating", icon: "shield", image: "photos/coating.jpg", mode: "from", price: 0, sizeScaled: true, deposit: true,
      blurb: "Water beads off and it washes easy.",
      questions: [ { id: "term", label: "Protection", options: [ { id: "y1", label: "1 year", add: 499 }, { id: "y3", label: "3 years", add: 899 }, { id: "y5", label: "5 years", add: 1299 } ] } ] },

    { id: "polish", name: "Paint correction", short: "Paint correction", icon: "bolt", image: "photos/polish.jpg", mode: "from", price: 0, sizeScaled: true, photosHelp: true,
      blurb: "Takes out swirls and light scratches.",
      questions: [ { id: "stage", label: "How deep", ask: "How bad is the paint?", options: [ { id: "one", label: "Light swirls", add: 350, short: "1-step correction" }, { id: "two", label: "Deeper scratches", add: 650, short: "2-step correction" } ] } ] },

    { id: "ceramic", name: "Ceramic full tint", short: "Ceramic full tint", icon: "shield", image: "photos/sedan.jpg", mode: "from", price: 399, sizeScaled: true,
      blurb: "Blocks the most heat. All side windows and the back.",
      questions: [
        { id: "shade", label: "Shade", options: [
          { id: "s70", label: "70%", note: "Lightest" }, { id: "s50", label: "50%" }, { id: "s35", label: "35%" }, { id: "s20", label: "20%", popular: true }, { id: "s5", label: "5%", note: "Darkest" } ] },
        { id: "extras", label: "Extras", ask: "Want to add anything?", multi: true, options: [
          { id: "windshield", label: "Full front windshield", add: 180 }, { id: "strip", label: "Windshield sun strip", add: 45 }, { id: "removal", label: "Remove old tint", add: 120 } ] },
      ] },

    { id: "carbon", name: "Carbon full tint", short: "Carbon full tint", icon: "tint", image: "photos/wagon.jpg", mode: "from", price: 249, sizeScaled: true,
      blurb: "Deep black and color stable. All side windows and the back.",
      questions: [
        { id: "shade", label: "Shade", options: [
          { id: "s50", label: "50%", note: "Lightest" }, { id: "s35", label: "35%" }, { id: "s20", label: "20%", popular: true }, { id: "s5", label: "5%", note: "Darkest" } ] },
        { id: "extras", label: "Extras", ask: "Want to add anything?", multi: true, options: [
          { id: "windshield", label: "Full front windshield", add: 120 }, { id: "strip", label: "Windshield sun strip", add: 30 }, { id: "removal", label: "Remove old tint", add: 120 } ] },
      ] },

    { id: "wheels", name: "Wheels off detail", short: "Wheel detail", icon: "wheel", image: "photos/wheel.jpg", mode: "from", price: 0, flat: true,
      blurb: "Barrels, faces and calipers, cleaned and coated.",
      questions: [ { id: "job", label: "What you want", options: [ { id: "clean", label: "Deep clean", add: 120, short: "Wheel deep clean" }, { id: "coat", label: "Clean and coat", add: 280, short: "Wheel coating" } ] } ] },
  ],

  // Shows where a shop's own photos go. Captions must say these are samples.
  photos: [
    { file: "porsche.jpg", caption: "Sample photo · tint" }, { file: "film.jpg", caption: "Sample photo · film" }, { file: "wrap.jpg", caption: "Sample photo · wrap" },
    { file: "polish.jpg", caption: "Sample photo · correction" }, { file: "wash.jpg", caption: "Sample photo · detail" }, { file: "wheel.jpg", caption: "Sample photo · wheels" },
    { file: "garage.jpg", caption: "Sample photo · after dark" }, { file: "coating.jpg", caption: "Sample photo · coating" },
  ],

  // Demo mode: nothing is sent anywhere. Keep it true: this is a sample.
  demo: true,
  supabase: { url: "", publishableKey: "" },
};
