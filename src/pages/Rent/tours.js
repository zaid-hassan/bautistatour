export const tours = [
  {
    id: 1,
    slug: "parasailing",
    title: "Parasailing",
    tagline: "Fly high above the beautiful coastline for breathtaking views of the Caribbean Sea.",
    details: {
      description: "Your journey begins on the coast of the beach, where our certified instructors will go over the safety rules to ensure a secure and enjoyable flight. Once you're ready, you'll be lifted gently into the air, soaring up to 500 feet for an unparalleled panoramic view. It's a serene yet thrilling experience you won't forget.",
      duration: "Approx. 15 minutes flight time",
      location: "Bávaro Beach, Punta Cana",
      includes: ["All safety equipment", "Professional guide", "Boat ride to the flight zone"],
      excludes: ["Hotel pickup and drop-off", "Souvenir photos (available for purchase)"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/02/20160413025942_46557013_12643_9-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/02/20160413025942_46557013_12643_9-360x240.jpg",
    ],
    pricing: [
      { type: "Per Person", amount: 55, currency: "USD", note: null }
    ],
    tags: ["Water Sports", "Adventure", "Aerial"],
    integrations: {
      whatsapp: {
        query: "Hello! I would like more information about the Parasailing tour."
      },
      paypal: {
        plan_id: "P-1AB23456CD789012LMMN101A"
      }
    }
  },
  {
    id: 2,
    slug: "horse-back-riding",
    title: "Horse Back Riding",
    tagline: "Escape to a peaceful, country horse ranch and ride along scenic trails and pristine beaches.",
    details: {
        description: "Explore the Dominican countryside in the most natural way possible. Our well-trained horses are suitable for all experience levels, from beginner to advanced. You'll ride through lush landscapes and along the stunning Macao Beach, feeling the ocean breeze. It's a perfect blend of relaxation and adventure.",
        duration: "Approx. 2 hours",
        location: "Northern Punta Cana Ranch",
        includes: ["Horse and equipment", "Experienced guide", "Safety helmet", "Bottled water"],
        excludes: ["Food and drinks", "Gratuities"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/02/IMG_0099-1024x682-1-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/02/IMG_0099-1024x682-1-360x240.jpg",
    ],
    pricing: [
      { type: "Per Person", amount: 52, currency: "USD", note: null }
    ],
    tags: ["Land", "Adventure", "Family Friendly", "Eco-Tour"],
    integrations: {
      whatsapp: {
        query: "Hi! I'm interested in the Horse Back Riding tour."
      },
      paypal: {
        plan_id: "P-2BC34567DE890123LMMN102B"
      }
    }
  },
  {
    id: 3,
    slug: "catalina-island-tour",
    title: "Catalina Island Tour",
    tagline: "Discover an uninhabited tropical paradise with world-class snorkeling and pristine white sand beaches.",
    details: {
        description: "After a scenic boat ride, you'll arrive at Catalina Island, a protected national park. Dive into the crystal-clear waters to explore vibrant coral reefs teeming with marine life at a spot known as 'The Wall'. Afterwards, relax on the private beach where you'll enjoy a delicious Dominican buffet lunch and an open bar.",
        duration: "Full Day",
        location: "Departs from La Romana Marina",
        includes: ["Catamaran/boat transport", "Snorkeling equipment", "Buffet lunch", "Open bar (national drinks)", "National Park entrance fees"],
        excludes: ["Towels", "Sunscreen"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/02/tour_img-383125-146-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/02/tour_img-383125-146-360x240.jpg",
    ],
    pricing: [
      { type: "Adult", amount: 90, currency: "USD", note: null },
      { type: "Child", amount: 45, currency: "USD", note: "Ages 4-12" }
    ],
    tags: ["Island", "Boating", "Snorkeling", "Family Friendly", "Day Trip"],
    integrations: {
      whatsapp: {
        query: "Hello, I'd like to book the Catalina Island Tour."
      },
      paypal: {
        plan_id: "P-3CD45678EF901234LMMN103C"
      }
    }
  },
  {
    id: 4,
    slug: "buggies-tour",
    title: "BUGGIES TOUR",
    tagline: "Drive your own off-road buggy through the Dominican countryside, a Taino cave, and Macao Beach.",
    details: {
        description: "Get ready to get muddy! This half-day excursion takes you on an adrenaline-pumping ride through rural villages and plantations. You'll stop to sample local coffee and cacao, take a dip in a refreshing cenote inside a cave, and finish with some free time at the beautiful Macao Beach.",
        duration: "Half Day (Approx. 4 hours)",
        location: "Punta Cana",
        includes: ["Dune Buggy (shared or single)", "Helmet", "Guide", "Visit to a cenote (cave pool)", "Local product tasting"],
        excludes: ["Bandana for dust (available for purchase)", "Photos and videos", "Gratuities"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/01/buggies-punta-cana-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/01/buggies-punta-cana-360x240.jpg",
    ],
    pricing: [
      { type: "Adult", amount: 55, currency: "USD", note: "Price per person" },
      { type: "Child", amount: 25, currency: "USD", note: "As passenger" }
    ],
    tags: ["Adventure", "Land", "Off-Road", "Eco-Tour"],
    integrations: {
      whatsapp: {
        query: "Hi! I'm interested in the Buggies Tour."
      },
      paypal: {
        plan_id: "P-4DE56789FG012345LMMN104D"
      }
    }
  },
  {
    id: 5,
    slug: "santo-domingo-city-tour",
    title: "Santo Domingo City Tour",
    tagline: "Immerse yourself in the history of the New World with a full-day tour of the first city of the Americas.",
    details: {
        description: "Travel back in time as you walk the cobblestone streets of the Colonial Zone, a UNESCO World Heritage site. This cultural tour includes visits to the first cathedral of the Americas, the historic Calle Las Damas, and the National Pantheon. Enjoy a traditional Dominican lunch and learn about the rich history that shaped the continent.",
        duration: "Full Day",
        location: "Departs from Punta Cana",
        includes: ["Air-conditioned transport", "Professional tour guide", "Entrance fees to all sites", "Typical Dominican lunch"],
        excludes: ["Drinks during lunch", "Souvenirs"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/01/santo-domingo-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/01/santo-domingo-360x240.jpg",
    ],
     pricing: [
      { type: "Adult", amount: 90, currency: "USD", note: null },
      { type: "Child", amount: 45, currency: "USD", note: "Ages 3-11" }
    ],
    tags: ["City Tour", "Historical", "Cultural", "Day Trip"],
     integrations: {
      whatsapp: {
        query: "Hello, I'd like to book the Santo Domingo City Tour."
      },
      paypal: {
        plan_id: "P-5EF67890GH123456LMMN105E"
      }
    }
  },
  {
    id: 6,
    slug: "saona-island-tour",
    title: "Saona Island Tour",
    tagline: "Experience the quintessential Caribbean dream on this idyllic island paradise.",
    details: {
        description: "Join us for an unforgettable full day on Isla Saona. Travel by speedboat and stop at a natural swimming pool to see giant starfish. Once on the island, enjoy a delicious lunch, open bar, and relax on the white sandy beaches before a leisurely return journey on a catamaran with music and dancing.",
        duration: "Full Day",
        location: "Departs from Bayahibe",
        includes: ["Hotel pickup and drop-off", "Speedboat and Catamaran ride", "Buffet lunch", "Open bar", "Visit to Natural Pool"],
        excludes: ["Souvenirs", "Professional photos"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/01/IMG-20210611-WA0089-360x240.jpg",
    gallery: [
        "https://transferbautista.com/wp-content/uploads/2020/01/IMG-20210611-WA0089-360x240.jpg",
    ],
    pricing: [
      { type: "Adult", amount: 85, currency: "USD", note: null },
      { type: "Child", amount: 40, currency: "USD", note: "Ages 4-10" }
    ],
    tags: ["Island", "Boating", "Family Friendly", "Day Trip", "Popular"],
     integrations: {
      whatsapp: {
        query: "Hello! I'm interested in the popular Saona Island Tour."
      },
      paypal: {
        plan_id: "P-6FG78901HI234567LMMN106F"
      }
    }
  },
  {
    id: 7,
    slug: "ziplines-adventure",
    title: "ZipLines Adventure",
    tagline: "Soar through the jungle canopy on a thrilling zipline circuit for an adrenaline rush.",
    details: {
        description: "Your zipline adventure includes 16 towers and 8 lines, plus a suspension bridge. Our double-cable system ensures the highest safety standards as you fly from platform to platform, enjoying a bird's-eye view of the lush Dominican landscape. It's an exciting activity for thrill-seekers of all ages.",
        duration: "Half Day",
        location: "Punta Cana Adventure Park",
        includes: ["Zipline circuit", "Safety equipment", "Expert guides", "Bottled water"],
        excludes: ["Transportation", "Lockers"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/01/Photo-Nov-21-8-40-04-PM-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/01/Photo-Nov-21-8-40-04-PM-360x240.jpg",
    ],
    pricing: [
      { type: "Per Person", amount: 69, currency: "USD", note: null }
    ],
    tags: ["Adventure", "Zipline", "Eco-Tour", "Aerial"],
    integrations: {
      whatsapp: {
        query: "Hi, can I get more details on the ZipLines Adventure?"
      },
      paypal: {
        plan_id: "P-7GH89012IJ345678LMMN107G"
      }
    }
  },
  {
    id: 8,
    slug: "party-boat-cruise",
    title: "Party Boat Cruise",
    tagline: "Sail along the stunning Bávaro coast with music, drinks, and snorkeling.",
    details: {
        description: "Our Catamaran Sailing Adventure is one of the most relaxing excursions in Punta Cana. Enjoy an open bar, lively music, and dancing on board. We'll stop at a vibrant coral reef for snorkeling and visit a natural pool where the Caribbean Sea meets the Atlantic Ocean. It's the perfect afternoon of fun in the sun.",
        duration: "3 Hours",
        location: "Bávaro Beach",
        includes: ["Catamaran cruise", "Open bar (national drinks)", "Snacks", "Snorkeling equipment", "Music and entertainment"],
        excludes: ["Gratuities", "Towels"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/01/WhatsApp-Image-2022-06-25-at-2.39.03-AM-2-360x240.jpeg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/01/WhatsApp-Image-2022-06-25-at-2.39.03-AM-2-360x240.jpeg",
    ],
    pricing: [
      { type: "Per Person", amount: 50, currency: "USD", note: null }
    ],
    tags: ["Boating", "Party", "Snorkeling", "Water Sports"],
    integrations: {
      whatsapp: {
        query: "Hello! I'd like to book the Party Boat Cruise."
      },
      paypal: {
        plan_id: "P-8HI90123JK456789LMMN108H"
      }
    }
  },
  {
    id: 9,
    slug: "dolphin-discovery-adventure",
    title: "Dolphin Discovery Adventure",
    tagline: "Interact with playful dolphins in this unforgettable up-close encounter.",
    details: {
        description: "Enjoy a great swim with dolphins at Punta Cana. The Swim Adventure program includes fun interactions like the famous 'belly ride,' where you hold onto the dolphin's fins as it swims backward. You'll also get a handshake, a hug, and a kiss from these intelligent marine animals.",
        duration: "Approx. 50 minutes in water",
        location: "Punta Cana Dolphin Park",
        includes: ["Dolphin interaction program", "Life vest", "Locker access"],
        excludes: ["Photos of your experience", "Transportation"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/03/banner_swim_3_eng-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/03/banner_swim_3_eng-360x240.jpg",
    ],
    pricing: [
      { type: "Adventure Package", amount: 74, currency: "USD", note: "Starting price. Varies based on chosen package and age." }
    ],
    tags: ["Marine Life", "Dolphin", "Family Friendly", "Interactive"],
    integrations: {
      whatsapp: {
        query: "Hi! I'm interested in the Dolphin Discovery Adventure program."
      },
      paypal: {
        plan_id: "P-9IJ01234KL567890LMMN109I"
      }
    }
  },
  {
    id: 10,
    slug: "dolphin-discovery-royal-swim",
    title: "Dolphin Discovery Royal Swim",
    tagline: "The most dynamic and thrilling dolphin swim program available.",
    details: {
        description: "Experience pure excitement, action, and speed! The Royal Swim program includes the famous 'foot push,' where two dolphins propel you across the water. You'll also get a dorsal tow, a handshake, and plenty of interactive time. It's the ultimate dolphin experience for adventure lovers.",
        duration: "Approx. 60 minutes in water",
        location: "Punta Cana Dolphin Park",
        includes: ["'Foot Push' and 'Dorsal Tow' activities", "All standard dolphin interactions", "Life vest", "Locker access"],
        excludes: ["Photos of your experience", "Transportation", "Food and drinks"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/03/banner_royal_1_eng-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/03/banner_royal_1_eng-360x240.jpg",
    ],
    pricing: [
        { type: "Royal Package", amount: 74, currency: "USD", note: "Starting price. Varies based on chosen package and age." }
    ],
    tags: ["Marine Life", "Dolphin", "Adventure", "Premium"],
    integrations: {
      whatsapp: {
        query: "Hello! Tell me more about the Dolphin Discovery Royal Swim."
      },
      paypal: {
        plan_id: "P-10JK12345LM67890LMMN110J"
      }
    }
  },
  {
    id: 11,
    slug: "dolphin-discovery-encounter",
    title: "Dolphin Discovery Encounter",
    tagline: "A perfect dolphin experience for all ages, with no swimming required.",
    details: {
        description: "The Dolphin Encounter program is ideal for families with young children or non-swimmers. From a shallow-water platform, you'll get to touch, kiss, and interact with the dolphins. Our specialists will teach you all about their anatomy and behavior. It's a fun and educational experience for everyone.",
        duration: "Approx. 40 minutes in water",
        location: "Punta Cana Dolphin Park",
        includes: ["Shallow water interaction", "Dolphin kiss and hug", "Educational briefing", "Life vest"],
        excludes: ["Swimming with dolphins", "Photos of your experience"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/03/banner_encuentro_2_eng-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/03/banner_encuentro_2_eng-360x240.jpg",
    ],
    pricing: [
      { type: "Per Person", amount: 99, currency: "USD", note: null }
    ],
    tags: ["Marine Life", "Dolphin", "Family Friendly", "Interactive"],
    integrations: {
      whatsapp: {
        query: "Hi, I would like to book the Dolphin Discovery Encounter."
      },
      paypal: {
        plan_id: "P-11KL23456MN78901LMMN111K"
      }
    }
  },
  {
    id: 12,
    slug: "dolphin-excellence",
    title: "Dolphin Excellence",
    tagline: "Immerse yourself in the aquatic world of dolphins in style with this premium small-group program.",
    details: {
        description: "The Excellence program offers an intimate experience with a small group, allowing for more personalized interaction time with the dolphins. This program includes a variety of exciting activities, including the famous foot push and dorsal tow, in a more exclusive setting.",
        duration: "Approx. 60 minutes in water",
        location: "Punta Cana Dolphin Park",
        includes: ["Small group size", "Advanced interactive behaviors", "Personalized attention", "Gourmet snacks and non-alcoholic beverages"],
        excludes: ["Photos and videos", "Alcoholic beverages"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/03/Dovinet-51f66d0d-e091-4ecc-875b-658f705a1202-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/03/Dovinet-51f66d0d-e091-4ecc-875b-658f705a1202-360x240.jpg",
    ],
    pricing: [
      { type: "Excellence Program", amount: 199, currency: "USD", note: "Price for adults" }
    ],
    tags: ["Marine Life", "Dolphin", "Premium", "Interactive"],
    integrations: {
      whatsapp: {
        query: "Hi, tell me more about the Dolphin Excellence program."
      },
      paypal: {
        plan_id: "P-12LM34567NO89012LMMN112L"
      }
    }
  },
  {
    id: 13,
    slug: "dolphin-funtastic",
    title: "Dolphin Funtastic",
    tagline: "A fun-filled and educational program designed for the whole family to enjoy.",
    details: {
        description: "Come and enjoy a Funtastic dolphin experience in Punta Cana. This program is packed with interactive moments, including a dolphin kiss, hug, and handshake. You'll learn fascinating facts from our marine specialists while standing on a comfortable underwater platform.",
        duration: "Approx. 40 minutes in water",
        location: "Punta Cana Dolphin Park",
        includes: ["Interactive platform activities", "Educational briefing", "Dolphin kiss and hug"],
        excludes: ["Photos and souvenirs", "Transportation"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/03/Dovinet-6f80c4c2-fc6f-4ee9-87d4-9b1de32af15b-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/03/Dovinet-6f80c4c2-fc6f-4ee9-87d4-9b1de32af15b-360x240.jpg",
    ],
    pricing: [
      { type: "Per Person", amount: 99, currency: "USD", note: null }
    ],
    tags: ["Marine Life", "Dolphin", "Family Friendly"],
    integrations: {
      whatsapp: {
        query: "Hi, I'm interested in the Dolphin Funtastic tour for my family."
      },
      paypal: {
        plan_id: "P-13MN45678OP90123LMMN113M"
      }
    }
  },
  {
    id: 14,
    slug: "dolphin-explorer",
    title: "Dolphin Explorer",
    tagline: "Hold hands with a dolphin and let it take you on a magical journey through the water.",
    details: {
        description: "Prepare yourself to hold hands with the dolphin as it takes you for a journey that was once only a dream. The Explorer program allows for significant free time to swim and interact with the dolphins, fostering a deeper connection with these magnificent creatures.",
        duration: "Approx. 50 minutes in water",
        location: "Punta Cana Dolphin Park",
        includes: ["Swim and interaction time", "Dolphin handshake and song", "Life vest"],
        excludes: ["Advanced behaviors like foot push", "Photos and videos"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/03/Dovinet-51f66d0d-e091-4ecc-875b-658f705a1202-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/03/Dovinet-51f66d0d-e091-4ecc-875b-658f705a1202-360x240.jpg",
    ],
    pricing: [
      { type: "Explorer Program", amount: 99, currency: "USD", note: "Starting price" }
    ],
    tags: ["Marine Life", "Dolphin", "Interactive", "Water Sports"],
    integrations: {
      whatsapp: {
        query: "Hello, what's included in the Dolphin Explorer program?"
      },
      paypal: {
        plan_id: "P-14NO56789PQ01234LMMN114N"
      }
    }
  },
  {
    id: 15,
    slug: "safari-higuey-city-tour",
    title: "SAFARI HIGUEY CITY TOUR",
    tagline: "Explore the real Dominican Republic, from its bustling cities to its quiet countryside.",
    details: {
        description: "Explore the 500-year-old city of Higuey, capital of the La Altagracia province. This tour combines cultural immersion with a countryside safari. You'll visit the famous Basílica de Higüey, a local market, a rural school, and a typical Dominican home to see how coffee and cacao are made.",
        duration: "Full Day",
        location: "Departs from Punta Cana",
        includes: ["Safari truck transportation", "Professional guide", "Visit to Basílica and local market", "Lunch at a countryside ranch", "Product tasting"],
        excludes: ["Donations at the school", "Souvenirs"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/03/Bavaro-Runners-maison-de-Maria-cafe-cacao-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/03/Bavaro-Runners-maison-de-Maria-cafe-cacao-360x240.jpg",
    ],
    pricing: [
      { type: "Per Person", amount: 69, currency: "USD", note: null }
    ],
    tags: ["Safari", "Cultural", "City Tour", "Land", "Eco-Tour"],
    integrations: {
      whatsapp: {
        query: "Hi, I want to book the Safari Higuey City Tour."
      },
      paypal: {
        plan_id: "P-15OP67890QR12345LMMN115O"
      }
    }
  },
  {
    id: 16,
    slug: "samana-discovery",
    title: "Samana Discovery",
    tagline: "Discover the stunning beauty of the Samaná peninsula, from waterfalls to idyllic islands.",
    details: {
        description: "This comprehensive day trip takes you to explore the wonders of Samaná. You'll ride a horse to the spectacular El Limón waterfall, enjoy a delicious lunch at a ranch, and then take a boat to Cayo Levantado (Bacardi Island) to relax on its world-famous white sand beaches.",
        duration: "Full Day",
        location: "Departs from Punta Cana (by bus and boat)",
        includes: ["Transportation (bus, boat)", "Horseback ride to waterfall", "Lunch", "Visit to Cayo Levantado"],
        excludes: ["Drinks on Cayo Levantado", "Gratuities for horse guides"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/03/Salto-El-Limón-en-el-Caribe-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/03/Salto-El-Limón-en-el-Caribe-360x240.jpg",
    ],
    pricing: [
      { type: "Per Person", amount: 109, currency: "USD", note: null }
    ],
    tags: ["Day Trip", "Adventure", "Eco-Tour", "Island", "Waterfall"],
    integrations: {
      whatsapp: {
        query: "Hello, I'm interested in the Samana Discovery tour."
      },
      paypal: {
        plan_id: "P-16PQ78901RS23456LMMN116P"
      }
    }
  },
  {
    id: 17,
    slug: "coco-bongo-show",
    title: "COCO BONGO",
    tagline: "Experience a night of music, confetti, and amazing performances at Punta Cana's top nightclub.",
    details: {
        description: "Immerse yourself in a night full of music and special effects. Coco Bongo is more than just a nightclub; it's a Las Vegas-style show with acrobats, dancers, and impersonators that will leave you breathless. Your ticket includes unlimited drinks all night long.",
        duration: "Night Tour (Approx. 5 hours)",
        location: "Downtown Punta Cana",
        includes: ["Entrance to Coco Bongo", "Open bar (national drinks)", "Spectacular live shows"],
        excludes: ["Transportation (can be added)", "Premium drinks", "Souvenirs"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/03/coco-bongo-1-150x150-1.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/03/coco-bongo-1-150x150-1.jpg",
    ],
    pricing: [
      { type: "Standard Ticket", amount: 70, currency: "USD", note: "Starting price" }
    ],
    tags: ["Nightlife", "Show", "Party"],
    integrations: {
      whatsapp: {
        query: "Hi! I want to buy tickets for Coco Bongo."
      },
      paypal: {
        plan_id: "P-17QR89012ST34567LMMN117Q"
      }
    }
  },
  {
    id: 18,
    slug: "full-safari-hacienda-tuko",
    title: "Full Safari Hacienda Tuko Eco Adventure Park",
    tagline: "A full day of adventure including ziplines, buggies, and horseback riding.",
    details: {
        description: "Plan your day at La Hacienda Tuko for the ultimate adventure combo. This full-day package allows you to experience the best of the park, including an exciting zipline course, a muddy buggy adventure, and a relaxing horseback ride through the beautiful Dominican countryside.",
        duration: "Full Day",
        location: "Hacienda Tuko Eco Adventure Park",
        includes: ["Ziplining", "Buggies", "Horseback Riding", "Safety equipment", "Professional guides"],
        excludes: ["Lunch", "Transportation"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/02/Photo-Nov-21-8-42-13-PM-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/02/Photo-Nov-21-8-42-13-PM-360x240.jpg",
    ],
    pricing: [
      { type: "Full Day Pass", amount: 95, currency: "USD", note: null }
    ],
    tags: ["Adventure Park", "Safari", "Zipline", "Buggies", "Horse Riding", "Combo"],
    integrations: {
      whatsapp: {
        query: "Hello, I'm interested in the Full Safari pass at Hacienda Tuko."
      },
      paypal: {
        plan_id: "P-18RS90123TU45678LMMN118R"
      }
    }
  },
  {
    id: 19,
    slug: "scape-park-full-admission",
    title: "Scape Park Full Admission",
    tagline: "A world of sensations offering thrilling adventures and cultural experiences in one park.",
    details: {
        description: "Your full admission to Scape Park includes access to all its amazing attractions. Fly on the ziplines, swim in the famous Hoyo Azul cenote, explore the Iguabonita Cave, and relax at the Saltos Azules waterfalls. It's a day of non-stop fun and natural beauty.",
        duration: "Full Day",
        location: "Cap Cana",
        includes: ["Access to all park attractions", "Ziplines", "Hoyo Azul Cenote", "Cave exploration", "Cultural Route"],
        excludes: ["Food and beverages", "Lockers and towels", "Photos"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/02/saltos-azules-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/02/saltos-azules-360x240.jpg",
    ],
    pricing: [
      { type: "Full Admission", amount: 129, currency: "USD", note: null }
    ],
    tags: ["Adventure Park", "Eco-Tour", "Cenotes", "Zipline", "Family Friendly"],
    integrations: {
      whatsapp: {
        query: "Hi, I'd like to get tickets for Scape Park Full Admission."
      },
      paypal: {
        plan_id: "P-19ST01234UV56789LMMN119S"
      }
    }
  },
  {
    id: 20,
    slug: "bavaro-adventure-park-combo",
    title: "Bavaro Adventure Park Combo",
    tagline: "Combine multiple thrilling activities for a customized day of fun and adventure.",
    details: {
        description: "Create your own adventure with a combo package at Bavaro Adventure Park. Choose from a wide range of activities including ziplining, a climbing garden, a Segway circuit, paintball, and the incredible zipline splash into the water. This package offers great value and non-stop excitement.",
        duration: "Varies based on package",
        location: "Bavaro Adventure Park",
        includes: ["Choice of 3, 5, or unlimited activities", "All safety equipment", "Access to waterfall pool"],
        excludes: ["Transportation", "Food and drinks"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/02/WhatsApp-Image-2022-06-27-at-2.17.03-PM-2-360x240.jpeg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/02/WhatsApp-Image-2022-06-27-at-2.17.03-PM-2-360x240.jpeg",
    ],
    pricing: [
      { type: "Adventure Combo", amount: 139, currency: "USD", note: "Starting price for combo packages" }
    ],
    tags: ["Adventure Park", "Combo", "Zipline", "Family Friendly"],
    integrations: {
      whatsapp: {
        query: "Hello, I'd like info on the Bavaro Adventure Park Combo packages."
      },
      paypal: {
        plan_id: "P-20TU12345VW67890LMMN120T"
      }
    }
  },
  {
    id: 21,
    slug: "bavaro-splash-speed-boats",
    title: "Bavaro Splash Speed Boats",
    tagline: "Drive your own speedboat and explore the underwater world with SNUBA®.",
    details: {
        description: "This combo tour combines the best of Punta Cana's water activities. You'll get to pilot your own high-speed boat along the stunning coastline. Then, dive underwater with SNUBA®, a unique system that allows you to explore the reef without heavy diving equipment. You'll also have time for traditional snorkeling.",
        duration: "Half Day",
        location: "Bávaro Beach",
        includes: ["Speedboat rental", "SNUBA® equipment and guide", "Snorkeling gear", "Professional guides", "Refreshments"],
        excludes: ["Photos and videos", "Gratuities"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/02/puj10091-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/02/puj10091-360x240.jpg",
    ],
    pricing: [
      { type: "Per Person", amount: 99, currency: "USD", note: null }
    ],
    tags: ["Water Sports", "Speed Boat", "Snorkeling", "Adventure"],
    integrations: {
      whatsapp: {
        query: "Hi! Can you tell me more about the Bavaro Splash Speed Boats tour?"
      },
      paypal: {
        plan_id: "P-21UV23456WX78901LMMN121U"
      }
    }
  },
  {
    id: 22,
    slug: "caribbean-pirates",
    title: "Caribbean Pirates",
    tagline: "Embark on an epic treasure map hunt and snorkel with sharks and stingrays.",
    details: {
        description: "Let our pirates take you to the most epic treasure hunt of a lifetime! This interactive show on board a pirate ship includes snorkeling at a coral reef, a chance to swim with gentle sharks and stingrays in a marine park, and a climactic pirate battle. A fun-filled adventure for the whole family.",
        duration: "Half Day",
        location: "Bávaro",
        includes: ["Pirate ship cruise", "Live interactive show", "Snorkeling equipment", "Encounter with sharks and stingrays", "Snacks and drinks"],
        excludes: ["Souvenirs", "Professional photos"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/02/750-390-ubioi9g9k3ayptmxqyxb-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/02/750-390-ubioi9g9k3ayptmxqyxb-360x240.jpg",
    ],
    pricing: [
      { type: "Per Person", amount: 92, currency: "USD", note: null }
    ],
    tags: ["Boating", "Family Friendly", "Show", "Snorkeling", "Marine Life"],
    integrations: {
      whatsapp: {
        query: "Ahoy! I'd like to book the Caribbean Pirates adventure."
      },
      paypal: {
        plan_id: "P-22VW34567XY89012LMMN122V"
      }
    }
  },
  {
    id: 23,
    slug: "fishing-charter",
    title: "Fishing Charter",
    tagline: "Head out into the deep blue for a chance to catch the big one in the fish-rich waters of Punta Cana.",
    details: {
        description: "Welcome aboard your captain’s 31’ boat, perfect for a deep-sea fishing adventure. The waters here are famous for big game fish like Mahi Mahi, Wahoo, Tuna, and Blue Marlin. Whether you're a seasoned angler or a first-timer, our experienced crew will help you reel in a great catch.",
        duration: "4-Hour Charter (Half Day)",
        location: "Punta Cana Marina",
        includes: ["Private boat charter", "Experienced captain and crew", "Fishing gear, tackle, and bait", "Refreshments (beer, water, soda)"],
        excludes: ["Fishing license (if required)", "Gratuities", "Food"]
    },
    featuredImage: "https://transferbautista.com/wp-content/uploads/2020/02/1-3-360x240.jpg",
    gallery: [
      "https://transferbautista.com/wp-content/uploads/2020/02/1-3-360x240.jpg",
    ],
    pricing: [
      { type: "Half Day Charter", amount: 100, currency: "USD", note: "Starting price, varies by group size and boat." }
    ],
    tags: ["Fishing", "Boating", "Water Sports", "Private Charter"],
    integrations: {
      whatsapp: {
        query: "Hello, I'm interested in booking a Fishing Charter."
      },
      paypal: {
        plan_id: "P-23WX45678YZ90123LMMN123W"
      }
    }
  }
];