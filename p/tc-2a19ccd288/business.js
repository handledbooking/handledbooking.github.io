/* =====================================================================================
   BUSINESS SETTINGS: Tinting Chicago (pitch preview, built Dec 20 2026).
   Real: name, 4 locations, phones, hours, services, and EVERY window tint price
   (their own published XPEL price list at tintingchicago.com/car-window-tint-cost-calculator,
   read Dec 20 2026). PPF, wraps and ceramic show "free estimate" because they don't publish those prices.
   They replied that they already have a booking system: this preview shows the step theirs is
   missing (price -> location -> open time -> booked). Keep it private: it uses their name.
   Pictures are placeholders drawn by Handled/scripts/make-demo-art.mjs (not their logo).
   ===================================================================================== */
globalThis.BUSINESS = {
  name: "Tinting Chicago",
  shortName: "Tinting Chicago",
  legalName: "Tinting Chicago · preview by Handled · prices from tintingchicago.com",
  tagline: "XPEL window tint, PPF and wraps · 4 Chicagoland locations",
  timezone: "America/Chicago",

  phone: "+17734550467",
  phoneDisplay: "(773) 455-0467",
  email: "contact@tintingchicago.com",
  website: "https://www.tintingchicago.com/",
  socials: { instagram: "https://www.instagram.com/tintingchicago/" },
  reviewUrl: "",

  locations: [
    { id: "harlem", name: "Harlem Ave, Chicago", address: "3621 N Harlem Ave, Chicago, IL 60634", phone: "+17734550467", phoneDisplay: "(773) 455-0467",
      map: "https://maps.google.com/?q=3621+N+Harlem+Ave,+Chicago,+IL+60634", photo: "photos/shop.svg",
      hours: { 0: null, 1: [8, 18], 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 18], 6: [8, 15] } },
    { id: "grand", name: "Grand Ave, Chicago", address: "2720 W Grand Ave B, Chicago, IL 60612", phone: "+13122120493", phoneDisplay: "(312) 212-0493",
      map: "https://maps.google.com/?q=2720+W+Grand+Ave,+Chicago,+IL+60612", photo: "photos/shop.svg",
      hours: { 0: null, 1: [8, 18], 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 18], 6: [8, 15] } },
    { id: "palatine", name: "Palatine", address: "1402 N Rand Rd, Palatine, IL 60074", phone: "+17737148100", phoneDisplay: "(773) 714-8100",
      map: "https://maps.google.com/?q=1402+N+Rand+Rd,+Palatine,+IL+60074", photo: "photos/shop.svg",
      hours: { 0: null, 1: [8, 18], 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 18], 6: [8, 15] } },
    { id: "naperville", name: "Naperville", address: "1580 W Ogden Ave, Naperville, IL 60540", phone: "+16304508120", phoneDisplay: "(630) 450-8120",
      map: "https://maps.google.com/?q=1580+W+Ogden+Ave,+Naperville,+IL+60540", photo: "photos/shop.svg",
      hours: { 0: null, 1: [8, 18], 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 18], 6: [8, 15] } },
  ],
  bookingDays: 10,
  lastDropOffBeforeClose: 2,

  logo: "photos/logo.svg",
  favicon: "photos/favicon.svg",
  heroPhoto: "photos/hero.svg",
  shopPhoto: "photos/shop.svg",
  colors: { bg: "#050A1E", card: "#0C1433", line: "#1D2A58", pink: "#2D5BFF", red: "#5CC8FF", text: "#FFFFFF", muted: "#A9B4D6" },
  fonts: { heading: "Barlow Condensed", body: "DM Sans" },

  headline: ["Your exact tint price.", "Booked at your location."],
  intro: "Pick your car and your XPEL film, see your price, then pick one of our 4 Chicagoland locations and an open time. No form, no waiting for a call back.",
  slogan: "XPEL certified. 4 locations.",
  hoursPill: "Mon–Fri 8–6 · Sat 8–3",
  steps: [
    ["Pick your film", "XPEL CS, XR or XR Plus. Front windows, all around, windshield or the back section."],
    ["See your price", "The price for your car shows right away. Same price list as our website."],
    ["Book a time", "Choose Harlem Ave, Grand Ave, Palatine or Naperville and an open time. You're booked."],
  ],
  seo: {
    title: "Tinting Chicago · XPEL Window Tint · Instant Price + Booking",
    description: "See your XPEL window tint price by car and book a time at Tinting Chicago: Harlem Ave, Grand Ave, Palatine or Naperville.",
    shareTitle: "Your exact tint price. Booked at your location.",
    shareDescription: "XPEL window tint, PPF and wraps at 4 Chicagoland locations. See your price and book.",
    shareImage: "photos/hero.svg",
  },
  searchEngines: false,
  photoReviewAbout: "a window tint, PPF and vinyl wrap shop with 4 locations in the Chicago area (XPEL window tint, paint protection film, vinyl wraps, ceramic coating)",

  // ---------- Pricing: Tinting Chicago's own published XPEL prices ----------
  rangeTop: 1.0,
  bodies: [ ["Car", "Car"], ["SUV", "SUV / wagon"], ["Truck", "Pickup"], ["Van", "Van"] ],
  sizeMultipliers: { Car: 1, SUV: 1, Truck: 1, Van: 1 },
  deposit: { percent: 0, minimum: 0 },

  services: [
    { id: "tint", name: "All sides & back window", short: "Sides & back tint", icon: "tint", image: "photos/tint.svg", mode: "instant", price: 0, flat: true,
      blurb: "Every side window and the rear window. Our most popular package.",
      questions: [
        { id: "vehicle", label: "Your vehicle", options: [
          { id: "sedan", label: "Sedan", add: 294.99, short: "Sedan sides & back", bodies: ["Car"] },
          { id: "suv", label: "SUV, wagon, pickup or van", add: 294.99, short: "SUV sides & back", bodies: ["SUV", "Truck", "Van"] },
          { id: "coupe", label: "Coupe (2-door)", add: 249.99, short: "Coupe sides & back" } ] },
        { id: "film", label: "XPEL film", options: [
          { id: "cs", label: "XPEL CS", note: "Color-stable, great everyday film" },
          { id: "xr", label: "XPEL XR", add: 130, note: "Ceramic: blocks much more heat" },
          { id: "xrplus", label: "XPEL XR Plus", add: 365, note: "Top ceramic: the most heat rejection" } ] },
        { id: "extras", label: "Add-ons", multi: true, options: [
          { id: "windshield", label: "Front windshield (XPEL CS)", add: 169.99 },
          { id: "strip", label: "Windshield strip", add: 70, note: "Price depends on film" },
          { id: "sunroof", label: "Sunroof (per panel)", add: 70, note: "Price depends on size", mode: "from" },
          { id: "removal", label: "Old tint removal", mode: "from", note: "$150/hr labor, final price at the shop" },
          { id: "old", label: "Car is 20+ years old", add: 100 } ] },
      ] },

    { id: "front", name: "2 front side windows", short: "Front 2 windows", icon: "tint", image: "photos/tint.svg", mode: "instant", price: 124.99, flat: true,
      blurb: "Match the front windows to the factory-tinted back.",
      questions: [
        { id: "film", label: "XPEL film", options: [
          { id: "cs", label: "XPEL CS" }, { id: "xr", label: "XPEL XR", add: 50 }, { id: "xrplus", label: "XPEL XR Plus", add: 85 } ] },
      ] },

    { id: "windshield", name: "Front windshield", short: "Windshield", icon: "tint", image: "photos/tint.svg", mode: "instant", price: 169.99, flat: true,
      blurb: "Clear or light film that cuts heat and glare through the windshield.",
      questions: [
        { id: "film", label: "XPEL film", options: [
          { id: "cs", label: "XPEL CS" }, { id: "xr", label: "XPEL XR", add: 50 }, { id: "xrplus", label: "XPEL XR Plus", add: 170 } ] },
      ] },

    { id: "back", name: "Back section (sedan, SUV, pickup)", short: "Back section", icon: "tint", image: "photos/tint.svg", mode: "instant", price: 189.99, flat: true,
      blurb: "Rear side windows and the back glass.",
      questions: [
        { id: "film", label: "XPEL film", options: [
          { id: "cs", label: "XPEL CS" }, { id: "xr", label: "XPEL XR", add: 120 }, { id: "xrplus", label: "XPEL XR Plus", add: 300 } ] },
      ] },

    { id: "ppf", name: "Paint protection film", short: "PPF", icon: "film", image: "photos/ppf.svg", mode: "inspect", price: 0,
      blurb: "XPEL clear film against rock chips. Free estimate at any location.",
      questions: [
        { id: "coverage", label: "Coverage", options: [
          { id: "partial", label: "Partial front" }, { id: "full", label: "Full front" }, { id: "body", label: "Full car" } ] },
      ] },

    { id: "wrap", name: "Vinyl wrap", short: "Wrap", icon: "wrap", image: "photos/wrap.svg", mode: "inspect", price: 0,
      blurb: "Color changes, chrome deletes and accents. Free estimate.",
      questions: [
        { id: "coverage", label: "What gets wrapped", multi: true, required: true, options: [
          { id: "full", label: "Full color change" }, { id: "chrome", label: "Chrome delete" }, { id: "roof", label: "Roof" }, { id: "hood", label: "Hood" } ] },
      ] },
  ],

  photos: [],
  demo: true,
  supabase: { url: "", publishableKey: "" },
};
