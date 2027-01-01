/* =====================================================================================
   BUSINESS SETTINGS: "Handled Mobile Detailing", a sample on the Handled website (/demo/mobile/).
   Same layout as our best page: dark photo up top, straight into the services, then the builds and the shops.
   We send this page to shop owners as an example of what theirs could look like.
   MADE UP: the shop, its prices, hours and locations. Never add reviews, ratings or customer counts, never use a real
   shop's prices, photos or words, and never tell anyone it's a customer. demo: true, so nothing is sent anywhere.
   Calls and texts from the page reach Handled's own number, so interested owners reach us.
   Photos: Unsplash (free license), graded to match. IDs: full 1769641156615, interior 1771491237218, wash 1683647115932, polish 1780558852670, headlight 1708226633190, engine 1782404182316, seats 1614530499660, plan 1760713170685, ceramic 1658244500543.
   ===================================================================================== */
globalThis.BUSINESS = {
  // ---------- Who they are ----------
  name: "Handled Mobile Detailing",
  shortName: "Handled Mobile",
  legalName: "Handled Mobile Detailing is a sample made by Handled. Prices, hours and locations are examples. Photos from Unsplash.",
  tagline: "Mobile detailing at your home or work",
  timezone: "America/New_York",

  // ---------- Contact (Handled's own, so owners who tap "call" reach us) ----------
  phone: "+17703154960",
  phoneDisplay: "(770) 315-4960",
  email: "handledbooking@gmail.com",
  website: "../../",
  socials: {
    instagram: "https://www.instagram.com/handledbooking/",
    tiktok: "https://www.tiktok.com/@handledbooking",
    facebook: "https://www.facebook.com/profile.php?id=61598054457519",
  },
  reviewUrl: "",

  // ---------- Locations (made up: no real addresses) ----------
  locations: [
    { id: "mobile", name: "Your driveway or work", mobile: true, address: "Your service area goes here", phone: "+17703154960", phoneDisplay: "(770) 315-4960",
      map: "", photo: "photos/shop.jpg",
      hours: { 0: null, 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], 6: [9, 16] } },
  ],
  bookingDays: 7,
  lastDropOffBeforeClose: 2,

  // ---------- Look (Handled's own colors) ----------
  logo: "photos/logo.png",
  favicon: "photos/favicon.svg",
  heroPhoto: "photos/hero.jpg",
  shopPhoto: "photos/shop.jpg",
  colors: { bg: "#0A0B0F", card: "#13151C", card2: "#1A1D26", line: "#272B37", pink: "#4D8BFF", red: "#FF2E3E", text: "#FFFFFF", muted: "#B2B7C3" },
  fonts: { heading: "Barlow Condensed", body: "DM Sans" },

  // ---------- Words on the page ----------
  headline: ["Skip the shop.", "Get your price now."],
  intro: "Full details, interiors, ceramic coating and more, in your driveway or at work. Pick what you need, see your price in 2 minutes and book a time.",
  slogan: "Price it. Book it. We pull up.",
  area: "",
  hoursPill: "Mon–Fri 9–6 · Sat 9–4",
  steps: [
    ["Pick the job", "A wash, a full detail, a coating. Stack as many as you want in one visit."],
    ["See your price", "It changes with your car, how dirty it is and what you add, before you talk to anybody."],
    ["We pull up", "Pick a time and type in your address. We get a text with the car, the job and where to go."],
  ],
  // The strip across the top of the live page. It has to say this is a sample.
  demoNote: { text: "Sample shop by Handled. Nothing here is really booked.", link: "../../", linkText: "Get one for your shop" },
  seo: {
    title: "Handled Mobile Detailing · sample booking page by Handled",
    description: "Try a sample booking page for mobile detailers: pick the job, see the price and book a visit. The business is made up and prices are examples.",
    shareTitle: "Skip the shop. Get your price now.",
    shareDescription: "A sample booking page for mobile detailers, made by Handled.",
    shareImage: "https://handledbooking.com/demo/mobile/photos/og.jpg",
  },
  showOwnerText: true,
  searchEngines: false,
  photoReviewAbout: "a mobile car detailing business (washes, interior and full details, ceramic coating, paint correction and headlight restoration)",

  // ---------- Pricing (all examples) ----------
  rangeTop: 1.2,
  bodies: [["Car", "Car / coupe"], ["SUV", "SUV"], ["Truck", "Truck"], ["Van", "Van"]],
  sizeMultipliers: { Car: 1, SUV: 1.2, Truck: 1.2, Van: 1.25 },
  deposit: { percent: 25, minimum: 75 },

  services: [
    {"id": "full", "name": "Full detail", "short": "Full detail", "icon": "wash", "image": "photos/s-full.jpg", "mode": "from", "price": 249, "sizeScaled": true, "photosHelp": true, "comeBackMonths": 4, "blurb": "Inside and out.", "questions": [{"id": "dirt", "label": "How dirty", "ask": "How dirty is it?", "options": [{"id": "light", "label": "Light", "note": "Dust and crumbs"}, {"id": "medium", "label": "Medium", "add": 40, "note": "Mud, stains, pet hair"}, {"id": "heavy", "label": "Heavy", "add": 95, "note": "Hasn't been cleaned in years"}]}, {"id": "extras", "label": "Extras", "ask": "Want to add anything?", "multi": true, "options": [{"id": "clay", "label": "Clay and wax", "add": 60}, {"id": "headlights", "label": "Clear up the headlights", "add": 80}, {"id": "engine", "label": "Clean the engine bay", "add": 50}]}]},
    {"id": "interior", "name": "Interior detail", "short": "Interior detail", "icon": "wash", "image": "photos/s-interior.jpg", "mode": "from", "price": 149, "sizeScaled": true, "photosHelp": true, "comeBackMonths": 4, "blurb": "Seats, carpet, dash and glass.", "questions": [{"id": "dirt", "label": "How dirty", "ask": "How dirty is it?", "options": [{"id": "light", "label": "Light", "note": "Dust and crumbs"}, {"id": "medium", "label": "Medium", "add": 40, "note": "Mud, stains, pet hair"}, {"id": "heavy", "label": "Heavy", "add": 95, "note": "Hasn't been cleaned in years"}]}, {"id": "extras", "label": "Extras", "ask": "Want to add anything?", "multi": true, "options": [{"id": "shampoo", "label": "Seat shampoo", "add": 60}, {"id": "leather", "label": "Leather conditioning", "add": 40}, {"id": "odor", "label": "Odor treatment", "add": 50}]}]},
    {"id": "wash", "name": "Hand wash", "short": "Hand wash", "icon": "wash", "image": "photos/s-wash.jpg", "mode": "from", "price": 0, "sizeScaled": true, "comeBackMonths": 1, "blurb": "Foam, hand wash and dry.", "questions": [{"id": "pkg", "label": "Package", "options": [{"id": "basic", "label": "Hand wash", "add": 55, "short": "Hand wash"}, {"id": "wax", "label": "Wash and wax", "add": 99, "short": "Wash and wax"}]}]},
    {"id": "ceramic", "name": "Ceramic coating", "short": "Ceramic coating", "icon": "shield", "image": "photos/s-ceramic.jpg", "mode": "from", "price": 0, "sizeScaled": true, "deposit": true, "blurb": "Deep gloss, easy washes.", "questions": [{"id": "term", "label": "Protection", "options": [{"id": "y1", "label": "1 year", "add": 499}, {"id": "y3", "label": "3 years", "add": 899}, {"id": "y5", "label": "5 years", "add": 1299}]}]},
    {"id": "polish", "name": "Paint correction", "short": "Paint correction", "icon": "bolt", "image": "photos/s-polish.jpg", "mode": "from", "price": 0, "sizeScaled": true, "photosHelp": true, "blurb": "Takes out swirls and light scratches.", "questions": [{"id": "stage", "label": "How deep", "ask": "How bad is the paint?", "options": [{"id": "one", "label": "Light swirls", "add": 350, "short": "1-step correction"}, {"id": "two", "label": "Deeper scratches", "add": 650, "short": "2-step correction"}]}]},
    {"id": "headlights", "name": "Headlight restoration", "short": "Headlights", "icon": "bulb", "image": "photos/s-head.jpg", "mode": "from", "price": 0, "flat": true, "blurb": "Clears up yellow, cloudy lights.", "questions": [{"id": "how", "label": "How many", "options": [{"id": "both", "label": "Both headlights", "add": 90, "short": "Both headlights"}, {"id": "one", "label": "Just one", "add": 55, "short": "One headlight"}]}]},
    {"id": "engine", "name": "Engine bay", "short": "Engine bay", "icon": "wrench", "image": "photos/s-engine.jpg", "mode": "from", "price": 75, "flat": true, "blurb": "Cleaned and dressed.", "questions": []},
    {"id": "pet", "name": "Pet hair & stains", "short": "Pet hair & stains", "icon": "info", "image": "photos/s-seats.jpg", "mode": "from", "price": 0, "flat": true, "photosHelp": true, "blurb": "The stuff a vacuum leaves behind.", "questions": [{"id": "what", "label": "What is it", "options": [{"id": "hair", "label": "Pet hair", "add": 60, "short": "Pet hair"}, {"id": "stains", "label": "Stains", "add": 80, "short": "Stain removal"}, {"id": "both", "label": "Both", "add": 120, "short": "Pet hair and stains"}]}]},
    {"id": "plan", "name": "Maintenance plan", "short": "Maintenance plan", "icon": "clock", "image": "photos/s-plan.jpg", "mode": "from", "price": 0, "sizeScaled": true, "tileText": "From $69 a visit", "blurb": "We come back so it stays clean.", "questions": [{"id": "often", "label": "How often", "options": [{"id": "two", "label": "Every 2 weeks", "add": 69, "short": "Every 2 weeks", "note": "Price per visit"}, {"id": "four", "label": "Every 4 weeks", "add": 89, "short": "Every 4 weeks", "note": "Price per visit"}]}]},
  ],

  // Empty spots that show a shop where its own videos and photos go.
  galleryTitle: ["Your", "work"],
  photos: [
    { placeholder: "video", caption: "Full details" },
    { placeholder: "video", caption: "Interiors" },
    { placeholder: "video", caption: "Foam wash" },
    { placeholder: "video", caption: "Ceramic" },
    { placeholder: "photo", caption: "Before and after" },
    { placeholder: "photo", caption: "Paint correction" },
    { placeholder: "photo", caption: "Headlights" },
    { placeholder: "photo", caption: "Your van" },
  ],

  // Demo mode: nothing is sent anywhere. Keep it true: this is a sample.
  demo: true,
  supabase: { url: "", publishableKey: "" },
};
