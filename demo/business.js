/* =====================================================================================
   BUSINESS SETTINGS: "Handled Auto Shop", the sample shop on the Handled website (/demo/).
   Same layout as our best page: dark photo up top, straight into the services, then the builds and the shops.
   We send this page to shop owners as an example of what theirs could look like.
   MADE UP: the shop, its prices, hours and locations. Never add reviews, ratings or customer counts, never use a real
   shop's prices, photos or words, and never tell anyone it's a customer. demo: true, so nothing is sent anywhere.
   Calls and texts from the page reach Handled's own number, so interested owners reach us.
   Photos: Unsplash (free license), graded to match. IDs: headlight 1577903514522, tint 1699897483215, wheels 1637087867437,
   tires 1645445522156, brakes 1613214150384, leds 1556448851, lift 1659653198544, detail 1605164598708,
   ceramic 1658244500543, calipers 1692303574072, body 1652987086612, shops 1676018366904 and 1767681092416.
   ===================================================================================== */
globalThis.BUSINESS = {
  // ---------- Who they are ----------
  name: "Handled Auto Shop",
  shortName: "Handled",
  legalName: "Handled Auto Shop is a sample made by Handled. Prices, hours and locations are examples. Photos from Unsplash.",
  tagline: "Tint, wraps, wheels, lights and more",
  timezone: "America/New_York",

  // ---------- Contact (Handled's own, so owners who tap "call" reach us) ----------
  phone: "+17703154960",
  phoneDisplay: "(770) 315-4960",
  email: "handledbooking@gmail.com",
  website: "../",
  socials: {
    instagram: "https://www.instagram.com/handledbooking/",
    tiktok: "https://www.tiktok.com/@handledbooking",
    facebook: "https://www.facebook.com/profile.php?id=61598054457519",
  },
  reviewUrl: "",

  // ---------- Locations (made up: no real addresses) ----------
  locations: [
    { id: "main", name: "Your shop", address: "Your address goes here", phone: "+17703154960", phoneDisplay: "(770) 315-4960",
      map: "https://maps.google.com/", photo: "photos/shop2.jpg",
      hours: { 0: null, 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], 6: [9, 16] } },
    { id: "second", name: "Your second shop", address: "Your second address goes here", phone: "+17703154960", phoneDisplay: "(770) 315-4960",
      map: "https://maps.google.com/", photo: "photos/shop1.jpg",
      hours: { 0: null, 1: [9, 18], 2: [9, 18], 3: [9, 18], 4: [9, 18], 5: [9, 18], 6: [9, 16] } },
  ],
  bookingDays: 7,
  lastDropOffBeforeClose: 2,

  // ---------- Look (Handled's own colors) ----------
  logo: "photos/logo.png",
  favicon: "photos/favicon.svg",
  heroPhoto: "photos/headlight.jpg",
  shopPhoto: "photos/shop2.jpg",
  colors: { bg: "#0A0B0F", card: "#13151C", card2: "#1A1D26", line: "#272B37", pink: "#4D8BFF", red: "#FF2E3E", text: "#FFFFFF", muted: "#B2B7C3" },
  fonts: { heading: "Barlow Condensed", body: "DM Sans" },

  // ---------- Words on the page ----------
  headline: ["Build your ride.", "Get your price now."],
  intro: "Tint, rims, wraps, LEDs, brakes and more. Stack everything you want into one build, see your price in 2 minutes, then pull up.",
  slogan: "Price it. Book it. Pull up.",
  area: "",
  hoursPill: "Mon–Fri 9–6 · Sat 9–4",
  steps: [
    ["Build it", "Pick everything you want done: tint, rims, wrap, lights, brakes. Stack it all in one build."],
    ["See your price", "Instant prices on menu services. Big jobs get a starting price, repairs get a free inspection."],
    ["Pull up", "Pick a drop-off time that's open. The shop gets a text with the car, the job and the time."],
  ],
  // The strip across the top of the live page. It has to say this is a sample.
  demoNote: { text: "Sample shop by Handled. Nothing here is really booked.", link: "../", linkText: "Get one for your shop" },
  seo: {
    title: "Handled Auto Shop · sample booking page by Handled",
    description: "Try a sample booking page by Handled: build your ride, see the price and book a time. The shop is made up and prices are examples.",
    shareTitle: "Build your ride. Get your price now.",
    shareDescription: "A sample booking page for auto shops, made by Handled.",
    shareImage: "https://handledbooking.com/demo/photos/og.jpg",
  },
  showOwnerText: true,
  searchEngines: false,
  photoReviewAbout: "an auto customization and repair shop (tint, wheels and tires, brakes, wraps, LEDs, lift kits, detailing, coatings and body work)",

  // ---------- Pricing (all examples) ----------
  rangeTop: 1.2,
  bodies: [["Car", "Car / coupe"], ["SUV", "SUV"], ["Truck", "Truck"], ["Van", "Van"]],
  sizeMultipliers: { Car: 1, SUV: 1.2, Truck: 1.2, Van: 1.25 },
  deposit: { percent: 25, minimum: 75 },

  services: [
    { id: "tint", name: "Window tint", short: "Tint", icon: "tint", image: "photos/s-tint.jpg", mode: "instant", price: 0, sizeScaled: true,
      blurb: "Every window, any shade.",
      questions: [
        { id: "film", label: "Film", options: [ { id: "carbon", label: "Carbon", add: 199, short: "Carbon tint" }, { id: "ceramic", label: "Ceramic", note: "Blocks more heat", add: 349, short: "Ceramic tint" } ] },
        { id: "shade", label: "Shade", options: [ { id: "s50", label: "50%", note: "Lightest" }, { id: "s35", label: "35%" }, { id: "s20", label: "20%" }, { id: "s5", label: "5% limo", note: "Darkest" } ] },
        { id: "extras", label: "Extras", ask: "Want to add anything?", multi: true, options: [ { id: "windshield", label: "Full windshield", add: 150 }, { id: "strip", label: "Windshield strip", add: 35 }, { id: "removal", label: "Old tint removal", add: 100 } ] },
      ] },

    { id: "wrap", name: "Vinyl wrap", short: "Wrap", icon: "wrap", image: "photos/s-wrap.jpg", mode: "instant", price: 0, sizeScaled: true, deposit: true,
      blurb: "Full color change or just the details.", tileText: "Full wraps $2,900",
      questions: [
        { id: "coverage", label: "What gets wrapped", multi: true, required: true, options: [
          { id: "full", label: "Full wrap", add: 2900, short: "Full wrap" }, { id: "roof", label: "Roof", add: 350, short: "Roof wrap" }, { id: "hood", label: "Hood", add: 300, short: "Hood wrap" }, { id: "chrome", label: "Chrome delete", add: 450, short: "Chrome delete" }, { id: "mirrors", label: "Mirrors", add: 90, short: "Mirror wrap" } ] },
        { id: "finish", label: "Finish", options: [ { id: "gloss", label: "Gloss" }, { id: "satin", label: "Satin" }, { id: "matte", label: "Matte" }, { id: "shift", label: "Color shift", add: 400 } ] },
      ] },

    { id: "wheels", name: "Wheels & rims", short: "Rims", icon: "wheel", image: "photos/s-wheels.jpg", mode: "from", price: 0, photosHelp: true, deposit: true,
      blurb: "Set of 4, mounted and balanced.", tileText: "Rims from $900",
      questions: [
        { id: "size", label: "Rim size", options: [ { id: "s18", label: "17–18\"", add: 900, short: "18\" rims" }, { id: "s20", label: "19–20\"", add: 1250, short: "20\" rims" }, { id: "s22", label: "22\" and up", add: 1700, short: "22\"+ rims" }, { id: "mine", label: "Mount & balance my wheels", add: 100, short: "Mount & balance" } ] },
        { id: "tires", label: "Tires", ask: "Need tires too?", options: [ { id: "no", label: "Rims only" }, { id: "yes", label: "With new tires", add: 600 } ] },
      ] },

    { id: "tires", name: "Tires", short: "Tires", icon: "tire", image: "photos/s-tires.jpg", mode: "from", price: 0, photosHelp: true,
      blurb: "New tires, mounted and balanced.",
      questions: [
        { id: "size", label: "Wheel size", options: [ { id: "t18", label: "Up to 18\"", add: 480 }, { id: "t20", label: "19–20\"", add: 680 }, { id: "t22", label: "22\" and up", add: 900 } ] },
        { id: "qty", label: "How many", options: [ { id: "four", label: "Set of 4", short: "4 tires" }, { id: "two", label: "2 tires", mult: 0.5, short: "2 tires" }, { id: "one", label: "1 tire", mult: 0.25, short: "1 tire" } ] },
      ] },

    { id: "brakes", name: "Brakes", short: "Brakes", icon: "brake", image: "photos/s-brakes.jpg", mode: "inspect", price: 0, photosHelp: true,
      blurb: "Free brake check, honest quote.",
      questions: [
        { id: "axle", label: "Which brakes", options: [ { id: "front", label: "Front" }, { id: "rear", label: "Rear" }, { id: "both", label: "Front & rear" }, { id: "unsure", label: "Not sure" } ] },
        { id: "issue", label: "What's going on", multi: true, options: [ { id: "squeal", label: "Squealing" }, { id: "grind", label: "Grinding" }, { id: "shake", label: "Shaking / vibration" }, { id: "light", label: "Warning light" }, { id: "upgrade", label: "Want an upgrade" } ] },
      ] },

    { id: "leds", name: "LED lighting", short: "LEDs", icon: "bulb", image: "photos/s-leds.jpg", mode: "instant", price: 0,
      blurb: "Headlights, ambient, underglow.",
      questions: [
        { id: "kit", label: "What lights", options: [ { id: "bulbs", label: "LED headlight / fog bulbs", add: 140, short: "LED headlights" }, { id: "ambient", label: "Interior ambient lighting", add: 240, short: "Ambient lighting" }, { id: "underglow", label: "Underglow", add: 350, short: "Underglow" }, { id: "starlight", label: "Starlight headliner", add: 900, mode: "from", short: "Starlight headliner" } ] },
      ] },

    { id: "lift", name: "Lift & leveling kits", short: "Lift kit", icon: "lift", image: "photos/s-lift.jpg", mode: "inspect", price: 0, photosHelp: true, needsModel: true,
      blurb: "Priced for your truck.",
      questions: [
        { id: "type", label: "What you want", options: [ { id: "level", label: "Leveling kit", short: "Leveling kit" }, { id: "mid", label: "2–4\" lift", short: "2–4\" lift" }, { id: "big", label: "6\" and up", short: "6\"+ lift" } ] },
      ] },

    { id: "detail", name: "Detailing", short: "Detail", icon: "wash", image: "photos/s-detail.jpg", mode: "from", price: 0, sizeScaled: true, photosHelp: true, comeBackMonths: 4,
      blurb: "Hand wash to full detail.",
      questions: [
        { id: "pkg", label: "Package", options: [ { id: "wash", label: "Hand wash", add: 45, short: "Hand wash" }, { id: "interior", label: "Interior detail", add: 149, short: "Interior detail" }, { id: "full", label: "Full detail", add: 249, short: "Full detail" } ] },
        { id: "dirt", label: "How dirty", ask: "How dirty is it?", options: [ { id: "light", label: "Light", note: "Dust and crumbs" }, { id: "medium", label: "Medium", note: "Mud, stains, pet hair", add: 40 }, { id: "heavy", label: "Heavy", note: "Hasn't been cleaned in years", add: 95 } ] },
        { id: "extras", label: "Extras", ask: "Want to add anything?", multi: true, options: [ { id: "clay", label: "Clay and wax", add: 60 }, { id: "headlights", label: "Clear up the headlights", add: 80 }, { id: "engine", label: "Clean the engine bay", add: 50 } ] },
      ] },

    { id: "ceramic", name: "Ceramic coating", short: "Ceramic coating", icon: "shield", image: "photos/s-ceramic.jpg", mode: "instant", price: 0, sizeScaled: true, deposit: true,
      blurb: "Deep gloss, easy washes.",
      questions: [ { id: "term", label: "Protection", options: [ { id: "y1", label: "1 year", add: 499 }, { id: "y3", label: "3 years", add: 899 }, { id: "y5", label: "5 years", add: 1299 } ] } ] },

    { id: "ppf", name: "Paint protection film", short: "PPF", icon: "film", image: "photos/s-ppf.jpg", mode: "instant", price: 0, sizeScaled: true, deposit: true,
      blurb: "Clear film against rock chips.",
      questions: [ { id: "cover", label: "Coverage", ask: "How much do you want covered?", options: [ { id: "bumper", label: "Front bumper", add: 650, short: "PPF bumper" }, { id: "front", label: "Full front", add: 1800, short: "PPF full front" }, { id: "car", label: "Full car", add: 5500, mode: "from", short: "PPF full car" } ] } ] },

    { id: "calipers", name: "Caliper painting", short: "Caliper paint", icon: "caliper", image: "photos/s-calipers.jpg", mode: "instant", price: 249, flat: true,
      blurb: "All 4 calipers, your color.", tileText: "$249, any color",
      questions: [ { id: "color", label: "Color", options: [ { id: "red", label: "Red" }, { id: "yellow", label: "Yellow" }, { id: "blue", label: "Blue" }, { id: "black", label: "Black" }, { id: "other", label: "Other" } ] } ] },

    { id: "collision", name: "Collision & body", short: "Body work", icon: "wrench", image: "photos/s-body.jpg", mode: "inspect", price: 0, photosHelp: true,
      blurb: "Dents, scrapes, bumpers.",
      questions: [ { id: "damage", label: "What's damaged", multi: true, options: [ { id: "bumper", label: "Bumper" }, { id: "door", label: "Door / panel" }, { id: "scratch", label: "Scratches" }, { id: "dent", label: "Dents" }, { id: "other", label: "Something else" } ] } ] },
  ],

  // Empty spots that show a shop where its own videos and photos go.
  galleryTitle: ["Your", "builds"],
  photos: [
    { placeholder: "video", caption: "Tint" }, { placeholder: "video", caption: "Wraps" }, { placeholder: "video", caption: "Wheels" }, { placeholder: "video", caption: "Detailing" },
    { placeholder: "photo", caption: "Before and after" }, { placeholder: "photo", caption: "Interiors" }, { placeholder: "photo", caption: "Trucks" }, { placeholder: "photo", caption: "Your shop" },
  ],

  // Demo mode: nothing is sent anywhere. Keep it true: this is a sample.
  demo: true,
  supabase: { url: "", publishableKey: "" },
};
