/* =====================================================================================
   BUSINESS SETTINGS: "Handled Tint", a sample on the Handled website (/demo/tint/).
   Same layout as our best page: dark photo up top, straight into the services, then the builds and the shops.
   We send this page to shop owners as an example of what theirs could look like.
   MADE UP: the shop, its prices, hours and locations. Never add reviews, ratings or customer counts, never use a real
   shop's prices, photos or words, and never tell anyone it's a customer. demo: true, so nothing is sent anywhere.
   Calls and texts from the page reach Handled's own number, so interested owners reach us.
   Photos: Unsplash (free license), graded to match. IDs: hero 1629896428370, full 1699897483215, front 1690022676526, windshield 1787571354001, back 1721492089594, strip 1669571926157, sunroof 1694807226968, removal 1662582038553, tesla 1619845146106, shop 1760713170685.
   ===================================================================================== */
globalThis.BUSINESS = {
  // ---------- Who they are ----------
  name: "Handled Tint",
  shortName: "Handled Tint",
  legalName: "Handled Tint is a sample made by Handled. Prices, hours and locations are examples. Photos from Unsplash.",
  tagline: "Window tint and paint film",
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
    { id: "main", name: "Your shop", address: "Your address goes here", phone: "+17703154960", phoneDisplay: "(770) 315-4960",
      map: "https://maps.google.com/", photo: "photos/shop.jpg",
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
  headline: ["Pick your tint.", "Get your price now."],
  intro: "Full cars, front windows, windshields and Teslas. Pick your film and shade, see your price in 2 minutes, then pull up.",
  slogan: "Price it. Book it. Pull up.",
  area: "",
  hoursPill: "Mon–Fri 9–6 · Sat 9–4",
  steps: [
    ["Pick your tint", "Which windows, which film, how dark. Add a sun strip or take off the old tint."],
    ["See your price", "It changes with your car and your film, before you talk to anybody."],
    ["Pull up", "Pick a drop-off time that's open. The shop gets a text with the car, the job and the time."],
  ],
  // The strip across the top of the live page. It has to say this is a sample.
  demoNote: { text: "Sample shop by Handled. Nothing here is really booked.", link: "../../", linkText: "Get one for your shop" },
  seo: {
    title: "Handled Tint · sample booking page by Handled",
    description: "Try a sample booking page for tint shops: pick the windows, film and shade, see the price and book a time. The shop is made up and prices are examples.",
    shareTitle: "Pick your tint. Get your price now.",
    shareDescription: "A sample booking page for tint shops, made by Handled.",
    shareImage: "https://handledbooking.com/demo/tint/photos/og.jpg",
  },
  showOwnerText: true,
  searchEngines: false,
  photoReviewAbout: "a window tint shop (car window tint, windshields, Teslas, tint removal and paint protection film)",

  // ---------- Pricing (all examples) ----------
  rangeTop: 1.2,
  bodies: [["Car", "Car / coupe"], ["SUV", "SUV"], ["Truck", "Truck"], ["Van", "Van"]],
  sizeMultipliers: { Car: 1, SUV: 1.2, Truck: 1.2, Van: 1.25 },
  deposit: { percent: 25, minimum: 75 },

  services: [
    {"id": "full", "name": "Full car tint", "short": "Full tint", "icon": "tint", "image": "photos/s-tint.jpg", "mode": "instant", "price": 0, "sizeScaled": true, "blurb": "All sides and the back.", "questions": [{"id": "film", "label": "Film", "options": [{"id": "carbon", "label": "Carbon", "add": 199, "short": "Carbon"}, {"id": "ceramic", "label": "Ceramic", "add": 349, "short": "Ceramic", "note": "Blocks more heat"}]}, {"id": "shade", "label": "Shade", "options": [{"id": "s50", "label": "50%", "note": "Lightest"}, {"id": "s35", "label": "35%"}, {"id": "s20", "label": "20%"}, {"id": "s5", "label": "5% limo", "note": "Darkest"}]}, {"id": "extras", "label": "Extras", "ask": "Want to add anything?", "multi": true, "options": [{"id": "windshield", "label": "Full windshield", "add": 150}, {"id": "strip", "label": "Sun strip", "add": 35}, {"id": "removal", "label": "Old tint removal", "add": 100}]}]},
    {"id": "front", "name": "Front two windows", "short": "Front two", "icon": "tint", "image": "photos/s-front.jpg", "mode": "instant", "price": 0, "flat": true, "blurb": "Match the factory tint in back.", "questions": [{"id": "film", "label": "Film", "options": [{"id": "carbon", "label": "Carbon", "add": 89, "short": "Carbon"}, {"id": "ceramic", "label": "Ceramic", "add": 139, "short": "Ceramic", "note": "Blocks more heat"}]}, {"id": "shade", "label": "Shade", "options": [{"id": "s50", "label": "50%", "note": "Lightest"}, {"id": "s35", "label": "35%"}, {"id": "s20", "label": "20%"}, {"id": "s5", "label": "5% limo", "note": "Darkest"}]}]},
    {"id": "windshield", "name": "Full windshield", "short": "Windshield", "icon": "shield", "image": "photos/s-wind.jpg", "mode": "instant", "price": 0, "flat": true, "blurb": "Less heat and glare up front.", "questions": [{"id": "film", "label": "Film", "options": [{"id": "c70", "label": "70% ceramic", "add": 180, "note": "Lightest"}, {"id": "c50", "label": "50% ceramic", "add": 180}]}]},
    {"id": "tesla", "name": "Tesla tint", "short": "Tesla tint", "icon": "bolt", "image": "photos/s-tesla.jpg", "mode": "instant", "price": 0, "flat": true, "blurb": "Sides, back glass and roof.", "questions": [{"id": "model", "label": "Which one", "ask": "Which Tesla?", "options": [{"id": "m3", "label": "Model 3", "add": 399, "short": "Model 3 tint"}, {"id": "my", "label": "Model Y", "add": 429, "short": "Model Y tint"}, {"id": "sx", "label": "Model S or X", "add": 479, "short": "Model S/X tint"}, {"id": "ct", "label": "Cybertruck", "add": 499, "short": "Cybertruck tint"}]}, {"id": "shade", "label": "Shade", "options": [{"id": "s50", "label": "50%", "note": "Lightest"}, {"id": "s35", "label": "35%"}, {"id": "s20", "label": "20%"}, {"id": "s5", "label": "5% limo", "note": "Darkest"}]}]},
    {"id": "back", "name": "Back windows", "short": "Back windows", "icon": "tint", "image": "photos/s-back.jpg", "mode": "instant", "price": 0, "sizeScaled": true, "blurb": "Rear sides and back glass.", "questions": [{"id": "film", "label": "Film", "options": [{"id": "carbon", "label": "Carbon", "add": 139, "short": "Carbon"}, {"id": "ceramic", "label": "Ceramic", "add": 229, "short": "Ceramic", "note": "Blocks more heat"}]}, {"id": "shade", "label": "Shade", "options": [{"id": "s50", "label": "50%", "note": "Lightest"}, {"id": "s35", "label": "35%"}, {"id": "s20", "label": "20%"}, {"id": "s5", "label": "5% limo", "note": "Darkest"}]}]},
    {"id": "strip", "name": "Sun strip", "short": "Sun strip", "icon": "bulb", "image": "photos/s-strip.jpg", "mode": "instant", "price": 45, "flat": true, "blurb": "Cuts glare across the top.", "questions": []},
    {"id": "sunroof", "name": "Sunroof", "short": "Sunroof", "icon": "info", "image": "photos/s-roof.jpg", "mode": "instant", "price": 0, "flat": true, "blurb": "Keeps the heat off your head.", "questions": [{"id": "size", "label": "Size", "options": [{"id": "one", "label": "Regular", "add": 75, "short": "Sunroof tint"}, {"id": "pano", "label": "Panoramic", "add": 150, "short": "Panoramic roof tint"}]}]},
    {"id": "removal", "name": "Old tint removal", "short": "Tint removal", "icon": "wrench", "image": "photos/s-removal.jpg", "mode": "from", "price": 0, "flat": true, "photosHelp": true, "blurb": "Purple, bubbled or peeling.", "questions": [{"id": "what", "label": "What comes off", "options": [{"id": "all", "label": "Whole car", "add": 120, "short": "Whole car"}, {"id": "back", "label": "Back glass", "add": 80, "short": "Back glass"}, {"id": "two", "label": "Two windows", "add": 50, "short": "Two windows"}]}]},
    {"id": "ppf", "name": "Paint protection film", "short": "PPF", "icon": "film", "image": "photos/s-ppf.jpg", "mode": "instant", "price": 0, "sizeScaled": true, "deposit": true, "blurb": "Clear film against rock chips.", "questions": [{"id": "cover", "label": "Coverage", "ask": "How much do you want covered?", "options": [{"id": "bumper", "label": "Front bumper", "add": 650, "short": "PPF bumper"}, {"id": "front", "label": "Full front", "add": 1800, "short": "PPF full front"}, {"id": "car", "label": "Full car", "add": 5500, "short": "PPF full car", "mode": "from"}]}]},
  ],

  // Empty spots that show a shop where its own videos and photos go.
  galleryTitle: ["Your", "work"],
  photos: [
    { placeholder: "video", caption: "Full tint" },
    { placeholder: "video", caption: "Windshields" },
    { placeholder: "video", caption: "Teslas" },
    { placeholder: "video", caption: "Tint removal" },
    { placeholder: "photo", caption: "Before and after" },
    { placeholder: "photo", caption: "Trucks and SUVs" },
    { placeholder: "photo", caption: "Every shade" },
    { placeholder: "photo", caption: "Your shop" },
  ],

  // Demo mode: nothing is sent anywhere. Keep it true: this is a sample.
  demo: true,
  supabase: { url: "", publishableKey: "" },
};
