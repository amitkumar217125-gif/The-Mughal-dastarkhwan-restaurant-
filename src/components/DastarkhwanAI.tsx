import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot, Sparkles, MessageCircle, Info, ChevronRight, Award, Utensils, Star, MapPin, Clock, Phone } from 'lucide-react';
import { MENU_ITEMS, RESTAURANT_INFO, MenuItem } from '../data/restaurantData';
import { POPULAR_DISHES, PopularDish } from '../data/popularDishes';
import { MENU_CARDS } from '../data/menuCardsData';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  time: string;
  suggestedDishes?: MenuItem[];
  showCallAction?: boolean;
}

interface DastarkhwanAIProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DastarkhwanAI: React.FC<DastarkhwanAIProps> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'assistant',
      text: `Aadab! Main The Mughal's Dastarkhwan ka official digital guide hoon ("Dastarkhwan AI Guide").\n\nMeri memory mein restaurant ka latest menu, 7 Popular Highlights (signature dishes), 3 Complete Menu Cards (slider photos), verified prices, aur 11,206 diner reviews ka record update kar diya gaya hai.\n\nAap mujhse kisi bhi dish ka price (jaise Galawati Kebab, Mutton Biryani, Chicken Lagan, Kali Mirch Dry), menu card pages, ya timings ke baare mein pooch sakte hain!\n\nGreetings! You can also ask me in English about our authentic Awadhi menu, location, or verified dish prices.`,
      time: '12:30 PM',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Helper to map PopularDish to MenuItem for card display
  const mapPopularToMenuItem = (pop: PopularDish): MenuItem => {
    // Check if matching in MENU_ITEMS
    const existing = MENU_ITEMS.find(
      (m) => m.name.toLowerCase() === pop.name.toLowerCase() || pop.name.toLowerCase().includes(m.name.toLowerCase())
    );
    if (existing) {
      return {
        ...existing,
        price: pop.price,
        image: pop.image || existing.image,
      };
    }
    return {
      id: pop.id,
      code: 'POP',
      name: pop.name,
      category: pop.category as any,
      price: pop.price,
      isVegetarian: pop.isVegetarian,
      description: pop.description,
      image: pop.image,
      isSpecialty: true,
    };
  };

  // Language & Grounded Response Generator
  const generateGroundedResponse = (rawInput: string): { text: string; dishes?: MenuItem[]; showCallAction?: boolean } => {
    const input = rawInput.toLowerCase().trim();

    // Detect if predominantly English or Hindi/Hinglish
    const isEnglishOnly =
      /\b(what|where|when|how much|price of|cost|address|hours|timing|telephone|phone|vegetarian|hello|hi|menu|booking|table|order)\b/i.test(
        input
      ) && !/\b(hai|kya|batao|kaha|kitne|mein|kaise|shukriya|namaste|aadab|chahiye|aur|khas|kaun|kaunsi)\b/i.test(input);

    // 1. Order or Payment queries
    if (
      input.includes('order') ||
      input.includes('pay') ||
      input.includes('swiggy') ||
      input.includes('zomato') ||
      input.includes('delivery') ||
      input.includes('online order')
    ) {
      if (isEnglishOnly) {
        return {
          text: `Please note that this website is a menu showcase. We do not process online orders or payments through this chat. For dining reservations or takeaway inquiries, kindly contact the restaurant directly at ${RESTAURANT_INFO.listedPhone}.`,
          showCallAction: true,
        };
      } else {
        return {
          text: `Dhyaan dein ki yeh website keval menu display hai. Hum chat ya website se online order ya payment accept nahi karte hain. Dining aur takeaway ki jaankari ke liye kripya direct phone karein: ${RESTAURANT_INFO.listedPhone}.`,
          showCallAction: true,
        };
      }
    }

    // 2. Booking / Reservation queries
    if (input.includes('book') || input.includes('reserve') || input.includes('table') || input.includes('seat')) {
      if (isEnglishOnly) {
        return {
          text: `To book a table, simply scroll to the Table Booking section on our website and click "Confirm Booking", or call ${RESTAURANT_INFO.listedPhone}. Reservations are confirmed directly with our front desk.`,
          showCallAction: true,
        };
      } else {
        return {
          text: `Table book karne ke liye aap hamari website par diye gaye Table Booking section mein jaakar "Confirm Booking" button daba sakte hain ya direct phone kar sakte hain: ${RESTAURANT_INFO.listedPhone}.`,
          showCallAction: true,
        };
      }
    }

    // 3. Combined Address & Timings queries
    if (
      (input.includes('address') && (input.includes('time') || input.includes('timing') || input.includes('hour'))) ||
      input.includes('address and timings') ||
      input.includes('address & timings') ||
      input.includes('address aur timing')
    ) {
      if (isEnglishOnly) {
        return {
          text: `📍 The Mughal’s Dastarkhwan Address & Timings:\n\n• Address:\n${RESTAURANT_INFO.address}\n(Landmark: ${RESTAURANT_INFO.landmark}, Lalbagh, Lucknow - ${RESTAURANT_INFO.postalCode})\n\n⏰ Daily Operating Hours:\n12:30 PM to 10:30 PM (Daily, open all 7 days a week)\n• Lunch Service: 12:30 PM onwards\n• Dinner Service: Concludes at 10:30 PM\n\n📞 Direct Telephone:\n${RESTAURANT_INFO.listedPhone}`,
          showCallAction: true,
        };
      } else {
        return {
          text: `📍 The Mughal’s Dastarkhwan Address aur Timings:\n\n• Address:\n${RESTAURANT_INFO.address}\n(Landmark: Novelty Cinema Building ki First Floor, Kaiserbagh, Lalbagh, Lucknow - ${RESTAURANT_INFO.postalCode})\n\n⏰ Daily Operating Hours (Rozana Timings):\n12:30 PM se 10:30 PM tak (Daily, saaton din open)\n• Lunch: Dopahar 12:30 PM onwards\n• Dinner: Raat 10:30 PM tak serve hota hai\n\n📞 Direct Phone:\n${RESTAURANT_INFO.listedPhone}`,
          showCallAction: true,
        };
      }
    }

    // 3b. Address / Location queries
    if (
      input.includes('address') ||
      input.includes('kahan') ||
      input.includes('where') ||
      input.includes('location') ||
      input.includes('kaiserbagh') ||
      input.includes('lalbagh') ||
      input.includes('kaha hai')
    ) {
      if (isEnglishOnly) {
        return {
          text: `The Mughal’s Dastarkhwan is located at:\n📍 Address: ${RESTAURANT_INFO.address}\nLandmark: ${RESTAURANT_INFO.landmark}, Lalbagh, Lucknow, Uttar Pradesh - ${RESTAURANT_INFO.postalCode}.\n\n⏰ Daily Operating Hours:\n12:30 PM to 10:30 PM (Daily, open all 7 days a week)`,
          showCallAction: true,
        };
      } else {
        return {
          text: `The Mughal’s Dastarkhwan ka address yeh hai:\n📍 Address: ${RESTAURANT_INFO.address}\nLandmark: Novelty Cinema Building ki First Floor, Kaiserbagh, Lalbagh, Lucknow - ${RESTAURANT_INFO.postalCode}.\n\n⏰ Daily Operating Hours (Rozana Timings):\n12:30 PM se 10:30 PM tak (Daily, saaton din open).`,
          showCallAction: true,
        };
      }
    }

    // 4. Timings / Hours queries
    if (
      input.includes('time') ||
      input.includes('timing') ||
      input.includes('hour') ||
      input.includes('open') ||
      input.includes('close') ||
      input.includes('kab tak') ||
      input.includes('kab khulta') ||
      input.includes('kab band')
    ) {
      if (isEnglishOnly) {
        return {
          text: `The Mughal’s Dastarkhwan Daily Operating Hours:\n⏰ 12:30 PM to 10:30 PM (Daily, open all 7 days a week)\n• Lunch: 12:30 PM onwards\n• Dinner: Concludes at 10:30 PM\n\n📍 Address:\n${RESTAURANT_INFO.address}`,
          showCallAction: true,
        };
      } else {
        return {
          text: `The Mughal’s Dastarkhwan ke Daily Operating Hours:\n⏰ Rozana / Daily: 12:30 PM se 10:30 PM tak (Saaton din open)\n• Lunch: Dopahar 12:30 PM se shuru\n• Dinner: Raat 10:30 PM tak serve hota hai\n\n📍 Address:\n${RESTAURANT_INFO.address}`,
          showCallAction: true,
        };
      }
    }

    // 5. Phone / Contact queries
    if (input.includes('phone') || input.includes('number') || input.includes('call') || input.includes('contact')) {
      if (isEnglishOnly) {
        return {
          text: `The official contact numbers for The Mughal’s Dastarkhwan are ${RESTAURANT_INFO.listedPhone}. Tap 'Call Now' below for instant connection.`,
          showCallAction: true,
        };
      } else {
        return {
          text: `The Mughal’s Dastarkhwan ke official phone numbers hain: ${RESTAURANT_INFO.listedPhone}. Seedhe baat karne ke liye neeche 'Call Now' dabayein.`,
          showCallAction: true,
        };
      }
    }

    // 6. Price for 2 / Budget queries
    if (
      input.includes('for two') ||
      input.includes('cost for 2') ||
      input.includes('budget') ||
      input.includes('approximate') ||
      input.includes('kharcha') ||
      input.includes('2 logo ka')
    ) {
      if (isEnglishOnly) {
        return {
          text: `The average cost for two diners is approximately ${RESTAURANT_INFO.approximatePrice} (${RESTAURANT_INFO.priceNote}). Check our Popular Highlights section and 3-page Complete Menu Card for individual verified item prices.`,
        };
      } else {
        return {
          text: `Do logo ke khane ka lagbhag kharcha ${RESTAURANT_INFO.approximatePrice} hota hai (${RESTAURANT_INFO.priceNote}). Individual dishes ke rate aap Popular Highlights aur Complete Menu Card slider mein dekh sakte hain.`,
        };
      }
    }

    // 7. Rating & Reviews queries
    if (
      input.includes('rating') ||
      input.includes('review') ||
      input.includes('feedback') ||
      input.includes('kaisa hai') ||
      input.includes('star') ||
      input.includes('11206') ||
      input.includes('11000')
    ) {
      if (isEnglishOnly) {
        return {
          text: `The Mughal’s Dastarkhwan boasts a celebrated rating of 4.2 out of 5.0 stars with 11,206 verified customer reviews! Diners specifically praise our authentic Galawati Kebab, Nahari Gosht, Dum Biryani, and Sheermal.`,
        };
      } else {
        return {
          text: `The Mughal’s Dastarkhwan ki public rating 4.2 / 5.0 stars hai aur kul 11,206 verified customer reviews hain! Diners khas taur par Galawati Kebab, Nahari Gosht, Biryani aur Sheermal ki authentic Awadhi lazzat ki taareef karte hain.`,
        };
      }
    }

    // 8. POPULAR HIGHLIGHTS / SIGNATURE DISHES (The 7 top popular dishes requested)
    if (
      input.includes('popular') ||
      input.includes('signature') ||
      input.includes('highlight') ||
      input.includes('famous') ||
      input.includes('mashhoor') ||
      input.includes('recommend') ||
      input.includes('best dish') ||
      input.includes('top dish') ||
      input.includes('top 7') ||
      input.includes('khas dish') ||
      input.includes('kya khayein') ||
      input.includes('kya mangwayein') ||
      input.includes('must try')
    ) {
      const popularItemsMapped = POPULAR_DISHES.map(mapPopularToMenuItem);
      if (isEnglishOnly) {
        return {
          text: `Here are our 7 Signature Popular Highlights with their verified official prices:\n\n` +
            `1. Galawati Kebab — ₹195.00 (Melt-in-mouth Awadhi minced mutton kebabs infused with potli masala & saffron)\n` +
            `2. Mutton Biryani — ₹295.00 (Aromatic long-grain basmati rice layered with succulent marinated mutton)\n` +
            `3. Chicken Biryani — ₹295.00 (Fragrant dum-cooked rice with tender spiced chicken pieces)\n` +
            `4. Mutton Korma — ₹340.00 (Slow-cooked rich lamb gravy with glistening rogan)\n` +
            `5. Mutton Chops — ₹360.00 (Crisp-fried spiced mutton rib chops)\n` +
            `6. Chicken Kali Mirch Dry — ₹410.00 (Succulent chicken tossed with cracked black pepper & chilies)\n` +
            `7. Chicken Lagan — ₹570.00 (Rich Mughlai chicken slow-cooked in traditional copper lagan)\n\n` +
            `You can view all 7 dishes featured in the "Popular Highlights" section at the top of our website.`,
          dishes: popularItemsMapped,
        };
      } else {
        return {
          text: `Yeh hain hamare 7 Signature Popular Highlights aur unke verified rates:\n\n` +
            `1. Galawati Kebab — ₹195.00 (Mukhya Awadhi melt-in-mouth kabab potli masalon ke saath)\n` +
            `2. Mutton Biryani — ₹295.00 (Khushbudar basmati chawal aur juicy mutton dum biryani)\n` +
            `3. Chicken Biryani — ₹295.00 (Lazzatdar chicken pieces aur zafrani biryani)\n` +
            `4. Mutton Korma — ₹340.00 (Dheemi aanch par paka rogan-dar shahi mutton korma)\n` +
            `5. Mutton Chops — ₹360.00 (Crispy aur masaledar fried mutton chops)\n` +
            `6. Chicken Kali Mirch Dry — ₹410.00 (Khada kali mirch aur hari mirch se glazed chicken)\n` +
            `7. Chicken Lagan — ₹570.00 (Paramparik copper lagan bartan mein bani rich gravy)\n\n` +
            `Aap in sabhi 7 dishes ko website ke sabse upar "Popular Highlights" section mein photos ke saath dekh sakte hain!`,
          dishes: popularItemsMapped,
        };
      }
    }

    // 9. COMPLETE MENU CARDS / SLIDER DETAILS (The 3 uploaded menu card pages)
    if (
      input.includes('menu card') ||
      input.includes('menu cards') ||
      input.includes('slider') ||
      input.includes('full menu') ||
      input.includes('poora menu') ||
      input.includes('cards') ||
      input.includes('page 1') ||
      input.includes('page 2') ||
      input.includes('page 3') ||
      input.includes('card 1') ||
      input.includes('card 2') ||
      input.includes('card 3') ||
      input.includes('lightbox') ||
      input.includes('photos') ||
      input.includes('scanned')
    ) {
      if (isEnglishOnly) {
        return {
          text: `Our official "Complete Menu Card" section features high-resolution scans of all 3 menu card pages in an interactive slider:\n\n` +
            `📄 Page 1 of 3: Drinks (Cold Drinks, Lime Soda), Veg & Non-Veg Soups (Sweet Corn, Manchow, Hot & Sour, Paya Shorba), Fresh Salads, Raitas, Chicken Specialties (Butter Chicken, Korma, Kali Mirch Dry ₹410, Lagan ₹570), and Awadhi Mutton Curries (Galawati ₹195, Stew, Korma ₹340, Rogan Josh, Chops ₹360, Seekh, Boti).\n\n` +
            `📄 Page 2 of 3: Indo-Chinese Dishes (Veg/Chicken Fried Rice, Chowmein, Hakka Noodles, Manchurian, Chilli Chicken), Tandoori Breads (Tandoori Roti, Roomali Roti, Butter & Garlic Naan, Saffron Sheermal, Parathas), Indian Vegetarian (Paneer Butter Masala, Shahi Paneer, Dal Sultani, Dal Makhani), and Royal Meethe Mein (Shahi Tukda, Zafrani Kheer, Gulab Jamun, Phirni).\n\n` +
            `📄 Page 3 of 3 (Kuch Khaas Din): Royal Awadhi Banquet Heritage Specials: Musallam Raan (Tandoori Whole Leg of Mutton), Musallam Murgh, Nahari Gosht, Nahari Payaa, Haleem Khichra, Kakori Kabab, Baaqar Khwani Bread, Zafrani Zarda, and Annanaas Ka Muzaffar.\n\n` +
            `💡 Tip: On the website, you can swipe horizontally on mobile/desktop and tap on any card to open the full-screen zoomable lightbox!`,
        };
      } else {
        return {
          text: `Hamare "Complete Menu Card" section mein 3 official menu cards ka interactive slider lagaya gaya hai:\n\n` +
            `📄 Card 1 (Page 1 of 3): Drinks (Lime Soda, Soft Drinks), Soups (Sweet Corn, Manchow, Paya Shorba), Salads & Raita, Chicken Curries (Butter Chicken, Korma, Kali Mirch Dry ₹410, Lagan ₹570), aur Mutton Curries (Galawati ₹195, Stew, Korma ₹340, Rogan Josh, Chops ₹360).\n\n` +
            `📄 Card 2 (Page 2 of 3): Chinese Dishes (Fried Rice, Chowmein, Hakka Noodles, Chilli Chicken, Manchurian), Tandoori Roti/Naan (Roomali Roti, Saffron Sheermal, Garlic Naan, Laccha Paratha), Indian Veg (Paneer Butter Masala, Dal Sultani, Dal Makhani), aur Meethe Mein (Shahi Tukda, Zafrani Kheer, Phirni).\n\n` +
            `📄 Card 3 (Page 3 of 3 - Kuch Khaas Din): Shahi Dastarkhwan Heritage Specials: Musallam Raan (Tandoori Whole Leg), Musallam Murgh, Nahari Gosht, Nahari Payaa, Haleem Khichra, Kakori Kabab, Baaqar Khwani, Zafrani Zarda, aur Annanaas Ka Muzaffar.\n\n` +
            `💡 Sujhav: Website par aap slider ko swipe kar sakte hain aur kisi bhi card par click karke full screen zoom view dekh sakte hain!`,
        };
      }
    }

    // 10. KUCH KHAAS DIN / ROYAL BANQUET HERITAGE SPECIALS
    if (
      input.includes('kuch khaas din') ||
      input.includes('khaas din') ||
      input.includes('musallam') ||
      input.includes('raan') ||
      input.includes('nahari') ||
      input.includes('haleem') ||
      input.includes('khichra') ||
      input.includes('kakori') ||
      input.includes('baaqar') ||
      input.includes('bakarkhani') ||
      input.includes('zarda') ||
      input.includes('muzaffar') ||
      input.includes('nargisi kofta')
    ) {
      const specialDishes = MENU_ITEMS.filter((m) =>
        ['Musallam Raan (Tandoori)', 'Musallam Murg', 'Nahari Gosht', 'Nahari Payaa', 'Haleem Khichra', 'Kakori Kabab', 'Baaqar Khwani', 'Zafrani Zarda', 'Annanaas Ka Muzaffar'].some(
          (name) => m.name.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(m.name.toLowerCase())
        )
      ).slice(0, 4);

      if (isEnglishOnly) {
        return {
          text: `👑 "Kuch Khaas Din" (Special Days) Royal Awadhi Feast Menu:\n\n` +
            `• Musallam Raan (Tandoori): Whole leg of tender young mutton marinated in potli masalas and roasted in tandoor.\n` +
            `• Musallam Murgh: Whole roasted spiced chicken filled with aromatic stuffing.\n` +
            `• Nahari Gosht & Nahari Payaa: Overnight slow-simmered lamb and trotter stew glistening with rich rogan.\n` +
            `• Haleem Khichra: Traditional Awadhi slow-cooked meat, broken wheat, lentils and spices.\n` +
            `• Kakori Kabab: Ultra-fine melt-in-mouth mutton skewer kebabs prepared with saffron and raw papaya tenderizer.\n` +
            `• Baaqar Khwani Bread: Crisp flaky layered golden bread baked to royal perfection.\n` +
            `• Zafrani Zarda & Annanaas Ka Muzaffar: Royal desserts made with saffron, khoya, and pineapples.\n\n` +
            `These exclusive banquet delicacies are featured on Page 3 of our Complete Menu Card slider!`,
          dishes: specialDishes,
        };
      } else {
        return {
          text: `👑 "Kuch Khaas Din" (Shahi Awadhi Banquet) Menu:\n\n` +
            `• Musallam Raan (Tandoori): Pura mutton leg shahi masalon mein marinate karke tandoor mein bhuna gaya.\n` +
            `• Musallam Murgh: Pura tandoori murgh shahi Awadhi gravy ke saath.\n` +
            `• Nahari Gosht aur Nahari Payaa: Raat bhar dheemi aanch par paka hua mutton stew aur shorba.\n` +
            `• Haleem Khichra: Gosht, gehu aur daalon ka slow-cooked aromatic mel.\n` +
            `• Kakori Kabab: Saffron aur shahi masalon se bana makkhan jaisa mulayam seekh kabab.\n` +
            `• Baaqar Khwani: Flaky aur khasta shahi Awadhi bread.\n` +
            `• Zafrani Zarda aur Annanaas Ka Muzaffar: Kesar, mewe aur ananas se bane shahi meethe.\n\n` +
            `Aap inhein Page 3 of 3 (Kuch Khaas Din) menu card slider mein dekh sakte hain!`,
          dishes: specialDishes,
        };
      }
    }

    // 11. CHINESE DISHES
    if (
      input.includes('chinese') ||
      input.includes('chowmein') ||
      input.includes('noodle') ||
      input.includes('hakka') ||
      input.includes('manchurian') ||
      input.includes('chilli chicken') ||
      input.includes('chilli paneer')
    ) {
      const chineseItems = MENU_ITEMS.filter((m) => m.category === 'Chinese Dishes').slice(0, 4);
      if (isEnglishOnly) {
        return {
          text: `Our Indo-Chinese section (featured on Page 2 of our Menu Card) includes:\n\n` +
            `• Veg Fried Rice (₹180) / Chicken Fried Rice (₹240)\n` +
            `• Veg Chowmein & Hakka Noodles (₹170) / Chicken Chowmein (₹230)\n` +
            `• Chilli Chicken (₹310) / Chilli Paneer (₹270)\n` +
            `• Veg Manchurian (₹220) / Chicken Manchurian (₹290)\n` +
            `• Chicken Chopsuey & Crispy Fried Chicken`,
          dishes: chineseItems,
        };
      } else {
        return {
          text: `Hamare Menu Card ke Page 2 par Indo-Chinese dishes ka badiya selection hai:\n\n` +
            `• Veg Fried Rice (₹180) / Chicken Fried Rice (₹240)\n` +
            `• Veg Chowmein & Hakka Noodles (₹170) / Chicken Chowmein (₹230)\n` +
            `• Chilli Chicken (₹310) / Chilli Paneer (₹270)\n` +
            `• Veg Manchurian (₹220) / Chicken Manchurian (₹290)\n` +
            `• Chicken Chopsuey aur spicy Chinese gravies.`,
          dishes: chineseItems,
        };
      }
    }

    // 12. ROTI, BREADS & NAAN
    if (
      input.includes('roti') ||
      input.includes('naan') ||
      input.includes('sheermal') ||
      input.includes('bread') ||
      input.includes('paratha') ||
      input.includes('kulcha') ||
      input.includes('roomali')
    ) {
      const breadItems = MENU_ITEMS.filter((m) => m.category === 'Roti, Naan and Paratha').slice(0, 4);
      if (isEnglishOnly) {
        return {
          text: `Our Royal Awadhi Breads & Tandoori Roti selection:\n\n` +
            `• Saffron Sheermal (₹65) — Saffron-infused sweet milk bread, the pride of Lucknow\n` +
            `• Baaqar Khwani (₹75) — Layered flaky royal bread\n` +
            `• Roomali Roti (₹18) — Thin handkerchief flatbread\n` +
            `• Tandoori Roti (Plain ₹18 / Butter ₹25)\n` +
            `• Butter Naan (₹55) / Garlic Naan (₹70) / Plain Naan (₹45)\n` +
            `• Mughlai Paratha (₹55) / Laccha Paratha (₹50) / Kulcha (₹45)`,
          dishes: breadItems,
        };
      } else {
        return {
          text: `Hamare Roti, Naan aur Shahi Breads ke verified rates:\n\n` +
            `• Zafrani Sheermal (₹65) — Lucknow ki mashhoor meethi zafrani roti\n` +
            `• Baaqar Khwani (₹75) — Shahi khasta layered bread\n` +
            `• Roomali Roti (₹18) — Patli aur soft roomali roti\n` +
            `• Tandoori Roti (Plain ₹18 / Butter ₹25)\n` +
            `• Butter Naan (₹55) / Garlic Naan (₹70) / Plain Naan (₹45)\n` +
            `• Mughlai Paratha (₹55) / Laccha Paratha (₹50) / Kulcha (₹45)`,
          dishes: breadItems,
        };
      }
    }

    // 13. DESSERTS / ROYAL MEETHE MEIN
    if (
      input.includes('sweet') ||
      input.includes('meetha') ||
      input.includes('dessert') ||
      input.includes('shahi tukda') ||
      input.includes('shahi tukra') ||
      input.includes('kheer') ||
      input.includes('zarda') ||
      input.includes('muzaffar') ||
      input.includes('phirni') ||
      input.includes('firni') ||
      input.includes('gulab jamun')
    ) {
      const sweetItems = MENU_ITEMS.filter((m) => m.category === 'Sweets').slice(0, 4);
      if (isEnglishOnly) {
        return {
          text: `Our Royal Meethe Mein (Desserts) include:\n\n` +
            `• Royal Shahi Tukda (₹120) — Crisp golden bread dipped in saffron rabri with silver leaf & pistachios\n` +
            `• Zafrani Kheer (₹110) — Rich slow-simmered basmati rice pudding infused with saffron & dry fruits\n` +
            `• Zafrani Zarda (₹130) — Saffron sweet rice garnished with raisins and almonds\n` +
            `• Annanaas Ka Muzaffar (₹140) — Classic Awadhi pineapple and khoya vermicelli delicacy\n` +
            `• Awadhi Phirni (₹90) / Hot Gulab Jamun (₹70)`,
          dishes: sweetItems,
        };
      } else {
        return {
          text: `Hamare Royal Meethe Mein (Desserts) ka shahi menu:\n\n` +
            `• Shahi Tukda (₹120) — Ghee mein fried bread, zafrani rabri aur dry fruits ke saath\n` +
            `• Zafrani Kheer (₹110) — Kesar aur mewon se bani dhoodh ki lazzatdar kheer\n` +
            `• Zafrani Zarda (₹130) — Kesar aur meethi chawal ki Nawabi recipe\n` +
            `• Annanaas Ka Muzaffar (₹140) — Ananas, khoya aur sevaiyon ka shahi dessert\n` +
            `• Lucknowi Phirni (₹90) aur Gulab Jamun (₹70)`,
          dishes: sweetItems,
        };
      }
    }

    // 14. VEGETARIAN DISHES
    if (input.includes('veg') || input.includes('vegetarian') || input.includes('shakahari') || input.includes('paneer') || input.includes('dal')) {
      const vegItems = MENU_ITEMS.filter((m) => m.isVegetarian && m.category === 'Indian Vegetarian Dishes').slice(0, 4);
      if (isEnglishOnly) {
        return {
          text: `Yes! We offer a full Indian Vegetarian section (Page 2 of our Menu Card):\n\n` +
            `• Paneer Butter Masala (₹285) & Shahi Paneer (₹280)\n` +
            `• Dal Sultani (₹185) — Traditional Awadhi smoked lentil preparation\n` +
            `• Dal Makhani (₹195) & Dal Fry (₹140)\n` +
            `• Malai Kofta (₹265) & Dum Aloo (₹250)\n` +
            `• Mixed Vegetables (₹210) & Kadai Paneer (₹285)\n` +
            `Plus vegetarian soups, fried rice, salads, raitas, and freshly baked tandoori breads.`,
          dishes: vegItems,
        };
      } else {
        return {
          text: `Haan ji! Hamare paas Indian Vegetarian dishes ka behtareen selection hai (Menu Card Page 2 par):\n\n` +
            `• Paneer Butter Masala (₹285) aur Shahi Paneer (₹280)\n` +
            `• Dal Sultani (₹185) — Awadhi dhuwan-dar shahi dal\n` +
            `• Dal Makhani (₹195) aur Dal Fry (₹140)\n` +
            `• Malai Kofta (₹265) aur Dum Aloo (₹250)\n` +
            `• Mix Veg (₹210) aur Kadai Paneer (₹285)\n` +
            `Saath mein veg soups, veg biryani/fried rice, aur tandoori rotiyan uplabdh hain.`,
          dishes: vegItems,
        };
      }
    }

    // 15. BIRYANI SPECIFIC QUERY
    if (input.includes('biryani') || input.includes('chawal') || input.includes('pulao')) {
      const biryaniItems = [
        POPULAR_DISHES.find((p) => p.name.includes('Mutton Biryani')),
        POPULAR_DISHES.find((p) => p.name.includes('Chicken Biryani')),
      ]
        .filter((d): d is PopularDish => Boolean(d))
        .map(mapPopularToMenuItem);

      if (isEnglishOnly) {
        return {
          text: `Our authentic Awadhi Dum Biryani highlights:\n\n` +
            `• Mutton Biryani — ₹295.00: Fragrant long-grain basmati rice layered with marinated mutton pieces and sealed with dough in a heavy-bottomed handi.\n` +
            `• Chicken Biryani — ₹295.00: Aromatic saffron dum rice with tender succulent chicken pieces, served with sliced onions & fresh green chillies.\n\n` +
            `Both are featured under our 7 Popular Highlights at the top of the website!`,
          dishes: biryaniItems,
        };
      } else {
        return {
          text: `Hamari mashhoor Awadhi Dum Biryani:\n\n` +
            `• Mutton Biryani — ₹295.00: Lambe basmati chawal aur naram mutton pieces ko saffron aur potli masalon ke saath dum par banaya jata hai.\n` +
            `• Chicken Biryani — ₹295.00: Khushbudar biryani jisme juicy chicken pieces hote hain, pyaz aur mirch ke saath serve ki jati hai.\n\n` +
            `Yeh dono dishes website ke "Popular Highlights" section mein featured hain!`,
          dishes: biryaniItems,
        };
      }
    }

    // 16. KEBAB SPECIFIC QUERY
    if (
      input.includes('kebab') ||
      input.includes('kabab') ||
      input.includes('galawati') ||
      input.includes('boti') ||
      input.includes('seekh') ||
      input.includes('shami') ||
      input.includes('chops')
    ) {
      const kebabItems = MENU_ITEMS.filter((m) =>
        ['Galawati Kabab', 'Mutton Chops - Fried', 'Boti Kabab', 'Seekh Kabab', 'Kakori Kabab'].some((k) =>
          m.name.toLowerCase().includes(k.toLowerCase())
        )
      ).slice(0, 4);

      if (isEnglishOnly) {
        return {
          text: `Our world-famous Awadhi Kebabs:\n\n` +
            `• Galawati Kebab — ₹195.00 (Melt-in-mouth signature minced mutton kebab)\n` +
            `• Mutton Chops — ₹360.00 (Crisp-fried spiced mutton rib chops)\n` +
            `• Kakori Kabab — ₹290.00 (Silkiest skewers with saffron and rosewater)\n` +
            `• Mutton Seekh Kabab — ₹290.00 / Boti Kabab — ₹320.00\n` +
            `• Shami Kabab — ₹200.00\n\n` +
            `Best enjoyed with hot Saffron Sheermal (₹65) or Roomali Roti (₹18)!`,
          dishes: kebabItems,
        };
      } else {
        return {
          text: `Hamare mashhoor Awadhi Kabab:\n\n` +
            `• Galawati Kebab — ₹195.00 (Muh mein ghul jaane wala Lucknowi kabab)\n` +
            `• Mutton Chops — ₹360.00 (Fried crisp masaledar mutton chops)\n` +
            `• Kakori Kabab — ₹290.00 (Silky texture aur shahi masale)\n` +
            `• Mutton Seekh Kabab — ₹290.00 / Boti Kabab — ₹320.00\n` +
            `• Shami Kabab — ₹200.00\n\n` +
            `Inhein garam Zafrani Sheermal (₹65) ya Roomali Roti (₹18) ke saath khayein!`,
          dishes: kebabItems,
        };
      }
    }

    // 17. CHICKEN DISHES SPECIFIC QUERY
    if (
      input.includes('chicken lagan') ||
      input.includes('lagan') ||
      input.includes('kali mirch') ||
      input.includes('butter chicken') ||
      input.includes('chicken korma')
    ) {
      const chickenItems = MENU_ITEMS.filter((m) =>
        ['Chicken Lagan', 'Chicken Kali Mirch (Dry)', 'Chicken Butter', 'Chicken Korma'].some((c) =>
          m.name.toLowerCase().includes(c.toLowerCase())
        )
      ).slice(0, 4);

      if (isEnglishOnly) {
        return {
          text: `Verified Chicken Specialties from our menu:\n\n` +
            `• Chicken Lagan — ₹570.00 (Half ₹320 / Full ₹570): Slow-cooked in a traditional wide copper lagan with cashews, brown onions, and herbs.\n` +
            `• Chicken Kali Mirch Dry — ₹410.00 (Half ₹230 / Full ₹410): Coarsely crushed black peppercorn crust with roasted garlic & green chilies.\n` +
            `• Butter Chicken — Half ₹320 / Full ₹580\n` +
            `• Chicken Korma — Half ₹310 / Full ₹540\n` +
            `• Chicken Tangri — ₹290 / Tandoori Murgh — Half ₹280 / Full ₹490`,
          dishes: chickenItems,
        };
      } else {
        return {
          text: `Chicken Specialties ke verified rates:\n\n` +
            `• Chicken Lagan — ₹570.00 (Half ₹320 / Full ₹570): Copper lagan bartan mein dheemi aanch par bani shahi gravy.\n` +
            `• Chicken Kali Mirch Dry — ₹410.00 (Half ₹230 / Full ₹410): Kali mirch aur bhune lehsun ka spicy dry combination.\n` +
            `• Butter Chicken — Half ₹320 / Full ₹580\n` +
            `• Chicken Korma — Half ₹310 / Full ₹540\n` +
            `• Chicken Tangri — ₹290 / Tandoori Murgh — Half ₹280 / Full ₹490`,
          dishes: chickenItems,
        };
      }
    }

    // 18. Match specific dish query against dataset
    const matchedDishes = MENU_ITEMS.filter((item) => {
      const itemName = item.name.toLowerCase();
      const tokens = input.split(/[\s,]+/);
      return tokens.some(
        (token) =>
          token.length >= 3 &&
          (itemName.includes(token) || item.code === token) &&
          !['hai', 'kya', 'aur', 'the', 'dish', 'price', 'rate', 'cost', 'menu', 'batao', 'chahiye'].includes(token)
      );
    });

    if (matchedDishes.length > 0) {
      const topMatches = matchedDishes.slice(0, 4);
      const dishDetails = topMatches
        .map((d) => {
          if (d.hasPortions) {
            return `• #${d.code} ${d.name}: Half ₹${d.halfPrice} / Full ₹${d.fullPrice} (${d.category})`;
          }
          return `• #${d.code} ${d.name}: ₹${d.price} ${d.pieces ? `(${d.pieces})` : ''} (${d.category})`;
        })
        .join('\n');

      if (isEnglishOnly) {
        return {
          text: `Here are the verified menu details from our updated records:\n\n${dishDetails}\n\nYou can also find these in our "Popular Highlights" or swipe through the 3 pages of our "Complete Menu Card" above.`,
          dishes: topMatches,
        };
      } else {
        return {
          text: `Updated menu records ke mutabiq yeh details hain:\n\n${dishDetails}\n\nAap inhein "Popular Highlights" mein dekh sakte hain ya "Complete Menu Card" ke 3-card slider mein poora menu swipe karke check kar sakte hain.`,
          dishes: topMatches,
        };
      }
    }

    // 19. Default grounded fallback
    if (isEnglishOnly) {
      return {
        text: `I am grounded in The Mughal's Dastarkhwan latest menu records. You can ask me about:\n\n• Our 7 Popular Highlights (Galawati Kebab ₹195, Mutton Biryani ₹295, Chicken Biryani ₹295, Mutton Korma ₹340, Mutton Chops ₹360, Chicken Kali Mirch Dry ₹410, Chicken Lagan ₹570)\n• Complete Menu Card (Pages 1, 2, and 3 - Kuch Khaas Din)\n• Specific prices of any dish, Chinese, Breads, Sweets, or Veg items\n• Address & Opening Timings (12:30 PM - 10:30 PM)`,
      };
    } else {
      return {
        text: `Main The Mughal's Dastarkhwan ke latest menu aur directory records par grounded hoon. Aap mujhse pooch sakte hain:\n\n• 7 Popular Highlights ke rates (Galawati Kebab ₹195, Biryani ₹295, Mutton Korma ₹340, Mutton Chops ₹360, Kali Mirch Dry ₹410, Chicken Lagan ₹570)\n• 3 Menu Cards ke baare mein (Page 1, 2, aur 3 - Kuch Khaas Din)\n• Kisi bhi dish ka verified price, Chinese, Roti, Meethe ya Veg items\n• Address aur Timing (12:30 PM se 10:30 PM Rozana)`,
      };
    }
  };

  const handleSend = (textToSend?: string) => {
    const query = textToSend || inputValue;
    if (!query.trim()) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: query,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInputValue('');

    // Simulate conversational response settling cleanly in ~250ms
    setTimeout(() => {
      const response = generateGroundedResponse(query);
      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: response.text,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedDishes: response.dishes,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    }, 250);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end p-0 sm:p-6 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full sm:max-w-md h-[92vh] sm:h-[640px] bg-white dark:bg-[#121815] rounded-t-2xl sm:rounded-2xl shadow-2xl border border-stone-200 dark:border-stone-800 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Chat Header */}
        <div className="p-4 bg-gradient-to-r from-[#0D3824] via-[#12422C] to-[#0A291A] text-white flex items-center justify-between shadow-md border-b border-[#C59B27]/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#DFBE65] to-[#C59B27] flex items-center justify-center text-[#0D3824] shadow-md ring-2 ring-white/20">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-serif-luxury text-base font-bold text-[#FAF8F5] tracking-wide">
                  Dastarkhwan AI Guide
                </h3>
                <span className="text-[10px] uppercase tracking-wider bg-[#C59B27]/25 text-[#DFBE65] px-1.5 py-0.5 rounded font-semibold border border-[#C59B27]/30">
                  Verified Memory
                </span>
              </div>
              <p className="text-[11px] text-stone-200 flex items-center gap-1.5">
                <span>Grounded Guide</span>
                <span>·</span>
                <span>11,206 Reviews</span>
                <span>·</span>
                <span>Latest Menu Cards</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={RESTAURANT_INFO.phoneTel}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors"
              title={`Call ${RESTAURANT_INFO.listedPhone}`}
              aria-label="Call Now"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Call Now</span>
            </a>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition-colors"
              aria-label="Close Dastarkhwan AI Guide"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Transparent Local Memory Disclosure */}
        <div className="bg-[#FAF8F5] dark:bg-stone-900/80 px-4 py-2 border-b border-stone-200 dark:border-stone-800 flex items-center justify-between text-[11px] text-stone-600 dark:text-stone-300">
          <div className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-[#C59B27] shrink-0" />
            <span>Updated with 7 Popular Highlights & 3 Complete Menu Cards</span>
          </div>
          <span className="text-[10px] font-bold text-[#800020] dark:text-[#DFBE65] shrink-0">
            ★ 4.2 / 5.0
          </span>
        </div>

        {/* Message History */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${
                msg.sender === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-xs ${
                  msg.sender === 'user'
                    ? 'bg-[#0D3824] text-white rounded-br-xs'
                    : 'bg-stone-100 dark:bg-stone-800/90 text-stone-900 dark:text-stone-100 rounded-bl-xs border border-stone-200/80 dark:border-stone-700/80'
                }`}
              >
                <div className="whitespace-pre-line">{msg.text}</div>

                {/* Suggested Dishes Preview Cards */}
                {msg.suggestedDishes && msg.suggestedDishes.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-stone-200/60 dark:border-stone-700/60 space-y-1.5">
                    <div className="text-[10px] font-bold tracking-wider uppercase text-[#C59B27] flex items-center gap-1">
                      <Utensils className="w-3 h-3" />
                      <span>Verified Menu Records</span>
                    </div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {msg.suggestedDishes.map((dish) => (
                        <div
                          key={dish.id}
                          className="flex items-center justify-between gap-2.5 p-2 rounded-lg bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-700 shadow-xs"
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            {dish.image && (
                              <img
                                src={dish.image}
                                alt={dish.name}
                                className="w-10 h-10 rounded-md object-cover shrink-0 border border-stone-200 dark:border-stone-700"
                              />
                            )}
                            <div className="min-w-0">
                              <p className="font-semibold text-xs text-stone-900 dark:text-stone-100 truncate">
                                {dish.name}
                              </p>
                              <p className="text-[10px] text-stone-500 dark:text-stone-400 truncate">
                                {dish.category} {dish.pieces ? `· ${dish.pieces}` : ''}
                              </p>
                            </div>
                          </div>
                          <div className="shrink-0 text-right">
                            <span className="text-xs font-bold text-[#800020] dark:text-[#E6B800] bg-[#FAF8F5] dark:bg-stone-800 px-2 py-0.5 rounded border border-stone-200 dark:border-stone-700">
                              {dish.hasPortions
                                ? `H: ₹${dish.halfPrice} / F: ₹${dish.fullPrice}`
                                : `₹${dish.price}`}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Direct Call Action Button in message */}
                {msg.showCallAction && (
                  <div className="mt-3 pt-2.5 border-t border-stone-200/60 dark:border-stone-700/60 flex items-center gap-2">
                    <a
                      href={RESTAURANT_INFO.phoneTel}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shadow-xs transition-colors"
                      title={`Call ${RESTAURANT_INFO.listedPhone}`}
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>Call Now ({RESTAURANT_INFO.listedPhone})</span>
                    </a>
                  </div>
                )}
              </div>
              <span className="text-[10px] text-stone-400 mt-1 px-1">
                {msg.time}
              </span>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Question Chips */}
        <div className="px-3 py-2 bg-stone-50 dark:bg-stone-900/50 border-t border-stone-200 dark:border-stone-800 flex items-center gap-1.5 overflow-x-auto scrollbar-none text-[11px]">
          <span className="text-stone-400 font-medium shrink-0">Try:</span>
          <button
            type="button"
            onClick={() => handleSend('Popular 7 dishes kaunsi hain?')}
            className="px-2.5 py-1 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-[#C59B27] whitespace-nowrap shrink-0 transition-colors font-medium shadow-2xs"
          >
            ⭐ Popular 7 Dishes?
          </button>
          <button
            type="button"
            onClick={() => handleSend('Menu cards mein kya kya hai?')}
            className="px-2.5 py-1 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-[#C59B27] whitespace-nowrap shrink-0 transition-colors font-medium shadow-2xs"
          >
            📋 Menu Cards (3 Pages)?
          </button>
          <button
            type="button"
            onClick={() => handleSend('Galawati Kebab aur Biryani ka rate kya hai?')}
            className="px-2.5 py-1 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-[#C59B27] whitespace-nowrap shrink-0 transition-colors font-medium shadow-2xs"
          >
            Galawati & Biryani rate?
          </button>
          <button
            type="button"
            onClick={() => handleSend('Chicken Lagan aur Kali Mirch Dry ka rate batao')}
            className="px-2.5 py-1 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-[#C59B27] whitespace-nowrap shrink-0 transition-colors font-medium shadow-2xs"
          >
            Chicken Lagan & Kali Mirch?
          </button>
          <button
            type="button"
            onClick={() => handleSend('What is the restaurant address and timings?')}
            className="px-2.5 py-1 rounded-full bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-[#C59B27] whitespace-nowrap shrink-0 transition-colors font-medium shadow-2xs"
          >
            📍 Address & Timings?
          </button>
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3 bg-white dark:bg-[#121815] border-t border-stone-200 dark:border-stone-800 flex items-center gap-2"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ask in Hindi or English (e.g. Biryani ka rate?)..."
            className="flex-1 px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-stone-200 dark:border-stone-700 bg-stone-50 dark:bg-stone-900 text-stone-900 dark:text-white placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#C59B27]"
          />
          <button
            type="submit"
            disabled={!inputValue.trim()}
            className="p-2.5 rounded-xl bg-[#0D3824] hover:bg-[#072417] text-white disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-sm"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
};
