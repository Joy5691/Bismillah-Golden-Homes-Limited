// All site facts live here. Edit, then run: node build.mjs
// [English, বাংলা] pairs are used everywhere.
export const CO = {
  name: ['Bismillah Golden Homes Ltd.', 'বিসমিল্লাহ গোল্ডেন হোমস লিঃ'],
  email: 'bismillahgoldenhomeslt@gmail.com',
  phones: ['01347-584460', '01347-584461', '01347-584488'],
  land: '02224471481',
  wa: '8801727644926', // WhatsApp number, for now
  offices: [
    { id: 'uttara', t: ['Uttara office', 'উত্তরা অফিস'], a: ['House 50 (Lift 4), Road 17, Sector 11, Uttara West, Dhaka 1230', 'বাসা ৫০ (লিফট ৪), রোড ১৭, সেক্টর ১১, উত্তরা পশ্চিম, ঢাকা ১২৩০'], q: 'House 50, Road 17, Sector 11, Uttara, Dhaka 1230', at: [90.3888, 23.8760], s: 'Road 17, Sector 11' },
    { id: 'tongi', t: ['Tongi office', 'টঙ্গী অফিস'], a: ['Ovizan 175/1, Sumon Villa (3rd floor), near Talimul Quran Mosque, College Road, Auchpara, Tongi, Gazipur', 'অভিযান ১৭৫/১, সুমন ভিলা (৩য় তলা), তালিমুল কুরআন মসজিদের পাশে, কলেজ রোড, আউচপাড়া, টঙ্গী, গাজীপুর'], q: 'College Road, Auchpara, Tongi, Gazipur', at: [90.39355, 23.90815], s: 'College Road, Auchpara' }
  ]
};
const std = [
  ['3', ['Bedrooms', 'বেডরুম']], ['3', ['Toilets', 'টয়লেট']], ['2', ['Balconies', 'বারান্দা']],
  ['1', ['Drawing room', 'ড্রয়িং রুম']], ['1', ['Dining room', 'ডাইনিং রুম']], ['1', ['Kitchen', 'কিচেন']]
];
export const PROJECTS = [
  { id: 'momela-tower', k: 'momela', v: [["The rooftop and pergola","ছাদ ও পারগোলা"],["Planted corner balconies","গাছে সাজানো কোণের বারান্দা"],["The entrance at dusk","সন্ধ্যায় প্রবেশপথ"]], img: 'momela-1', img2: 'momela-2', type: 'flat', status: 'open', sft: 1630, ratio: '545/716',
    n: ['Momela Tower', 'মোমেলা টাওয়ার'], loc: ['Ranabhola, Road 7, Uttara, Dhaka', 'রানাভোলা, রোড ৭, উত্তরা, ঢাকা'], area: 'uttara',
    tag: ['Flats for sale', 'ফ্ল্যাট বিক্রয় চলছে'],
    d: ['White walls, deep balconies and a roof made for evenings. Four balcony bays face the road, climbing plants hang from the pergola, and the rooftop has tables, umbrellas and a garden.', 'সাদা দেয়াল, গভীর বারান্দা আর বিকেল কাটানোর মতো একটি ছাদ। রাস্তামুখী চার সারি বারান্দা, পারগোলা থেকে নেমে আসা লতা, আর ছাদে বসার জায়গা, ছাতা ও বাগান।'],
    f: std, x: [['Rooftop garden with seating', 'বসার জায়গাসহ ছাদবাগান'], ['Planted balconies', 'সবুজে সাজানো বারান্দা'], ['Gated entrance', 'গেটসহ প্রবেশপথ'], ['Road-facing front', 'রাস্তামুখী সম্মুখভাগ']], floors: 9 },
  { id: 'rose-tower', k: 'rose', v: [["Corner balconies","কোণের বারান্দা"],["The terracotta bay","পোড়ামাটি রঙের অংশ"],["Shops at street level","নিচতলার দোকান"]], img: 'rose', type: 'share', status: 'open', sft: 1279, ratio: '480/640',
    n: ['Bismillah Rose Tower', 'বিসমিল্লাহ রোজ টাওয়ার'], loc: ['Abdullahpur Road (Chanpara Bhuiyan Bari)', 'আব্দুল্লাহপুর রোড (চাঁনপাড়া ভূঁইয়া বাড়ী)'], area: 'abdullahpur',
    tag: ['Limited land shares', 'স্বল্প সংখ্যক জমির শেয়ার'],
    d: ['A corner tower in white, sand and terracotta with shops at street level. Land shares are limited, and each one leads to a flat of about 1,279 sft.', 'সাদা, বালি আর পোড়ামাটি রঙের কর্নার টাওয়ার, নিচতলায় দোকান। জমির শেয়ার সীমিত, প্রতিটি শেয়ারে প্রায় ১২৭৯ বর্গফুটের ফ্ল্যাট।'],
    f: std, x: [['Shops on the ground floor', 'নিচতলায় দোকান'], ['Corner plot', 'কর্নার প্লট'], ['Rooftop pergola', 'ছাদে পারগোলা']], floors: 9 },
  { id: 'famous-tower', k: 'famous', v: [["Looking up from the street","রাস্তা থেকে উপরে তাকালে"],["The balcony corner","বারান্দার কোণ"],["The crown and pergola","উপরের অংশ ও পারগোলা"]], img: 'famous', type: 'share', status: 'open', sft: 1200, ratio: '482/640',
    n: ['Bismillah Famous Tower', 'বিসমিল্লাহ ফেমাস টাওয়ার'], loc: ['Muktarbari Road, beside Al-Madina Mosque', 'মুক্তারবাড়ী রোড (আল-মদিনা মসজিদ সংলগ্ন)'], area: 'muktarbari',
    tag: ['Limited land shares', 'স্বল্প সংখ্যক জমির শেয়ার'],
    d: ['Next door to Al-Madina Mosque on Muktarbari Road. A slim tower with balconies on both corners and flats of about 1,200 sft.', 'মুক্তারবাড়ী রোডে আল-মদিনা মসজিদের ঠিক পাশে। দুই কোণেই বারান্দাসহ স্লিম টাওয়ার, প্রতিটি ফ্ল্যাট প্রায় ১২০০ বর্গফুট।'],
    f: std, x: [['Beside Al-Madina Mosque', 'আল-মদিনা মসজিদ সংলগ্ন'], ['Balconies on both corners', 'দুই কোণে বারান্দা'], ['Boundary wall and gate', 'সীমানা প্রাচীর ও গেট']], floors: 10 },
  { id: 'apon-tower', k: 'apon', v: [["Glass balconies on brick","ইটের গায়ে কাচের বারান্দা"],["The full brick front","ইটের পুরো সম্মুখভাগ"],["The roof at dusk","সন্ধ্যায় ছাদ"]], img: 'apon', type: 'share', status: 'open', sft: 1350, ratio: '480/628',
    n: ['Bismillah Apon Tower', 'বিসমিল্লাহ আপন টাওয়ার'], loc: ['Abdullahpur Road (Masterpara Bazar)', 'আব্দুল্লাহপুর রোড (মাস্টারপাড়া বাজার)'], area: 'abdullahpur',
    tag: ['Limited land shares', 'স্বল্প সংখ্যক জমির শেয়ার'],
    d: ['The largest of the open projects, in terracotta brick by Masterpara Bazar. Three lifts and two staircases serve flats of about 1,350 sft.', 'মাস্টারপাড়া বাজারের পাশে পোড়ামাটি ইটের রঙে আমাদের বড় প্রকল্প। তিনটি লিফট, দুটি সিঁড়ি, প্রতিটি ফ্ল্যাট প্রায় ১৩৫০ বর্গফুট।'],
    f: [...std, ['3', ['Lifts', 'লিফট']], ['2', ['Staircases', 'সিঁড়ি']]], x: [['Three lifts', 'তিনটি লিফট'], ['Two staircases', 'দুটি সিঁড়ি'], ['Beside Masterpara Bazar', 'মাস্টারপাড়া বাজারের পাশে'], ['Shops on the ground floor', 'নিচতলায় দোকান']], floors: 11 }
];
export const PAST = [
  { img: 'twin', s: 'ongoing', n: ['Bismillah Twin Tower', 'বিসমিল্লাহ টুইন টাওয়ার'], loc: ['Tongi, Gazipur', 'টঙ্গী, গাজীপুর'] },
  { img: 'view', s: 'done', n: ['Bismillah View', 'বিসমিল্লাহ ভিউ'], loc: ['Auchpara, Tongi, Gazipur', 'আউচপাড়া, টঙ্গী, গাজীপুর'] },
  { img: 'tower', s: 'done', n: ['Bismillah Tower', 'বিসমিল্লাহ টাওয়ার'], loc: ['Auchpara, Tongi, Gazipur', 'আউচপাড়া, টঙ্গী, গাজীপুর'] },
  { img: 'garden', s: 'done', n: ['Bismillah Garden', 'বিসমিল্লাহ গার্ডেন'], loc: ['Mirpur, Dhaka', 'মিরপুর, ঢাকা'] },
  { img: 'palace', s: 'done', n: ['Bismillah Palace', 'বিসমিল্লাহ প্যালেস'], loc: ['Auchpara, Tongi, Gazipur', 'আউচপাড়া, টঙ্গী, গাজীপুর'] }
];
export const STEPS = [
  [['Visit the plot', 'প্লট দেখুন'], ['Stand on the land, meet the team and see who the other owners are.', 'জমিতে দাঁড়িয়ে দেখুন, টিমের সাথে কথা বলুন, অন্য মালিকদের সম্পর্কে জানুন।']],
  [['Check the papers', 'কাগজপত্র যাচাই করুন'], ['Deed, khatian, mutation and tax receipts. Take copies to your own lawyer.', 'দলিল, খতিয়ান, নামজারি ও খাজনার রসিদ। কপি নিয়ে নিজের উকিলকে দেখান।']],
  [['Book your share', 'শেয়ার বুকিং দিন'], ['Pay the booking money and get a printed receipt with your share number.', 'বুকিং মানি দিন, শেয়ার নম্বরসহ ছাপা রসিদ নিন।']],
  [['Register it', 'রেজিস্ট্রি করুন'], ['Your share of the land is registered in your own name.', 'জমির শেয়ার আপনার নিজের নামে রেজিস্ট্রি হবে।']],
  [['Follow the build', 'নির্মাণ দেখুন'], ['Pay in stages and visit the site as each floor goes up.', 'ধাপে ধাপে কিস্তি দিন, সাইটে এসে প্রতিটি তলার কাজ দেখুন।']],
  [['Take the keys', 'চাবি বুঝে নিন'], ['Your land share is now a finished flat with your name on it.', 'আপনার জমির শেয়ার এখন আপনার নামে একটি তৈরি ফ্ল্যাট।']]
];
export const FAQ = [
  [['What is a land share?', 'জমির শেয়ার কী?'], ['Several families buy one plot together. Each family owns a registered portion of the land, the building is then constructed on it, and each portion becomes a flat.', 'কয়েকটি পরিবার মিলে একটি প্লট কেনে। প্রত্যেকের নামে জমির নির্দিষ্ট অংশ রেজিস্ট্রি হয়, তারপর সেই জমিতে ভবন ওঠে এবং প্রতিটি অংশ একটি ফ্ল্যাটে পরিণত হয়।']],
  [['How is it different from buying a finished flat?', 'তৈরি ফ্ল্যাট কেনার সাথে পার্থক্য কী?'], ['You come in earlier, at the land stage, and pay as the building goes up. With a ready flat you pay more at once and move in sooner.', 'আপনি শুরুতেই, জমির পর্যায়ে যুক্ত হন এবং নির্মাণের সাথে সাথে টাকা দেন। তৈরি ফ্ল্যাটে একসাথে বেশি টাকা লাগে, তবে দ্রুত ওঠা যায়।']],
  [['Which papers should I check first?', 'আগে কোন কাগজ দেখব?'], ['Start with the title deed and its earlier deeds, the CS, SA, RS and BS khatian, mutation, up-to-date land tax receipts and the approved building plan. Ask a lawyer to confirm them.', 'মূল দলিল ও বায়া দলিল, সিএস, এসএ, আরএস ও বিএস খতিয়ান, নামজারি, হালনাগাদ খাজনার রসিদ এবং অনুমোদিত নকশা। একজন উকিল দিয়ে যাচাই করান।']],
  [['Can I pay in instalments?', 'কিস্তিতে দেওয়া যাবে?'], ['Yes. The number of instalments depends on the project. Use the calculator on this page to try a schedule, then ask our office for the real one.', 'হ্যাঁ। কিস্তির সংখ্যা প্রকল্পভেদে আলাদা। এই পাতার ক্যালকুলেটরে একটি হিসাব দেখে নিন, তারপর অফিস থেকে চূড়ান্ত হিসাব নিন।']],
  [['Can I visit on a Friday?', 'শুক্রবার দেখতে আসা যাবে?'], ['Book a time on the contact page and we will confirm it by phone.', 'যোগাযোগ পাতায় সময় দিন, আমরা ফোনে নিশ্চিত করব।']]
];
export const NEWS = [
  { id: 'land-share-explained', shot: 'land-top', t: ['Land shares, explained simply', 'জমির শেয়ার, সহজ ভাষায়'], s: ['How one plot becomes many homes, and what you own at each stage.', 'একটি প্লট কীভাবে অনেকগুলো বাড়ি হয়, আর প্রতিটি ধাপে আপনার মালিকানা কী।'],
    b: [[['One plot, many owners', 'এক প্লট, অনেক মালিক'], ['Land in Dhaka is expensive, so few families can buy a whole plot. A land share lets several families buy it together. Each one holds a registered portion that is written in the deed.', 'ঢাকায় জমির দাম বেশি, তাই পুরো প্লট কেনা অনেকের পক্ষেই কঠিন। জমির শেয়ারে কয়েকটি পরিবার একসাথে কেনে। দলিলে প্রত্যেকের অংশ আলাদাভাবে লেখা থাকে।']],
      [['From share to flat', 'শেয়ার থেকে ফ্ল্যাট'], ['Once the shares are sold, the building work starts. Owners pay for construction in stages. When it is finished, each share is matched to a flat.', 'শেয়ার বিক্রি শেষ হলে নির্মাণ শুরু হয়। মালিকরা ধাপে ধাপে নির্মাণ খরচ দেন। কাজ শেষে প্রতিটি শেয়ারের বিপরীতে একটি ফ্ল্যাট বুঝিয়ে দেওয়া হয়।']],
      [['What to ask before you join', 'যোগ দেওয়ার আগে যা জানবেন'], ['How many shares are there? Which flat goes with which share? Who manages the construction money? What happens if one owner pays late? Get the answers in writing.', 'মোট শেয়ার কয়টি? কোন শেয়ারে কোন ফ্ল্যাট? নির্মাণের টাকা কে পরিচালনা করে? কেউ দেরিতে টাকা দিলে কী হবে? উত্তরগুলো লিখিত নিন।']]] },
  { id: 'papers-to-check', shot: 'side', t: ['Seven papers to check before you buy', 'কেনার আগে যে সাতটি কাগজ দেখবেন'], s: ['A short checklist to take to the office and to your lawyer.', 'অফিসে ও উকিলের কাছে নিয়ে যাওয়ার মতো ছোট একটি তালিকা।'],
    b: [[['Ownership', 'মালিকানা'], ['1. The title deed. 2. The chain of earlier deeds (baya dolil). 3. The khatian records: CS, SA, RS and BS. Names, plot numbers and land area should match across all of them.', '১. মূল দলিল। ২. বায়া দলিল। ৩. খতিয়ান: সিএস, এসএ, আরএস ও বিএস। সবগুলোতে নাম, দাগ নম্বর ও জমির পরিমাণ মিলতে হবে।']],
      [['Current status', 'বর্তমান অবস্থা'], ['4. Mutation (namjari) in the present owner’s name. 5. Land tax receipts up to the current year. 6. A search at the sub-registry office for any mortgage or dispute.', '৪. বর্তমান মালিকের নামে নামজারি। ৫. চলতি বছর পর্যন্ত খাজনার রসিদ। ৬. বন্ধক বা মামলা আছে কি না, সাব-রেজিস্ট্রি অফিসে তল্লাশি।']],
      [['Permission to build', 'নির্মাণের অনুমতি'], ['7. The approved building plan. Check that the number of floors on the plan matches what you are being sold. This list is general guidance, so ask a lawyer about your own case.', '৭. অনুমোদিত নকশা। নকশার তলার সংখ্যা আর বিক্রির কথার সাথে মিল আছে কি না দেখুন। এটি সাধারণ নির্দেশনা, নিজের ক্ষেত্রে উকিলের পরামর্শ নিন।']]] },
  { id: 'reading-a-floor-plan', shot: 'plan', t: ['How to read a floor plan', 'ফ্লোর প্ল্যান কীভাবে পড়বেন'], s: ['Where the light comes from, where the sofa goes, and what “sft” includes.', 'আলো কোন দিক থেকে আসে, সোফা কোথায় বসবে, আর “বর্গফুট” মানে কী।'],
    b: [[['Find north first', 'আগে উত্তর দিক খুঁজুন'], ['South-facing rooms get more breeze for most of the year in Dhaka. West-facing bedrooms warm up in the afternoon. Mark the directions on the plan before you look at anything else.', 'ঢাকায় বছরের বেশিরভাগ সময় দক্ষিণমুখী ঘরে বাতাস বেশি। পশ্চিমমুখী ঘর বিকেলে গরম হয়। প্ল্যানে আগে দিক চিহ্নিত করুন।']],
      [['Ask what the size includes', 'মাপের মধ্যে কী আছে জানুন'], ['The advertised size often includes a portion of the stairs, lift and lobby. Ask for the carpet area, which is the floor you can actually walk on.', 'বিজ্ঞাপনের মাপে প্রায়ই সিঁড়ি, লিফট ও লবির অংশ থাকে। কার্পেট এরিয়া জেনে নিন, অর্থাৎ যে মেঝেতে আপনি সত্যিই হাঁটবেন।']],
      [['Place your own furniture', 'নিজের আসবাব বসিয়ে দেখুন'], ['Measure your bed, wardrobe and dining table. Draw them on the plan at the same scale. Ten minutes with a ruler tells you more than any picture.', 'খাট, আলমারি ও ডাইনিং টেবিল মাপুন। একই স্কেলে প্ল্যানে আঁকুন। দশ মিনিটের এই কাজ যেকোনো ছবির চেয়ে বেশি জানাবে।']]] }
];
