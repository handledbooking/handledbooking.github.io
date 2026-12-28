globalThis.BUSINESS = {
  "name": "Orlando City Auto Body",
  "shortName": "Orlando City",
  "legalName": "Preview by Handled · not live",
  "tagline": "Orlando City Auto Body booking preview",
  "timezone": "America/New_York",
  "phone": "+14077517342",
  "phoneDisplay": "(407) 751-7342",
  "email": "handledbooking@gmail.com",
  "website": "https://orlandocityautobody.com",
  "socials": {},
  "reviewUrl": "",
  "locations": [
    {
      "id": "main",
      "name": "Orlando",
      "address": "22 S Westmoreland Dr, Orlando, FL 32805",
      "phone": "+14077517342",
      "phoneDisplay": "(407) 751-7342",
      "map": "https://maps.google.com/?q=22%20S%20Westmoreland%20Dr%2C%20Orlando%2C%20FL%2032805",
      "photo": "photos/shop.svg",
      "hours": {
        "0": null,
        "1": [
          8,
          17
        ],
        "2": [
          8,
          17
        ],
        "3": [
          8,
          17
        ],
        "4": [
          8,
          17
        ],
        "5": [
          8,
          17
        ],
        "6": [
          9,
          13
        ]
      }
    }
  ],
  "bookingDays": 7,
  "lastDropOffBeforeClose": 2,
  "logo": "photos/logo.png",
  "favicon": "photos/favicon.svg",
  "heroPhoto": "photos/hero.jpg",
  "shopPhoto": "photos/shop.svg",
  "colors": {
    "bg": "#0B0A0B",
    "card": "#171517",
    "line": "#3A2A2C",
    "pink": "#E8323A",
    "red": "#B4161E",
    "text": "#FFFFFF",
    "muted": "#B9B3B4"
  },
  "fonts": {
    "heading": "Barlow Condensed",
    "body": "DM Sans"
  },
  "headline": [
    "Pick the job.",
    "See your price."
  ],
  "intro": "Tint, wraps, PPF and detailing show a price right away. For collision, dents and paint, send photos and we'll price it from those. All prices are examples until you send yours.",
  "slogan": "Price it. Book it.",
  "area": "Orlando, FL",
  "hoursPill": "Mon-Fri 8-5, Sat 9-1",
  "steps": [
    [
      "Pick the job",
      "Choose what you need done and add your car."
    ],
    [
      "See your price",
      "Tint, wraps, PPF and detailing price right away. Body work starts with photos."
    ],
    [
      "Book it",
      "Choose an open time. Orlando City gets the car, the job, the photos and the time."
    ]
  ],
  "seo": {
    "title": "Orlando City Auto Body · booking preview",
    "description": "Preview booking page.",
    "shareTitle": "Orlando City Auto Body booking preview",
    "shareDescription": "Pick the job, see the price, book a time.",
    "shareImage": "photos/hero.jpg"
  },
  "searchEngines": false,
  "photoReviewAbout": "an auto body, collision, paint and wrap shop",
  "rangeTop": 1.2,
  "bodies": [
    [
      "Car",
      "Car / coupe"
    ],
    [
      "SUV",
      "SUV"
    ],
    [
      "Truck",
      "Truck"
    ],
    [
      "Van",
      "Van"
    ]
  ],
  "sizeMultipliers": {
    "Car": 1,
    "SUV": 1.2,
    "Truck": 1.25,
    "Van": 1.25
  },
  "deposit": {
    "percent": 25,
    "minimum": 75
  },
  "services": [
    {
      "id": "body",
      "name": "Collision and bumper repair",
      "short": "Collision",
      "icon": "wrench",
      "image": "photos/body.svg",
      "mode": "inspect",
      "price": 0,
      "blurb": "Insurance or paying yourself. Send photos.",
      "questions": [
        {
          "id": "what",
          "label": "What's damaged",
          "multi": true,
          "required": true,
          "options": [
            {
              "id": "bumper",
              "label": "Bumper"
            },
            {
              "id": "fender",
              "label": "Fender"
            },
            {
              "id": "door",
              "label": "Door or panel"
            },
            {
              "id": "frame",
              "label": "Frame"
            },
            {
              "id": "other",
              "label": "Something else"
            }
          ]
        },
        {
          "id": "ins",
          "label": "Insurance",
          "ask": "Are you going through insurance?",
          "options": [
            {
              "id": "yes",
              "label": "Yes"
            },
            {
              "id": "no",
              "label": "No, paying myself"
            },
            {
              "id": "unsure",
              "label": "Not sure yet"
            }
          ]
        }
      ],
      "photosHelp": true
    },
    {
      "id": "pdr",
      "name": "Dents and dings",
      "short": "Dent repair",
      "icon": "wrench",
      "image": "photos/body.svg",
      "mode": "inspect",
      "price": 0,
      "blurb": "Paintless dent repair. Send a photo.",
      "questions": [
        {
          "id": "many",
          "label": "How many dents",
          "options": [
            {
              "id": "one",
              "label": "Just one"
            },
            {
              "id": "few",
              "label": "2 to 4"
            },
            {
              "id": "lots",
              "label": "5 or more, or hail"
            }
          ]
        },
        {
          "id": "paint",
          "label": "Paint",
          "ask": "Is the paint cracked or chipped?",
          "options": [
            {
              "id": "no",
              "label": "No"
            },
            {
              "id": "yes",
              "label": "Yes"
            },
            {
              "id": "unsure",
              "label": "Not sure"
            }
          ]
        }
      ],
      "photosHelp": true
    },
    {
      "id": "tint",
      "name": "Window tint",
      "short": "Tint",
      "icon": "tint",
      "image": "photos/tint.svg",
      "mode": "instant",
      "price": 0,
      "blurb": "All sides and back. Example price.",
      "questions": [
        {
          "id": "film",
          "label": "Film",
          "options": [
            {
              "id": "std",
              "label": "Standard",
              "add": 199
            },
            {
              "id": "ceramic",
              "label": "Ceramic, blocks the most heat",
              "add": 349,
              "short": "Ceramic",
              "popular": true
            }
          ]
        },
        {
          "id": "shade",
          "label": "Shade",
          "options": [
            {
              "id": "50",
              "label": "50%"
            },
            {
              "id": "35",
              "label": "35%"
            },
            {
              "id": "20",
              "label": "20%"
            },
            {
              "id": "5",
              "label": "5% limo"
            }
          ]
        }
      ],
      "sizeScaled": true
    },
    {
      "id": "wrap",
      "name": "Vehicle wrap",
      "short": "Wrap",
      "icon": "wrap",
      "image": "photos/wrap.svg",
      "mode": "from",
      "price": 0,
      "blurb": "Full color change or just a part. Example price.",
      "questions": [
        {
          "id": "cover",
          "label": "Coverage",
          "ask": "How much of the car?",
          "options": [
            {
              "id": "full",
              "label": "Full car",
              "add": 2800,
              "short": "Full wrap",
              "popular": true
            },
            {
              "id": "roof",
              "label": "Roof only",
              "add": 350,
              "short": "Roof wrap"
            },
            {
              "id": "hood",
              "label": "Hood only",
              "add": 300,
              "short": "Hood wrap"
            }
          ]
        },
        {
          "id": "finish",
          "label": "Finish",
          "options": [
            {
              "id": "gloss",
              "label": "Gloss"
            },
            {
              "id": "satin",
              "label": "Satin"
            },
            {
              "id": "matte",
              "label": "Matte"
            }
          ]
        }
      ],
      "sizeScaled": true
    },
    {
      "id": "ppf",
      "name": "Paint protection film",
      "short": "PPF",
      "icon": "film",
      "image": "photos/ppf.svg",
      "mode": "instant",
      "price": 0,
      "blurb": "Clear film against rock chips. Example price.",
      "questions": [
        {
          "id": "cover",
          "label": "Coverage",
          "options": [
            {
              "id": "partial",
              "label": "Partial front",
              "add": 899
            },
            {
              "id": "front",
              "label": "Full front",
              "add": 1799,
              "popular": true
            },
            {
              "id": "car",
              "label": "Full car",
              "add": 5200,
              "mode": "from"
            }
          ]
        }
      ],
      "sizeScaled": true
    },
    {
      "id": "paint",
      "name": "Paint job",
      "short": "Paint",
      "icon": "wash",
      "image": "photos/paint.svg",
      "mode": "inspect",
      "price": 0,
      "blurb": "One panel to the whole car. Send photos.",
      "questions": [
        {
          "id": "size",
          "label": "How much needs paint",
          "options": [
            {
              "id": "panel",
              "label": "One or two panels"
            },
            {
              "id": "full",
              "label": "The whole car"
            },
            {
              "id": "classic",
              "label": "Restoration"
            }
          ]
        }
      ],
      "photosHelp": true
    },
    {
      "id": "detail",
      "name": "Detailing",
      "short": "Detail",
      "icon": "wash",
      "image": "photos/ceramic.svg",
      "mode": "instant",
      "price": 0,
      "blurb": "Inside, outside or both. Example price.",
      "questions": [
        {
          "id": "pkg",
          "label": "Package",
          "options": [
            {
              "id": "ext",
              "label": "Exterior only",
              "add": 99
            },
            {
              "id": "int",
              "label": "Interior only",
              "add": 129
            },
            {
              "id": "full",
              "label": "Inside and out",
              "add": 199,
              "popular": true
            }
          ]
        }
      ],
      "sizeScaled": true
    }
  ],
  "photos": [],
  "demo": true,
  "supabase": {
    "url": "",
    "publishableKey": ""
  },
  "inspectText": "Priced from your photos"
};
