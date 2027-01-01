/* =====================================================================================
   BUSINESS SETTINGS: "Halfmoon Auto Studio", the made-up sample shop on the Handled website (/demo/).
   We send this page to shop owners as an example of what theirs could look like.
   MADE UP: the shop, its name, prices, hours and warranty. Never add reviews, ratings or customer counts,
   and never tell anyone it's a customer. demo: true, so nothing is sent anywhere. Calls and texts from the
   page reach Handled's own number, so interested owners reach us.
   Photos: Unsplash (free license), by Yuvraj Singh (silver 911), Adrian Regeci (hero), Priscilla Du Preez,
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
  heroPhoto: "photos/hero.jpg",
  shopPhoto: "photos/shop.jpg",
  colors: { bg: "#0B0D11", card: "#14171D", card2: "#1D2129", line: "#2C323C", pink: "#FF7A2F", red: "#FF7A2F", btnText: "#0B0D11", text: "#FFFFFF", muted: "#AEB5C0" },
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
  // Glass outline traced on the photo. The photo itself is the darkest film; "inside" is drawn and fades in for lighter shades.
  shadePreview: {
    photo: "photos/porsche.jpg", size: [1600, 1067], view: "470 215 860 500", alt: "Silver sports car in a clean white shop with the chosen shade on its side windows",
    sub: "Tap a shade and watch the windows change.",
    transform: "",
    glass: "M718 460L717 440L716 421Q709 412 699 413L740 389L776 370L806 359L836 355.5L882 354.5L932 358L991 367.5L965 460ZM1003 370.5L1050 380L1100 394L1150 413L1190 431Q1207 440 1206 446Q1205 452 1180 455.5L1100 459L977 460Z",
    inside: "<defs><linearGradient id='ID' x1='0' y1='0' x2='0' y2='1'><stop offset='0' stop-color='#c9d0d4'/><stop offset='.55' stop-color='#b4bdc2'/><stop offset='1' stop-color='#6d767b'/></linearGradient></defs><rect x='690' y='345' width='530' height='125' fill='url(#ID)'/><path d='M690 345H1220V372Q960 352 690 398Z' fill='#59626a'/><path d='M690 440H1220V470H690Z' fill='#3b4247'/><path d='M848 470L856 408Q859 380 884 379Q910 379 912 405L922 470Z' fill='#262b30'/><path d='M864 402Q868 388 884 388Q901 388 903 402L904 410H863Z' fill='#353b41'/><path d='M925 470L931 416Q934 392 955 391Q976 391 978 414L984 470Z' fill='#2d3338'/><path d='M1010 470L1020 440Q1090 424 1215 446V470Z' fill='#2a2f34'/><path d='M742 470Q734 446 746 426Q756 420 760 428Q750 446 758 470Z' fill='#1f2428'/>",
  },
  // Wrap colors on the same car. "body" is the painted part of the car, traced on the photo.
  wrapPreview: {
    service: "wrap", answers: { coverage: "full", finish: "gloss" }, view: "70 110 1460 849",
    sub: "Tap a color and watch the car change. Then try a tint shade on it.",
    body: "M114 592L125 583L163 560L212 521L240 505L263 490L285 480L320 473L360 469L400 467L470 465L566 465L600 446L640 422L680 398L720 375L755 357L780 349L820 343L860 342L900 343L940 347L1000 356L1040 364L1093 374L1140 392L1200 411L1240 424L1303 446L1385 430L1402 425L1476 424L1467 448L1448 464L1459 461L1458 475L1442 500L1457 514L1390 515L1408 543L1476 543L1497 565L1500 585L1490 625L1485 650L1481 672L1470 677L1440 683L1400 687L1336 689Q1342 640 1325 600Q1308 568 1287 552Q1255 531 1212 531Q1165 533 1130 561Q1100 588 1090 620Q1081 655 1082 693L1000 692L800 691L519 689Q521 660 510 625Q498 585 470 559Q440 535 400 528Q340 522 298 549Q270 575 258 620Q252 660 258 689L118 687L125 675L120 640L114 610Z",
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
        { id: "color", label: "Color", options: [ { id: "blue", label: "Racing blue", hex: "#0a5bd8" }, { id: "purple", label: "Purple", hex: "#6b2fb5" }, { id: "green", label: "British green", hex: "#0f5a38" }, { id: "orange", label: "Orange", hex: "#ff6a13" }, { id: "red", label: "Red", hex: "#c4122f" }, { id: "teal", label: "Teal", hex: "#0fb5ae" }, { id: "black", label: "Black", hex: "#2c2f34", lift: 0 }, { id: "help", label: "Help me pick" } ] },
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
