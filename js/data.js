// Edit business details here. They are used in the header, footer and buttons.
const BUSINESS = {
  name: "DigiInvite",
  whatsapp: "918098788239",
  email: "digiinvite90@gmail.com",
  instagram: "digiinvite_90",
  phones: [
    { person: "Yasar", number: "+918098788239", label: "+91 80987 88239" },
    { person: "Owais", number: "+919952537523", label: "+91 99525 37523" }
  ]
};

// Prices in rupees. One price = one wedding invitation website. Change them here.
const PLANS = [
  { name: "Classic", price: "₹999", note: "A simple invitation for one function",
    features: ["1 of our 20 designs", "Tap-to-open screen", "Names, date and countdown", "1 event with map button", "WhatsApp RSVP button", "1 round of changes"] },
  { name: "Premium", price: "₹1,999", note: "For weddings with several functions", popular: true,
    features: ["Any of our 20 designs", "Everything in Classic", "Up to 4 events with maps", "Bride and groom family section", "Falling flowers or sparkle animation", "2 rounds of changes"] },
  { name: "Custom", price: "From ₹3,999", note: "A design made for your family",
    features: ["New colours and artwork", "Everything in Premium", "Your own section order and wording", "3 rounds of changes", "Final price agreed before we start"] }
];

// Rows of the comparison table on the Pricing page: [label, Classic, Premium, Custom]. true = included, false = not included.
const COMPARE = [
  ["Design", "1 of 20", "Any of 20", "Made for you"],
  ["Tap-to-open screen", true, true, true],
  ["Live countdown", true, true, true],
  ["Events with map buttons", "1", "Up to 4", "As many as you need"],
  ["Bride and groom family section", false, true, true],
  ["Falling flowers or sparkles", false, true, true],
  ["WhatsApp RSVP button", true, true, true],
  ["Your own colours and artwork", false, false, true],
  ["Your own section order and wording", false, false, true],
  ["Rounds of changes", "1", "2", "3"],
  ["Online for 3 months", true, true, true]
];

// Categories shown on the home page and as filters. [name, short description, demo id used as the sample]
const CATS = [
  ["Traditional", "Silk, temples and flowers for Hindu ceremonies.", "banarasi"],
  ["Muslim", "Nikah and Walima designs with Bismillah and calligraphy.", "moonlit"],
  ["Christian", "Church weddings in soft, calm colours.", "olive"],
  ["Modern", "Clean, stylish designs for evening celebrations.", "boho"],
  ["Superhero", "Bold comic-hero styles for fans of action and adventure.", "web"],
  ["Pop and trending", "Comic strips and neon lights for a playful wedding.", "neon"]
];
const FEATURED = ["web", "armor", "rose", "nikah", "blossom", "neon"];

// Wording on the invitation. Categories not listed here use "def".
const COPY = {
  def: { kicker: "Wedding invitation", open: "Tap to<br>open", together: "Together with their families", count: "Counting the days", events: "Celebrations", families: "Our families", rsvp: "Will you join us?", rsvpText: "Your presence will make our day special.", button: "Confirm on WhatsApp", sign: "With love," },
  Superhero: { kicker: "A wedding story begins", open: "Tap to<br>start", together: "Two families. One big day.", count: "Countdown to the big day", events: "The events", families: "The families", rsvp: "Are you in?", rsvpText: "Tell us you are coming and join the celebration.", button: "Count me in", sign: "See you there," },
  "Pop and trending": { kicker: "You are invited", open: "Tap to<br>party", together: "Two families are celebrating", count: "Countdown", events: "The plan", families: "The families", rsvp: "Are you coming?", rsvpText: "Tell us you are coming. We saved you a spot.", button: "Count me in", sign: "See you there," }
};

// The 20 demos. All names, families and venues are made-up sample text.
// ev = events [name, "date, time", venue]; fam = [bride surname, groom surname, groom's city (optional)]
// gf = Google Fonts used by the design; petals = falling or rising symbols; fx "rise" floats them upwards.
const RAW = [
  // ---- Traditional
  { id: "rose", name: "Rose Muhurtham", cat: "Traditional", desc: "Plum and gold with drifting blossoms.", gf: ["Great+Vibes"], petals: ["🌸","🍃","🌺"],
    a: "Priya", b: "Arun", blessing: "With the blessings of the Almighty", line: "request the pleasure of your company at the wedding of their children",
    date: "2027-02-14T10:30", city: "Chennai", fam: ["Raman", "Suresh", "Coimbatore"],
    ev: [["Mehendi","13 Feb 2027, 5:00 PM","Sample Rose Hall"],["Muhurtham","14 Feb 2027, 10:30 AM","Sample Kalyana Mandapam"],["Reception","14 Feb 2027, 7:00 PM","Sample Grand Hall"]] },
  { id: "marigold", name: "Marigold Temple", cat: "Traditional", desc: "Bright turmeric and kumkum with falling marigolds.", gf: ["Great+Vibes"], petals: ["🌼","🍃","🏵️"],
    a: "Karthik", b: "Divya", blessing: "With the blessings of our elders", line: "warmly invite you and your family to the wedding of their children",
    date: "2027-05-09T07:30", city: "Madurai", fam: ["Murugan", "Selvam", "Trichy"],
    ev: [["Nichayathartham","8 May 2027, 6:00 PM","Sample Mini Hall"],["Muhurtham","9 May 2027, 7:30 AM","Sample Kalyana Mandapam"]] },
  { id: "kasavu", name: "Kerala Kasavu", cat: "Traditional", desc: "Cream and gold with a green kasavu border and lamp light.", gf: ["Playfair+Display:ital,wght@1,500"], petals: ["❀","✿","·"], emblem: "🪔",
    a: "Anjali", b: "Vishnu", blessing: "With the blessings of God and our elders", line: "invite you to the wedding of their children",
    date: "2027-08-22T09:30", city: "Kochi", fam: ["Nair", "Menon", "Thrissur"],
    ev: [["Engagement","21 Aug 2027, 5:00 PM","Sample Community Hall"],["Muhurtham","22 Aug 2027, 9:30 AM","Sample Temple Auditorium"],["Reception","22 Aug 2027, 6:30 PM","Sample Convention Centre"]] },
  { id: "banarasi", name: "Royal Banarasi", cat: "Traditional", desc: "Deep red silk with a gold zari lattice and a double frame.", gf: ["Cinzel:wght@700","Cormorant+Garamond:wght@500;600"], petals: ["✦","❖","·"],
    a: "Aditya", b: "Kavya", blessing: "Shri Ganeshaya Namah", line: "invite you to celebrate the wedding of their children",
    date: "2027-11-21T19:00", city: "Lucknow", fam: ["Sharma", "Verma", "Kanpur"],
    ev: [["Haldi","20 Nov 2027, 10:00 AM","Sample Haveli Lawn"],["Sangeet","20 Nov 2027, 7:00 PM","Sample Palace Hall"],["Pheras","21 Nov 2027, 7:00 PM","Sample Palace Hall"],["Reception","22 Nov 2027, 8:00 PM","Sample Grand Ballroom"]] },
  // ---- Muslim
  { id: "nikah", name: "Emerald Nikah", cat: "Muslim", desc: "Emerald and gold with Bismillah and soft starlight.", gf: ["Great+Vibes","Amiri"], petals: ["✦","✧","⋆"],
    blessing: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", arabic: true, a: "Ayaan", b: "Zoya", line: "request your presence and duas at the Nikah of their children",
    date: "2027-01-22T11:00", city: "Vellore", fam: ["Rahman", "Kareem", "Chennai"],
    ev: [["Nikah","22 Jan 2027, 11:00 AM","Sample Mahal"],["Walima","23 Jan 2027, 12:30 PM","Sample Banquet Hall"]] },
  { id: "moonlit", name: "Moonlit Nikah", cat: "Muslim", desc: "A silver crescent over deep teal, calm and elegant.", gf: ["Amiri:ital@1"], petals: ["✦","✧","·"], emblem: "☪",
    blessing: "بِسْمِ ٱللَّٰهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ", arabic: true, a: "Imran", b: "Sana", line: "request your presence and duas at the Nikah of their children",
    date: "2027-09-10T18:00", city: "Hyderabad", fam: ["Siddiqui", "Hussain", "Bengaluru"],
    ev: [["Nikah","10 Sep 2027, 6:00 PM","Sample Function Hall"],["Walima","11 Sep 2027, 1:00 PM","Sample Banquet Lawn"]] },
  { id: "henna", name: "Henna Garden", cat: "Muslim", desc: "Warm henna tones with mehndi dots and a dotted frame.", gf: ["Kaushan+Script"], petals: ["🍃","✿","❀"],
    a: "Fatima", b: "Zaid", blessing: "Bismillah, with the blessings of Allah", line: "invite you to celebrate the wedding of their children",
    date: "2027-10-15T17:00", city: "Bengaluru", fam: ["Sheikh", "Ansari", "Mysuru"],
    ev: [["Mehndi","14 Oct 2027, 5:00 PM","Sample Garden Hall"],["Nikah","15 Oct 2027, 5:00 PM","Sample Mahal"],["Walima","16 Oct 2027, 1:00 PM","Sample Banquet Hall"]] },
  // ---- Christian
  { id: "blossom", name: "White Blossom", cat: "Christian", desc: "Light blush and ivory, calm and romantic.", gf: ["Great+Vibes"], petals: ["🌸","🤍","🌷"],
    blessing: "Joined together in love and faith", a: "Daniel", b: "Sara", line: "invite you to witness their holy matrimony and celebrate with them",
    date: "2027-03-06T16:00", city: "Bengaluru", fam: ["Joseph", "Thomas", "Kochi"],
    ev: [["Holy Matrimony","6 Mar 2027, 4:00 PM","Sample Chapel"],["Reception","6 Mar 2027, 7:00 PM","Sample Garden Lawn"]] },
  { id: "olive", name: "Olive Grace", cat: "Christian", desc: "Sage green and ivory with olive branches.", gf: ["Cormorant+Garamond:ital,wght@1,600"], petals: ["🍃","·","🌿"], emblem: "✝",
    a: "Joel", b: "Rebecca", blessing: "Love is patient, love is kind", line: "invite you to the church service and celebration of their wedding",
    date: "2027-06-12T11:00", city: "Mangaluru", fam: ["George", "Mathew", "Udupi"],
    ev: [["Church service","12 Jun 2027, 11:00 AM","Sample Parish Church"],["Reception","12 Jun 2027, 6:00 PM","Sample Garden Hall"]] },
  // ---- Modern
  { id: "midnight", name: "Midnight Gold", cat: "Modern", desc: "A navy night sky for a stylish evening celebration.", gf: ["Great+Vibes"], petals: ["✨","·","✦"],
    blessing: "Two hearts, one evening to remember", a: "Rohan", b: "Isha", line: "would love you to join them as they begin their life together",
    date: "2027-04-17T19:00", city: "Hyderabad", fam: ["Mehta", "Kapoor", "Pune"],
    ev: [["Sangeet","16 Apr 2027, 7:00 PM","Sample Sky Lounge"],["Reception","17 Apr 2027, 7:00 PM","Sample Grand Ballroom"]] },
  { id: "boho", name: "Boho Sunset", cat: "Modern", desc: "Soft sunset arcs in sand, sage and rose.", gf: ["Dancing+Script:wght@600"], petals: ["🌾","🍃","·"],
    a: "Maya", b: "Nikhil", blessing: "Under the open sky", line: "invite you to a relaxed wedding celebration by the sea",
    date: "2027-12-05T17:00", city: "Goa", fam: ["Fernandes", "Rao", "Mumbai"],
    ev: [["Welcome dinner","4 Dec 2027, 7:30 PM","Sample Beach Shack"],["Ceremony","5 Dec 2027, 5:00 PM","Sample Seaside Lawn"],["Reception","5 Dec 2027, 8:00 PM","Sample Seaside Lawn"]] },
  { id: "minimal", name: "Pure Minimal", cat: "Modern", desc: "White space, fine lines and one quiet typeface.", gf: ["Italiana"], petals: [],
    a: "Anaya", b: "Kabir", blessing: "Simply, together", line: "invite you to celebrate their wedding",
    date: "2027-11-06T18:00", city: "Mumbai", fam: ["Malhotra", "Khanna", "Delhi"],
    ev: [["Ceremony","6 Nov 2027, 6:00 PM","Sample Art Gallery"],["Dinner","6 Nov 2027, 8:00 PM","Sample Rooftop"]] },
  // ---- Superhero (original comic-hero styles, not connected to any film or comic brand)
  { id: "web", name: "Crimson Web", cat: "Superhero", desc: "Red and navy with a web pattern and bold block lettering.", gf: ["Bebas+Neue","Rajdhani:wght@600"], petals: ["✦","·","•"],
    a: "Rahul", b: "Neha", blessing: "The wedding of the year", line: "invite you to join them as two stories become one",
    date: "2027-07-17T10:00", city: "Mumbai", fam: ["Joshi", "Patil", "Pune"],
    ev: [["Engagement","16 Jul 2027, 6:00 PM","Sample City Hall"],["Wedding","17 Jul 2027, 10:00 AM","Sample Grand Hall"],["Reception","17 Jul 2027, 7:00 PM","Sample Skyline Lounge"]] },
  { id: "armor", name: "Gold Armor", cat: "Superhero", desc: "Red and gold with a glowing tech grid and rising sparks.", gf: ["Orbitron:wght@700","Rajdhani:wght@600"], petals: ["✦","•","·"], fx: "rise",
    a: "Vikram", b: "Tanvi", blessing: "Powered by love", line: "invite you to the launch of their life together",
    date: "2027-08-14T11:00", city: "Pune", fam: ["Kulkarni", "Deshmukh", "Nagpur"],
    ev: [["Engagement","13 Aug 2027, 6:00 PM","Sample Tech Park Hall"],["Wedding","14 Aug 2027, 11:00 AM","Sample Convention Centre"],["Reception","14 Aug 2027, 7:30 PM","Sample Convention Centre"]] },
  { id: "thunder", name: "Thunder Storm", cat: "Superhero", desc: "Indigo night with electric blue lightning and a storm flash.", gf: ["Cinzel:wght@700","Cormorant+Garamond:wght@600"], petals: ["⚡","✦","·"], emblem: "⚡",
    a: "Arjun", b: "Nandini", blessing: "A bond stronger than thunder", line: "invite you to witness the wedding of their children",
    date: "2027-09-25T19:00", city: "Delhi", fam: ["Singh", "Chauhan", "Jaipur"],
    ev: [["Sangeet","24 Sep 2027, 7:00 PM","Sample Royal Lawns"],["Wedding","25 Sep 2027, 7:00 PM","Sample Royal Lawns"]] },
  { id: "jade", name: "Jade Giant", cat: "Superhero", desc: "Deep green and violet with heavy, powerful lettering.", gf: ["Anton","Rajdhani:wght@600"], petals: ["◆","✦","•"],
    a: "Rakesh", b: "Pooja", blessing: "Big hearts, bigger celebration", line: "invite you and your family to their wedding",
    date: "2027-10-02T16:00", city: "Hyderabad", fam: ["Reddy", "Naidu", "Vizag"],
    ev: [["Haldi","1 Oct 2027, 10:00 AM","Sample Farm House"],["Wedding","2 Oct 2027, 4:00 PM","Sample Convention Hall"],["Reception","2 Oct 2027, 8:00 PM","Sample Convention Hall"]] },
  { id: "night", name: "Night Guardian", cat: "Superhero", desc: "Black and yellow with a city skyline and a searchlight.", gf: ["Oswald:wght@600","Rajdhani:wght@600"], petals: ["·","•"],
    a: "Sameer", b: "Aisha", blessing: "Some nights are made to remember", line: "invite you to an evening wedding in the city",
    date: "2027-11-13T20:00", city: "Mumbai", fam: ["Khan", "Qureshi", "Thane"],
    ev: [["Cocktail night","12 Nov 2027, 8:00 PM","Sample Rooftop Club"],["Wedding","13 Nov 2027, 8:00 PM","Sample Grand Hotel"]] },
  { id: "cosmic", name: "Cosmic Galaxy", cat: "Superhero", desc: "A purple and pink nebula with a field of stars.", gf: ["Audiowide","Rajdhani:wght@600"], petals: ["✦","✧","★"],
    a: "Aarav", b: "Meera", blessing: "Written in the stars", line: "invite you to celebrate a love that is out of this world",
    date: "2027-12-18T18:00", city: "Bengaluru", fam: ["Iyer", "Pillai", "Kochi"],
    ev: [["Sangeet","17 Dec 2027, 7:00 PM","Sample Star Hall"],["Wedding","18 Dec 2027, 6:00 PM","Sample Convention Centre"],["Reception","18 Dec 2027, 8:30 PM","Sample Convention Centre"]] },
  // ---- Pop and trending
  { id: "comic", name: "Comic Pop", cat: "Pop and trending", desc: "A comic strip with halftone dots, bold outlines and bright colour.", gf: ["Bangers","Comic+Neue:wght@700"], petals: ["★","✸","✦"],
    a: "Dev", b: "Riya", blessing: "Issue number one: our wedding!", line: "invite you to the most colourful day of their story",
    date: "2027-03-20T17:00", city: "Chandigarh", fam: ["Gill", "Bedi", "Ludhiana"],
    ev: [["Mehendi","19 Mar 2027, 4:00 PM","Sample Garden Hall"],["Wedding","20 Mar 2027, 5:00 PM","Sample Banquet Lawn"],["After party","20 Mar 2027, 9:00 PM","Sample Lounge"]] },
  { id: "neon", name: "Neon Night", cat: "Pop and trending", desc: "Glowing pink and cyan lights over a night-city grid.", gf: ["Righteous","Rajdhani:wght@600"], petals: ["✦","•","·"], fx: "rise",
    a: "Zara", b: "Kian", blessing: "Lights on, love on", line: "invite you to a night of music, lights and celebration",
    date: "2027-02-27T21:00", city: "Gurugram", fam: ["Bhatia", "Oberoi", "Delhi"],
    ev: [["Cocktail night","26 Feb 2027, 9:00 PM","Sample Club House"],["Reception","27 Feb 2027, 9:00 PM","Sample Sky Deck"]] }
];

const DEMOS = RAW.map(o => ({
  ...o,
  events: o.ev.map(e => [...e, o.city]),
  families: [["Bride's family", "Mr. and Mrs. " + o.fam[0], o.city], ["Groom's family", "Mr. and Mrs. " + o.fam[1], o.fam[2] || o.city]]
}));

// Shared helpers
const copyFor = d => ({ ...COPY.def, ...(COPY[d.cat] || {}) });
const demoOptions = (selected = "") => `<option>Not sure yet</option>` + CATS.map(([c]) => `<optgroup label="${c}">${DEMOS.filter(d => d.cat === c).map(d => `<option${d.name === selected ? " selected" : ""}>${d.name}</option>`).join("")}</optgroup>`).join("") + `<option>A custom design</option>`;
function loadFonts(specs) {
  const list = [...new Set(specs)];
  if (!list.length) return;
  const l = document.createElement("link");
  l.rel = "stylesheet";
  l.href = "https://fonts.googleapis.com/css2?" + list.map(s => "family=" + s).join("&") + "&display=swap";
  document.head.appendChild(l);
}
