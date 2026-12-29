globalThis.BUSINESS = {
  "name": "Golden Tint",
  "shortName": "Golden Tint",
  "legalName": "Golden Tint LLC · sample page by Handled · starting prices from goldentint.com · deposit amount is an example",
  "tagline": "Golden Tint booking preview",
  "timezone": "America/Los_Angeles",
  "phone": "+15597435938",
  "phoneDisplay": "(559) 743-5938",
  "email": "hello@handledbooking.com",
  "website": "https://www.goldentint.com",
  "socials": {},
  "reviewUrl": "",
  "locations": [
    {
      "id": "main",
      "name": "Parlier",
      "address": "400 First St, Unit D, Parlier, CA 93648",
      "phone": "+15597435938",
      "phoneDisplay": "(559) 743-5938",
      "map": "https://maps.google.com/?q=400%20First%20St%20Unit%20D%2C%20Parlier%2C%20CA%2093648",
      "photo": "photos/shop.jpg",
      "hours": { "0": null, "1": [9, 17], "2": [9, 17], "3": [9, 17], "4": [9, 17], "5": [9, 17], "6": [8, 15] }
    }
  ],
  "bookingDays": 7,
  "lastDropOffBeforeClose": 2,
  "logo": "photos/logo.png",
  "favicon": "photos/favicon.png",
  "heroPhoto": "photos/hero.jpg",
  "shopPhoto": "photos/shop.jpg",
  "colors": { "bg": "#000000", "card": "#121110", "card2": "#1D1A14", "line": "#35301F", "pink": "#F5B92E", "red": "#946200", "text": "#FFFFFF", "muted": "#B9B4A8" },
  "fonts": { "heading": "Barlow Condensed", "body": "DM Sans" },
  "headline": ["Pick your tint.", "See your price."],
  "intro": "Choose your film and shade, see the starting price and book your appointment in about two minutes.",
  "slogan": "Trusted by 5,000+ customers.",
  "area": "Central Valley, CA",
  "hoursPill": "Mon to Fri 9 to 5 · Sat 8 to 3",
  "steps": [
    ["Pick your film", "Nano ceramic or nano carbon, and the shade you like."],
    ["See your price", "The starting price shows right away."],
    ["Book it", "Choose an open time. Golden Tint gets the car, the film and the time."]
  ],
  "seo": {
    "title": "Golden Tint · booking preview",
    "description": "Preview booking page.",
    "shareTitle": "Golden Tint booking preview",
    "shareDescription": "Pick your tint, see your price, book a time.",
    "shareImage": "photos/hero.jpg"
  },
  "searchEngines": false,
  "photoReviewAbout": "a window tinting shop",
  "rangeTop": 1.2,
  "bodies": [["Car", "Car / coupe"], ["SUV", "SUV"], ["Truck", "Truck"], ["Van", "Van"]],
  "sizeMultipliers": { "Car": 1, "SUV": 1, "Truck": 1, "Van": 1 },
  "deposit": { "percent": 25, "minimum": 50 },
  "services": [
    {
      "id": "ceramic", "name": "Ceramic full tint", "short": "Ceramic full tint", "icon": "tint", "image": "photos/tesla.jpg",
      "mode": "from", "price": 400, "flat": true, "deposit": true,
      "blurb": "ZTOA nano ceramic, the heat protection film. Doors, rear doors and back window. 10-year limited warranty.",
      "questions": [
        { "id": "shade", "label": "Shade", "options": [
          { "id": "s70", "label": "70%", "note": "Lightest" }, { "id": "s50", "label": "50%" }, { "id": "s35", "label": "35%" }, { "id": "s20", "label": "20%", "popular": true }, { "id": "s5", "label": "5%", "note": "Darkest" } ] },
        { "id": "extras", "label": "Extras", "ask": "Want to add anything?", "multi": true, "options": [
          { "id": "windshield", "label": "Full front windshield, ceramic", "add": 200 },
          { "id": "strip", "label": "Windshield sun strip, ceramic", "add": 100 },
          { "id": "removal", "label": "Remove old tint, full car", "add": 150 } ] }
      ]
    },
    {
      "id": "carbon", "name": "Carbon full tint", "short": "Carbon full tint", "icon": "tint", "image": "photos/bmw.jpg",
      "mode": "from", "price": 300, "flat": true, "deposit": true,
      "blurb": "Sentry nano carbon, color stable and non-reflective. Doors, rear doors and back window. 10-year limited warranty.",
      "questions": [
        { "id": "shade", "label": "Shade", "options": [
          { "id": "s50", "label": "50%", "note": "Lightest" }, { "id": "s43", "label": "43%" }, { "id": "s35", "label": "35%" }, { "id": "s20", "label": "20%", "popular": true }, { "id": "s15", "label": "15%" }, { "id": "s5", "label": "5%" }, { "id": "s3", "label": "3%", "note": "Darkest" } ] },
        { "id": "extras", "label": "Extras", "ask": "Want to add anything?", "multi": true, "options": [
          { "id": "windshield", "label": "Full front windshield, carbon", "add": 120 },
          { "id": "strip", "label": "Windshield sun strip, carbon", "add": 60 },
          { "id": "removal", "label": "Remove old tint, full car", "add": 150 } ] }
      ]
    },
    {
      "id": "front2", "name": "Driver and passenger windows", "short": "Front two windows", "icon": "tint", "image": "photos/kia.jpg",
      "mode": "from", "price": 0, "flat": true,
      "blurb": "Just the two front side windows.",
      "questions": [ { "id": "film", "label": "Film", "options": [ { "id": "carbon", "label": "Nano carbon", "add": 100 }, { "id": "ceramic", "label": "Nano ceramic", "add": 180, "popular": true } ] } ]
    },
    {
      "id": "windshield", "name": "Full front windshield", "short": "Full windshield", "icon": "tint", "image": "photos/denali.jpg",
      "mode": "from", "price": 0, "flat": true,
      "blurb": "The whole front windshield.",
      "questions": [ { "id": "film", "label": "Film", "options": [ { "id": "carbon", "label": "Nano carbon", "add": 120 }, { "id": "ceramic", "label": "Nano ceramic", "add": 200, "popular": true } ] } ]
    },
    {
      "id": "strip", "name": "Windshield sun strip", "short": "Sun strip", "icon": "tint", "image": "photos/gmc.jpg",
      "mode": "from", "price": 0, "flat": true,
      "blurb": "A visor strip across the top of the windshield.",
      "questions": [ { "id": "film", "label": "Film", "options": [ { "id": "carbon", "label": "Nano carbon", "add": 60 }, { "id": "ceramic", "label": "Nano ceramic", "add": 100, "popular": true } ] } ]
    },
    {
      "id": "removal", "name": "Old tint removal", "short": "Tint removal", "icon": "tint", "image": "photos/mustang.jpg",
      "mode": "from", "price": 0, "flat": true, "photosHelp": true,
      "blurb": "Old, damaged or failed tint taken off.",
      "questions": [ { "id": "much", "label": "How much", "ask": "How much needs to come off?", "options": [ { "id": "some", "label": "One or a few windows", "add": 25 }, { "id": "full", "label": "The full car", "add": 150, "popular": true } ] } ]
    }
  ],
  "photos": [
    { "file": "hero.jpg", "caption": "In the shop" },
    { "file": "tesla.jpg", "caption": "Tesla Model Y" },
    { "file": "explorer.jpg", "caption": "Ford Explorer" },
    { "file": "tahoe.jpg", "caption": "Chevy Tahoe" },
    { "file": "bmw.jpg", "caption": "BMW" },
    { "file": "mustang.jpg", "caption": "Ford Mustang" },
    { "file": "teslaw.jpg", "caption": "Tesla Model Y" },
    { "file": "gmc.jpg", "caption": "GMC work truck" }
  ],
  "demo": true,
  "supabase": { "url": "", "publishableKey": "" },
  "inspectText": "Custom quote"
};
if (typeof document !== "undefined") document.head.insertAdjacentHTML("beforeend", "<style>.logo img,header img#logo{height:50px!important;width:auto!important}</style>");
