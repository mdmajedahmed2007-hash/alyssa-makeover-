export const SALON = {
  name: "Alyssa Makeover",
  tagline: "A Luxury Beauty Salon",
  phoneDisplay: "01824-337888",
  phoneIntl: "+8801824337888",
  whatsapp: "8801824337888",
  email: "alyssamakeove.contract@gmail.com",
  addressBn: "৬৩/১ ওয়েস্ট মালিবাগ, ডিআইটি রোড, ঢাকা ১২১৭",
  addressEn: "63/1 West Malibagh, DIT Road, Dhaka 1217",
  facebook: "https://www.facebook.com/p/Alyssa-makeover-100040299830047/",
  messenger: "https://m.me/100040299830047",
  maps: "https://www.google.com/maps/search/?api=1&query=63%2F1+West+Malibagh+DIT+Road+Dhaka+1217",
  followers: "33K",
};

export type Service = {
  slug: string;
  nameBn: string;
  nameEn: string;
  image: string;
  tag: string;
  short: string;
  detail: string[];
  includes: string[];
  priceNote: string;
};

export const SERVICES: Service[] = [
  {
    slug: "bridal-makeover",
    nameBn: "ব্রাইডাল মেকওভার",
    nameEn: "Bridal Makeover",
    image: "/images/red-bride.webp",
    tag: "Wedding",
    short: "মুসলিম কাবিন, সফট ও গ্ল্যাম — আপনার বিশেষ দিনের সিগনেচার ব্রাইডাল লুক।",
    detail: [
      "কাবিনের দিনের জন্য সফট থেকে গ্ল্যাম — যেমন লুক চান, তেমনই সাজানো হয়। মেকআপের সঙ্গে হেয়ার স্টাইলিং ও শাড়ি ড্রেপিংও একসঙ্গে পাবেন।",
      "তারিখ ধরে রাখতে আগেই কল করে বুক করুন — বিশেষ দিনের স্লট দ্রুত ভরে যায়।",
    ],
    includes: ["ব্রাইডাল মেকআপ (সফট / গ্ল্যাম কাবিন লুক)", "হেয়ার স্টাইলিং", "শাড়ি ড্রেপিং", "হোম সার্ভিসের সুবিধা (আলোচনা সাপেক্ষে)"],
    priceNote: "প্যাকেজের দাম জানতে কল বা ইনবক্স করুন",
  },
  {
    slug: "reception-bridal",
    nameBn: "রিসেপশন ব্রাইডাল",
    nameEn: "Reception Bridal",
    image: "/images/reception-bride.webp",
    tag: "Reception",
    short: "শ্যাম্পেইন-সোনালি গ্লো আর লম্বা কার্ল — রিসেপশনের সন্ধ্যার জন্য রাজকীয় লুক।",
    detail: [
      "রিসেপশনের আলো আর ক্যামেরার কথা ভেবেই এই লুক — উজ্জ্বল বেস, নরম গ্ল্যাম চোখ আর ঢেউখেলানো চুল।",
      "Wedding / Reception প্যাকেজে বুকিং নেওয়া হয়।",
    ],
    includes: ["রিসেপশন ব্রাইডাল মেকআপ", "হেয়ার স্টাইলিং", "শাড়ি / লেহেঙ্গা ড্রেপিং"],
    priceNote: "প্যাকেজের দাম জানতে কল বা ইনবক্স করুন",
  },
  {
    slug: "holud-engagement",
    nameBn: "হলুদ ও এনগেজমেন্ট",
    nameEn: "Holud / Engagement",
    image: "/images/pink-kabin-bride.webp",
    tag: "Holud",
    short: "হলুদের রঙে ফুলের সাজ, এনগেজমেন্টে নরম গ্ল্যাম — উৎসবের প্রতিটি দিনের লুক।",
    detail: [
      "Holud / Engagement প্যাকেজে হলুদ ও আংটি বদলের দিনের সাজ একসঙ্গে পরিকল্পনা করা যায়।",
      "মেহেন্দি আর্টও একই জায়গায় পাবেন, আলাদা করে ছুটতে হবে না।",
    ],
    includes: ["হলুদ / এনগেজমেন্ট মেকআপ", "হেয়ার স্টাইলিং", "মেহেন্দি আর্ট (চাইলে)"],
    priceNote: "প্যাকেজের দাম জানতে কল বা ইনবক্স করুন",
  },
  {
    slug: "akdh-mehendi",
    nameBn: "আকদ ও মেহেন্দি",
    nameEn: "Akdh / Mehendi",
    image: "/images/pakistani-bride.webp",
    tag: "Akdh",
    short: "আকদের দিনের মার্জিত লুক আর হাতে যত্নে আঁকা মেহেন্দি।",
    detail: [
      "Akdh / Mehendi প্যাকেজে আকদের সাজ আর মেহেন্দি একসঙ্গে বুক করা যায়।",
      "সাদা-সোনালি পাকিস্তানি ধাঁচের লুকসহ নানা স্টাইলে সাজানো হয়।",
    ],
    includes: ["আকদ মেকআপ", "মেহেন্দি আর্ট", "হেয়ার স্টাইলিং"],
    priceNote: "প্যাকেজের দাম জানতে কল বা ইনবক্স করুন",
  },
  {
    slug: "party-makeover",
    nameBn: "পার্টি মেকওভার",
    nameEn: "Party Makeover",
    image: "/images/party-makeover.webp",
    tag: "Party",
    short: "অনুষ্ঠান, দাওয়াত কিংবা ফটোশুট — পার্টি লুকে ঝলমলে উপস্থিতি।",
    detail: [
      "পার্টি মেকওভার ৳২,৫০০–৬,০০০ (পেজে প্রকাশিত অফার অনুযায়ী ১০–২৫% ছাড়, সীমিত স্লট)। সিম্পল লুক ও ফেস+নেক মেকআপও করা হয়।",
      "অফার ও স্লট যাচাই করতে কল করুন।",
    ],
    includes: ["পার্টি মেকআপ", "সিম্পল লুক / ফেস+নেক মেকআপ", "হেয়ার স্টাইলিং (চাইলে)"],
    priceNote: "৳২,৫০০–৬,০০০ · অফারে ১০–২৫% ছাড় (সীমিত স্লট)",
  },
  {
    slug: "hair-services",
    nameBn: "হেয়ার সার্ভিস",
    nameEn: "Hair Services",
    image: "/images/artist-bride.webp",
    tag: "Hair Studio",
    short: "হেয়ার কালারসহ চুলের সব সার্ভিস — বোটক্স, কেরাটিন, ডিপ শাইন ট্রিটমেন্ট।",
    detail: [
      "পেজের ভাষায় — “hair e sokol service deya hoy”। হেয়ার কালার, Hair Botox (৳৩,০০০ থেকে), কেরাটিন ও ডিপ শাইন ট্রিটমেন্ট করা হয়।",
      "হেয়ার ট্রিটমেন্ট অফারে ৳৩,০০০–৬,০০০ (পেজে প্রকাশিত)।",
    ],
    includes: ["হেয়ার কালার", "Hair Botox — ৳৩,০০০ থেকে", "কেরাটিন ট্রিটমেন্ট", "ডিপ শাইন ট্রিটমেন্ট"],
    priceNote: "ট্রিটমেন্ট ৳৩,০০০–৬,০০০ (অফার অনুযায়ী)",
  },
  {
    slug: "facial",
    nameBn: "ফেসিয়াল",
    nameEn: "Facial & BB Glow",
    image: "/images/cover-bride.webp",
    tag: "Skin",
    short: "বিয়ের আগের গ্লো কিংবা নিয়মিত যত্ন — ফেসিয়াল ও BB গ্লো ফেসিয়াল।",
    detail: [
      "সাধারণ ফেসিয়ালের পাশাপাশি BB গ্লো ফেসিয়াল করা হয় — পেজে প্রকাশিত অফারে ১,২০০।",
      "ব্রাইডাল বুকিংয়ের আগে ফেসিয়ালের সময় ঠিক করে নিতে কল করুন।",
    ],
    includes: ["ফেসিয়াল", "BB গ্লো ফেসিয়াল — অফারে ১,২০০"],
    priceNote: "BB গ্লো ফেসিয়াল অফারে ১,২০০",
  },
  {
    slug: "mehendi",
    nameBn: "মেহেন্দি আর্ট",
    nameEn: "Mehendi Art",
    image: "/images/hindu-bride.webp",
    tag: "Mehendi",
    short: "হলুদ, মেহেন্দি সন্ধ্যা কিংবা বিয়ের দিন — হাতে নিখুঁত মেহেন্দির নকশা।",
    detail: [
      "মেহেন্দি আর্ট স্যালনেই করা হয় — হলুদ বা আকদের প্যাকেজের সঙ্গে একসঙ্গে বুক করা যায়।",
    ],
    includes: ["মেহেন্দি আর্ট", "হলুদ / আকদ প্যাকেজের সঙ্গে বুকিং"],
    priceNote: "দাম জানতে কল বা ইনবক্স করুন",
  },
];

export const PACKAGES = [
  {
    nameEn: "Wedding / Reception",
    nameBn: "ওয়েডিং ও রিসেপশন প্যাকেজ",
    image: "/images/reception-bride.webp",
    text: "বিয়ের দিন আর রিসেপশনের সন্ধ্যা — দুই দিনের সাজ এক প্যাকেজে। মেকআপ, হেয়ার ও ড্রেপিংসহ।",
  },
  {
    nameEn: "Holud / Engagement",
    nameBn: "হলুদ ও এনগেজমেন্ট প্যাকেজ",
    image: "/images/pink-kabin-bride.webp",
    text: "হলুদের রঙিন সাজ থেকে এনগেজমেন্টের নরম গ্ল্যাম — উৎসবের শুরুটা হোক নিশ্চিন্তে।",
  },
  {
    nameEn: "Akdh / Mehendi",
    nameBn: "আকদ ও মেহেন্দি প্যাকেজ",
    image: "/images/pakistani-bride.webp",
    text: "আকদের মার্জিত লুক আর মেহেন্দি আর্ট একসঙ্গে — এক বুকিংয়েই দুই কাজ।",
  },
];

export const LOOKS = [
  { image: "/images/red-bride.webp", titleBn: "লাল ব্রাইডাল", titleEn: "Traditional Red Bride" },
  { image: "/images/pink-kabin-bride.webp", titleBn: "গোলাপি কাবিন লুক", titleEn: "Pink Kabin Bride" },
  { image: "/images/reception-bride.webp", titleBn: "রিসেপশন গ্ল্যাম", titleEn: "Reception Glam" },
  { image: "/images/pakistani-bride.webp", titleBn: "পাকিস্তানি লুক", titleEn: "Pakistani Look" },
  { image: "/images/hindu-bride.webp", titleBn: "হিন্দু ব্রাইডাল", titleEn: "Hindu Bridal · Mukut" },
  { image: "/images/buddhist-bride.webp", titleBn: "বৌদ্ধ ব্রাইডাল", titleEn: "Buddhist Bridal · Mukut" },
];

export const GALLERY = [
  { image: "/images/cover-bride.webp", caption: "শ্যাম্পেইন ব্রাইডাল লুক" },
  { image: "/images/red-bride.webp", caption: "লাল ব্রাইডাল" },
  { image: "/images/reception-bride.webp", caption: "রিসেপশন ব্রাইড" },
  { image: "/images/pink-kabin-bride.webp", caption: "গোলাপি কাবিন ব্রাইড" },
  { image: "/images/hindu-bride.webp", caption: "হিন্দু ব্রাইডাল" },
  { image: "/images/party-makeover.webp", caption: "পার্টি মেকওভার" },
  { image: "/images/pakistani-bride.webp", caption: "পাকিস্তানি লুক" },
  { image: "/images/buddhist-bride.webp", caption: "বৌদ্ধ ব্রাইডাল" },
  { image: "/images/artist-bride.webp", caption: "সাজের মুহূর্তে" },
];

export const REELS = [
  { url: "https://www.facebook.com/reel/1852555985676216", titleBn: "গোলাপি কাবিন ব্রাইড", image: "/images/pink-kabin-bride.webp" },
  { url: "https://www.facebook.com/reel/2606783999809158", titleBn: "মেকআপ ও ফেসিয়ালের কাজ", image: "/images/artist-bride.webp" },
  { url: "https://www.facebook.com/reel/1910592493427590", titleBn: "শ্যাম্পেইন ব্রাইডাল লুক", image: "/images/cover-bride.webp" },
  { url: "https://www.facebook.com/reel/2954534868240542", titleBn: "মেহেন্দি ও গাঁদা ফুলের সাজ", image: "/images/hindu-bride.webp" },
  { url: "https://www.facebook.com/reel/1541445321139708", titleBn: "কমলা হিজাব ব্রাইড", image: "/images/red-bride.webp" },
  { url: "https://www.facebook.com/reel/1169325425462898", titleBn: "লাল শাড়িতে হেয়ার স্টাইলিং", image: "/images/reception-bride.webp" },
];

export const PRICE_BOARD = [
  { name: "পার্টি মেকওভার", price: "৳২,৫০০–৬,০০০", note: "অফারে ১০–২৫% ছাড় · সীমিত স্লট" },
  { name: "হেয়ার ট্রিটমেন্ট", price: "৳৩,০০০–৬,০০০", note: "পেজে প্রকাশিত অফার অনুযায়ী" },
  { name: "Hair Botox", price: "৳৩,০০০ থেকে", note: "চুলের যত্নে" },
  { name: "BB গ্লো ফেসিয়াল", price: "১,২০০", note: "অফার প্রাইস (পেজে প্রকাশিত)" },
  { name: "ব্রাইডাল প্যাকেজ", price: "কল করুন", note: "তারিখ অনুযায়ী দাম জানানো হয়" },
];

export const FAQS = [
  {
    q: "বুকিং কীভাবে করব?",
    a: "কল করুন 01824-337888 নম্বরে, অথবা এই সাইটের বুকিং ফর্ম পূরণ করুন — তথ্যসহ WhatsApp-এ মেসেজ তৈরি হয়ে যাবে। Facebook পেজে ইনবক্সও করতে পারেন।",
  },
  {
    q: "স্যালনটি কোথায়?",
    a: "৬৩/১ ওয়েস্ট মালিবাগ, ডিআইটি রোড, ঢাকা ১২১৭।",
  },
  {
    q: "ব্রাইডাল প্যাকেজের দাম কত?",
    a: "প্যাকেজের দাম পেজে প্রকাশ করা হয় না — তারিখ ও লুক অনুযায়ী কল বা ইনবক্সে জানানো হয়। পার্টি মেকওভার ৳২,৫০০–৬,০০০ (অফারে ছাড়সহ)।",
  },
  {
    q: "হোম সার্ভিস পাওয়া যায় কি?",
    a: "হ্যাঁ, হোম সার্ভিসের সুবিধা আছে। আপনার তারিখ ও ঠিকানা জানিয়ে কল করে বিস্তারিত জেনে নিন।",
  },
  {
    q: "কোন কোন ধর্মের ব্রাইডাল লুক করা হয়?",
    a: "মুসলিম কাবিন ও রিসেপশন, হিন্দু মুকুট, বৌদ্ধ মুকুট এবং পাকিস্তানি লুক — সব ধাঁচের ব্রাইডাল সাজই করা হয়।",
  },
  {
    q: "চুলের কী কী সার্ভিস আছে?",
    a: "হেয়ার কালারসহ চুলের সব সার্ভিস — Hair Botox (৳৩,০০০ থেকে), কেরাটিন ও ডিপ শাইন ট্রিটমেন্ট।",
  },
];
