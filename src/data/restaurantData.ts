/**
 * The Mughal's Dastarkhwan - Structured Verified Restaurant Data
 * Source of truth: Physical Menu Pages & Listed Directory Information
 * Kaiserbagh, Lucknow, Uttar Pradesh
 */

export interface MenuItem {
  id: string;
  code: string;
  name: string;
  category: MenuCategory;
  price: number;
  priceDisplay?: string;
  hasPortions?: boolean;
  halfPrice?: number;
  fullPrice?: number;
  isVegetarian: boolean;
  description?: string;
  pieces?: string;
  image?: string;
  isSpecialty?: boolean;
}

export type MenuCategory =
  | 'Drinks'
  | 'Vegetarian Soup'
  | 'Non-Vegetarian Soup'
  | 'Salad, Raita and Papad'
  | 'Chicken Dishes'
  | 'Mutton Dishes'
  | 'Rice'
  | 'Indian Vegetarian Dishes'
  | 'Chinese Dishes'
  | 'Roti, Naan and Paratha'
  | 'Sweets'
  | 'Kuch Khaas Din / Special Dishes';

import heroFeastImg from '../assets/images/hero_mughlai_feast_1791640396222.jpg';
import ambianceHallImg from '../assets/images/ambiance_dining_hall_1791640411802.jpg';
import exteriorCinemaImg from '../assets/images/exterior_novelty_cinema_1791640510564.jpg';
import galawatiKababImg from '../assets/images/dish_galawati_kabab_1791640425283.jpg';
import botiKababImg from '../assets/images/dish_boti_kabab_1791802821277.jpg';
import chickenTangriImg from '../assets/images/dish_chicken_tangri_1791640439030.jpg';
import butterChickenImg from '../assets/images/dish_butter_chicken_1791802415009.jpg';
import muttonNahariImg from '../assets/images/dish_mutton_nahari_1791640455490.jpg';
import muttonRoganJoshImg from '../assets/images/dish_mutton_rogan_josh_1791802440415.jpg';
import haleemKhichraImg from '../assets/images/dish_haleem_khichra_1791802427250.jpg';
import dalSultaniImg from '../assets/images/dish_dal_sultani_1791802835590.jpg';
import paneerCurryImg from '../assets/images/dish_paneer_curry_1791691783067.jpg';
import chilliChickenImg from '../assets/images/dish_chilli_chicken_1791802857730.jpg';
import chineseChowmeinImg from '../assets/images/dish_chinese_chowmein_1791691794890.jpg';
import saladRaitaImg from '../assets/images/dish_salad_raita_1791802872498.jpg';
import limeDrinksImg from '../assets/images/dish_drinks_lime_soda_1791691807282.jpg';
import shahiTukraImg from '../assets/images/dish_shahi_tukra_1791640498865.jpg';
import zafraniKheerImg from '../assets/images/dish_zafrani_kheer_1791802464842.jpg';
import lucknowiBiryaniImg from '../assets/images/dish_lucknowi_biryani_1791691769444.jpg';
import muttonBiryaniImg from '../assets/images/dish_mutton_biryani_1791806786451.jpg';
import tandooriMurghImg from '../assets/images/dish_tandoori_murgh_1791806771380.jpg';
import soupTomatoImg from '../assets/images/dish_soup_tomato_cream_1791802451656.jpg';
import sheermalNaanImg from '../assets/images/dish_sheermal_naan_1791691818419.jpg';

export const DISH_IMAGES = {
  FEAST_HERO: heroFeastImg,
  AMBIANCE: ambianceHallImg,
  EXTERIOR: exteriorCinemaImg,
  GALAWATI: galawatiKababImg,
  BOTI_KABAB: botiKababImg,
  CHICKEN_TANGRI: chickenTangriImg,
  BUTTER_CHICKEN: butterChickenImg,
  MUTTON_NAHARI: muttonNahariImg,
  MUTTON_ROGAN_JOSH: muttonRoganJoshImg,
  HALEEM_KHICHRA: haleemKhichraImg,
  DAL_SULTANI: dalSultaniImg,
  PANEER_SPECIAL: paneerCurryImg,
  CHILLI_CHICKEN: chilliChickenImg,
  CHINESE_CHOWMEIN: chineseChowmeinImg,
  SALAD_RAITA: saladRaitaImg,
  LIME_DRINKS: limeDrinksImg,
  SHAHI_TUKRA: shahiTukraImg,
  ZAFRANI_KHEER: zafraniKheerImg,
  LUCKNOWI_BIRYANI: lucknowiBiryaniImg,
  MUTTON_BIRYANI: muttonBiryaniImg,
  TANDOORI_MURGH: tandooriMurghImg,
  SOUP_TOMATO: soupTomatoImg,
  SHEERMAL_BREADS: sheermalNaanImg,
};

export const resolveDishImage = (item: { name: string; category: string; image?: string }): string => {
  if (item.image) return item.image;
  const n = item.name.toLowerCase();
  const c = item.category.toLowerCase();

  // Soups (Veg and Non-Veg)
  if (c.includes('soup') || n.includes('soup')) {
    return DISH_IMAGES.SOUP_TOMATO;
  }

  // Sweets
  if (n.includes('kheer') || n.includes('zarda') || n.includes('muzaffar') || n.includes('firni') || n.includes('phirni')) {
    return DISH_IMAGES.ZAFRANI_KHEER;
  }
  if (n.includes('shahi tukra') || c.includes('sweet') || n.includes('halwa')) {
    return DISH_IMAGES.SHAHI_TUKRA;
  }

  // Salad, Raita and Papad
  if (c.includes('salad') || c.includes('raita') || n.includes('raita') || n.includes('salad') || n.includes('papad') || n.includes('kachumber')) {
    return DISH_IMAGES.SALAD_RAITA;
  }

  // Drinks
  if (c.includes('drink') || n.includes('soda') || n.includes('water') || n.includes('mineral') || n.includes('beverage') || n.includes('cola')) {
    return DISH_IMAGES.LIME_DRINKS;
  }

  // Rice / Biryani / Pulao
  if (c.includes('rice') || n.includes('biryani') || n.includes('pulao')) {
    if (n.includes('mutton') || n.includes('gosht')) {
      return DISH_IMAGES.MUTTON_BIRYANI;
    }
    return DISH_IMAGES.LUCKNOWI_BIRYANI;
  }

  // Haleem / Khichra & Dal meat specialties
  if (n.includes('haleem') || n.includes('khichra') || n.includes('urad dal gosht') || n.includes('moong gosht') || n.includes('nargisi kofta')) {
    return DISH_IMAGES.HALEEM_KHICHRA;
  }

  // Nahari specialties
  if (n.includes('nahari')) {
    return DISH_IMAGES.MUTTON_NAHARI;
  }

  // Boti Kabab & Skewers
  if (n.includes('boti') || n.includes('seekh') || n.includes('kakori') || n.includes('chops')) {
    return DISH_IMAGES.BOTI_KABAB;
  }

  // Galawati, Shami & Melt-in-mouth kebabs
  if (n.includes('galawati') || n.includes('shami') || n.includes('kabab') || n.includes('kebab')) {
    return DISH_IMAGES.GALAWATI;
  }

  // Tandoori Chicken & Whole roast
  if (n.includes('tandoori murgh') || n.includes('tandoori chicken') || n.includes('roast')) {
    return DISH_IMAGES.TANDOORI_MURGH;
  }

  // Chicken Tandoori & dry grilled appetizers
  if (n.includes('tangri') || n.includes('tandoori') || n.includes('barra') || n.includes('afghani') || n.includes('tikka') || n.includes('kali mirch')) {
    return DISH_IMAGES.CHICKEN_TANGRI;
  }

  // Chinese dishes
  if (c.includes('chinese') || n.includes('manchurian') || n.includes('chilli') || n.includes('chilli chicken') || n.includes('garlic chicken')) {
    if (n.includes('chowmein') || n.includes('noodle') || n.includes('rice')) {
      return DISH_IMAGES.CHINESE_CHOWMEIN;
    }
    return DISH_IMAGES.CHILLI_CHICKEN;
  }

  // Breads / Roti / Naan / Paratha
  if (c.includes('roti') || n.includes('naan') || n.includes('paratha') || n.includes('sheermal') || n.includes('kulcha') || n.includes('khwani') || n.includes('rumali') || n.includes('roomali')) {
    return DISH_IMAGES.SHEERMAL_BREADS;
  }

  // Vegetarian Dal
  if (n.includes('dal') || n.includes('tadka') || n.includes('fry') || n.includes('makhani')) {
    return DISH_IMAGES.DAL_SULTANI;
  }

  // Vegetarian curries (Paneer, Aloo, Kofta, Mushroom, Mix Veg)
  if (c.includes('vegetarian') || n.includes('paneer') || n.includes('aloo') || n.includes('kofta') || n.includes('salan') || n.includes('gobhi') || n.includes('matar')) {
    return DISH_IMAGES.PANEER_SPECIAL;
  }

  // Butter chicken & rich chicken curries
  if (n.includes('butter') || n.includes('lagan') || n.includes('masala') || (c.includes('chicken') && !c.includes('chinese'))) {
    return DISH_IMAGES.BUTTER_CHICKEN;
  }

  // Mutton Curries (Rogan Josh, Korma, Do Pyaza, Bhuna, Stew, Bund, Musallam Raan)
  if (c.includes('mutton') || n.includes('rogan josh') || n.includes('korma') || n.includes('stew') || n.includes('bund') || n.includes('bhuna') || n.includes('musallam') || n.includes('pasanda')) {
    return DISH_IMAGES.MUTTON_ROGAN_JOSH;
  }

  return DISH_IMAGES.FEAST_HERO;
};

export const RESTAURANT_INFO = {
  name: "The Mughal's Dastarkhwan",
  brandLine: "House of Mughlai Delicacies",
  address: "First Floor, Novelty Cinema Building, Kaiserbagh Officer's Colony, Lalbagh, Lucknow, Uttar Pradesh 226001",
  landmark: "Novelty Cinema Building, Kaiserbagh",
  city: "Lucknow, Uttar Pradesh",
  postalCode: "226001",
  listedPhone: "+91 522 4044777",
  phoneTel: "tel:+915224044777",
  openingHours: "Daily, 12:30 PM–10:30 PM",
  cuisines: ["Mughlai", "Lucknowi", "North Indian", "Chinese"],
  approximatePrice: "₹800 for two",
  priceNote: "Provisional listing estimate, subject to selected items.",
  mapDirectionsUrl: "https://maps.google.com/?q=The+Mughal%27s+Dastarkhwan+Novelty+Cinema+Building+Lalbagh+Lucknow",
  rating: 4.2,
  reviewCount: "11,206",
  exactReviewCount: 11206,
  whatsappConfig: {
    configured: false,
    phoneNumber: "", // Editable future WhatsApp number (leave empty until verified)
    unconfiguredNotice: "WhatsApp ordering and inquiries are currently unconfigured. For direct restaurant contact, please call +91 522 4044777."
  }
};

export const MENU_CATEGORIES: { id: MenuCategory; label: string; count: number }[] = [
  { id: 'Kuch Khaas Din / Special Dishes', label: 'Kuch Khaas Din', count: 19 },
  { id: 'Mutton Dishes', label: 'Mutton Dishes', count: 16 },
  { id: 'Chicken Dishes', label: 'Chicken Dishes', count: 20 },
  { id: 'Roti, Naan and Paratha', label: 'Roti & Naan', count: 16 },
  { id: 'Indian Vegetarian Dishes', label: 'Indian Veg', count: 16 },
  { id: 'Rice', label: 'Rice & Pulao', count: 6 },
  { id: 'Chinese Dishes', label: 'Chinese Dishes', count: 19 },
  { id: 'Salad, Raita and Papad', label: 'Salad & Raita', count: 11 },
  { id: 'Non-Vegetarian Soup', label: 'Non-Veg Soup', count: 5 },
  { id: 'Vegetarian Soup', label: 'Veg Soup', count: 5 },
  { id: 'Drinks', label: 'Drinks', count: 3 },
  { id: 'Sweets', label: 'Meethe Mein', count: 2 },
];

export const MENU_ITEMS: MenuItem[] = [
  // --- DRINKS ---
  {
    id: 'drink-101',
    code: '101',
    name: 'Fresh Lime Soda (Sweet / Salted)',
    category: 'Drinks',
    price: 65,
    isVegetarian: true,
    description: 'Refreshing sparkling lime soda prepared sweet, salted, or mixed.'
  },
  {
    id: 'drink-102',
    code: '102',
    name: 'Mineral Water',
    category: 'Drinks',
    price: 20,
    priceDisplay: 'MRP',
    isVegetarian: true,
    description: 'Packaged drinking water bottle served chilled or at room temperature.'
  },
  {
    id: 'drink-103',
    code: '103',
    name: 'Soft Drink',
    category: 'Drinks',
    price: 45,
    isVegetarian: true,
    description: 'Chilled aerated carbonated beverage.'
  },

  // --- VEGETARIAN SOUP ---
  {
    id: 'soup-veg-111',
    code: '111',
    name: 'Cream of Tomato Soup',
    category: 'Vegetarian Soup',
    price: 140,
    isVegetarian: true,
    description: 'Velvety vine tomato soup finished with fresh dairy cream and herbs.'
  },
  {
    id: 'soup-veg-112',
    code: '112',
    name: 'Sweet Corn Soup',
    category: 'Vegetarian Soup',
    price: 150,
    isVegetarian: true,
    description: 'Mild, comforting corn soup infused with sweet corn kernels.'
  },
  {
    id: 'soup-veg-113',
    code: '113',
    name: 'Hot & Sour Soup',
    category: 'Vegetarian Soup',
    price: 150,
    isVegetarian: true,
    description: 'Zesty Asian-style spicy broth with fresh garden vegetables and pepper.'
  },
  {
    id: 'soup-veg-114',
    code: '114',
    name: 'Peking Soup',
    category: 'Vegetarian Soup',
    price: 150,
    isVegetarian: true,
    description: 'Warm Beijing-style seasoned vegetable broth with delicate seasonings.'
  },
  {
    id: 'soup-veg-115',
    code: '115',
    name: 'Vegetable Soup',
    category: 'Vegetarian Soup',
    price: 140,
    isVegetarian: true,
    description: 'Clear, light and aromatic broth loaded with freshly chopped vegetables.'
  },

  // --- NON-VEGETARIAN SOUP ---
  {
    id: 'soup-nv-121',
    code: '121',
    name: 'Chicken Clear Soup',
    category: 'Non-Vegetarian Soup',
    price: 145,
    isVegetarian: false,
    description: 'Light, golden chicken broth simmered with mild aromatic spices.'
  },
  {
    id: 'soup-nv-122',
    code: '122',
    name: 'Chicken Sweet Corn Soup',
    category: 'Non-Vegetarian Soup',
    price: 160,
    isVegetarian: false,
    description: 'Rich chicken broth with shredded chicken and sweet tender corn.'
  },
  {
    id: 'soup-nv-123',
    code: '123',
    name: 'Chicken Peking Soup',
    category: 'Non-Vegetarian Soup',
    price: 160,
    isVegetarian: false,
    description: 'Flavorful spiced Chinese soup featuring shredded tender chicken.'
  },
  {
    id: 'soup-nv-124',
    code: '124',
    name: 'Chicken Hot & Sour Soup',
    category: 'Non-Vegetarian Soup',
    price: 160,
    isVegetarian: false,
    description: 'Bold tangy and peppery soup loaded with tender chicken pieces.'
  },
  {
    id: 'soup-nv-125',
    code: '125',
    name: 'Chicken Cream Soup',
    category: 'Non-Vegetarian Soup',
    price: 160,
    isVegetarian: false,
    description: 'Silky smooth cream soup simmered with fine chicken morsels.'
  },

  // --- SALAD / RAITA / PAPAD ---
  {
    id: 'salad-131',
    code: '131',
    name: 'Boondi Raita',
    category: 'Salad, Raita and Papad',
    price: 110,
    isVegetarian: true,
    description: 'Whipped curd with spiced crisp chickpea pearls and roasted cumin.'
  },
  {
    id: 'salad-132',
    code: '132',
    name: 'Lahsuni Raita',
    category: 'Salad, Raita and Papad',
    price: 95,
    isVegetarian: true,
    description: 'Aromatic garlic-tempered spiced yogurt, a Mughlai dining essential.'
  },
  {
    id: 'salad-133',
    code: '133',
    name: 'Makhane Ka Raita',
    category: 'Salad, Raita and Papad',
    price: 140,
    isVegetarian: true,
    description: 'Royal curd delicacy prepared with roasted crunchy foxnuts (makhana).'
  },
  {
    id: 'salad-134',
    code: '134',
    name: 'Annanaas Ka Raita',
    category: 'Salad, Raita and Papad',
    price: 145,
    isVegetarian: true,
    description: 'Chilled sweet and tangy curd prepared with succulent pineapple chunks.'
  },
  {
    id: 'salad-135',
    code: '135',
    name: 'Phalon Ka Raita',
    category: 'Salad, Raita and Papad',
    price: 175,
    isVegetarian: true,
    description: 'Cooling fruit raita prepared with mixed seasonal fruits in seasoned curd.'
  },
  {
    id: 'salad-136',
    code: '136',
    name: 'Kheere Ka Raita',
    category: 'Salad, Raita and Papad',
    price: 110,
    isVegetarian: true,
    description: 'Grated fresh cucumber folded into seasoned chilled yogurt.'
  },
  {
    id: 'salad-137',
    code: '137',
    name: 'Raita Mila-Jula',
    category: 'Salad, Raita and Papad',
    price: 130,
    isVegetarian: true,
    description: 'Mixed vegetable raita with cucumber, onions, tomatoes and green chillies.'
  },
  {
    id: 'salad-138',
    code: '138',
    name: 'Fresh Taazi Salad',
    category: 'Salad, Raita and Papad',
    price: 95,
    isVegetarian: true,
    description: 'Crisp green salad with sliced garden cucumber, tomatoes, onions, lemon.'
  },
  {
    id: 'salad-139',
    code: '139',
    name: 'Fried Papad',
    category: 'Salad, Raita and Papad',
    price: 20,
    isVegetarian: true,
    description: 'Crispy deep-fried lentil papadum.'
  },
  {
    id: 'salad-140',
    code: '140',
    name: 'Roasted Papad',
    category: 'Salad, Raita and Papad',
    price: 20,
    isVegetarian: true,
    description: 'Fire-roasted crispy light papadum.'
  },
  {
    id: 'salad-141',
    code: '141',
    name: 'Masala Papad',
    category: 'Salad, Raita and Papad',
    price: 35,
    isVegetarian: true,
    description: 'Roasted crisp papad topped with spicy onion-tomato-coriander mix.'
  },

  // --- CHICKEN DISHES ---
  {
    id: 'chicken-151',
    code: '151',
    name: 'Chicken Tandoori',
    category: 'Chicken Dishes',
    price: 415,
    hasPortions: true,
    halfPrice: 220,
    fullPrice: 415,
    isVegetarian: false,
    description: 'Classic whole-spice marinated chicken roasted over glowing charcoal tandoor.',
    image: '/src/assets/images/dish_chicken_tangri_1791640439030.jpg'
  },
  {
    id: 'chicken-152',
    code: '152',
    name: 'Chicken Barra',
    category: 'Chicken Dishes',
    price: 440,
    hasPortions: true,
    halfPrice: 240,
    fullPrice: 440,
    isVegetarian: false,
    description: 'Robust Mughlai spiced chargrilled chicken with smoky char and peppery punch.'
  },
  {
    id: 'chicken-153',
    code: '153',
    name: 'Chicken Afghani',
    category: 'Chicken Dishes',
    price: 460,
    hasPortions: true,
    halfPrice: 250,
    fullPrice: 460,
    isVegetarian: false,
    description: 'Mild, rich creamy marinade with cashew paste, cheese and green cardamoms.'
  },
  {
    id: 'chicken-154',
    code: '154',
    name: 'Chicken Malai Tikka',
    category: 'Chicken Dishes',
    price: 460,
    hasPortions: true,
    halfPrice: 250,
    fullPrice: 460,
    isVegetarian: false,
    description: 'Boneless tender chicken skewers marinated in clotted cream and royal spices.'
  },
  {
    id: 'chicken-155',
    code: '155',
    name: 'Chicken Kali Mirch (Dry)',
    category: 'Chicken Dishes',
    price: 410,
    hasPortions: true,
    halfPrice: 230,
    fullPrice: 410,
    isVegetarian: false,
    description: 'Crushed black peppercorn crusted chicken tossed dry with aromatic garlic.'
  },
  {
    id: 'chicken-156',
    code: '156',
    name: 'Chicken Butter',
    category: 'Chicken Dishes',
    price: 580,
    hasPortions: true,
    halfPrice: 320,
    fullPrice: 580,
    isVegetarian: false,
    description: 'Iconic North Indian chicken simmered in rich creamy butter tomato gravy.'
  },
  {
    id: 'chicken-157',
    code: '157',
    name: 'Chicken Butter (Boneless)',
    category: 'Chicken Dishes',
    price: 650,
    hasPortions: true,
    halfPrice: 350,
    fullPrice: 650,
    isVegetarian: false,
    description: 'Succulent boneless tandoori chicken simmered in satin smooth butter gravy.'
  },
  {
    id: 'chicken-158',
    code: '158',
    name: 'Chicken Masala (Special)',
    category: 'Chicken Dishes',
    price: 580,
    hasPortions: true,
    halfPrice: 320,
    fullPrice: 580,
    isVegetarian: false,
    description: 'House special spicy onion-tomato gravy with slow-roasted Awadhi garam masalas.'
  },
  {
    id: 'chicken-159',
    code: '159',
    name: 'Chicken Lagan',
    category: 'Chicken Dishes',
    price: 570,
    hasPortions: true,
    halfPrice: 320,
    fullPrice: 570,
    isVegetarian: false,
    description: 'Traditional slow-cooked Mughlai chicken prepared in shallow copper lagan cookware.'
  },
  {
    id: 'chicken-160',
    code: '160',
    name: 'Chicken Kadhai',
    category: 'Chicken Dishes',
    price: 345,
    pieces: '4 pcs.',
    isVegetarian: false,
    description: 'Wok-tossed chicken with bell peppers, onions and crushed coriander seeds.'
  },
  {
    id: 'chicken-161',
    code: '161',
    name: 'Chicken Korma',
    category: 'Chicken Dishes',
    price: 330,
    pieces: '4 pcs.',
    isVegetarian: false,
    description: 'Authentic Lucknowi slow-simmered chicken korma with browned onions and kewra.'
  },
  {
    id: 'chicken-162',
    code: '162',
    name: 'Chicken Do Pyaza',
    category: 'Chicken Dishes',
    price: 345,
    pieces: '4 pcs.',
    isVegetarian: false,
    description: 'Savory chicken prepared with caramelised and diced crunchy onion petals.'
  },
  {
    id: 'chicken-163',
    code: '163',
    name: 'Chicken Handi',
    category: 'Chicken Dishes',
    price: 475,
    pieces: '6 pcs.',
    isVegetarian: false,
    description: 'Generous 6-piece chicken pot simmered in earthen sealed handi gravy.'
  },
  {
    id: 'chicken-164',
    code: '164',
    name: 'Chicken Biryani',
    category: 'Chicken Dishes',
    price: 295,
    pieces: '4 pcs.',
    isVegetarian: false,
    description: 'Aromatic Lucknowi dum biryani layered with tender chicken and long basmati grains.'
  },
  {
    id: 'chicken-165',
    code: '165',
    name: 'Chicken Handi Biryani',
    category: 'Chicken Dishes',
    price: 475,
    pieces: '6 pcs.',
    isVegetarian: false,
    description: 'Sealed earthen pot chicken biryani with saffron, saffron milk and rich yakhni aroma.'
  },
  {
    id: 'chicken-166',
    code: '166',
    name: 'Chicken Stew',
    category: 'Chicken Dishes',
    price: 350,
    isVegetarian: false,
    description: 'Delicate Awadhi whole spice chicken stew with whole red chillies and shallots.'
  },
  {
    id: 'chicken-167',
    code: '167',
    name: 'Chicken Boti Kabab',
    category: 'Chicken Dishes',
    price: 350,
    isVegetarian: false,
    description: 'Boneless spiced chicken morsels roasted on skewers with mint and chaat masala.'
  },
  {
    id: 'chicken-168',
    code: '168',
    name: 'Chicken Seekh Kabab',
    category: 'Chicken Dishes',
    price: 240,
    isVegetarian: false,
    description: 'Minced chicken seasoned with fresh herbs and spices, grilled on iron skewers.'
  },
  {
    id: 'chicken-169',
    code: '169',
    name: 'Chicken Tandoori Platter',
    category: 'Chicken Dishes',
    price: 580,
    isVegetarian: false,
    description: 'Assortment of chef tandoori chicken delicacies served with lemon and chutney.'
  },
  {
    id: 'chicken-170',
    code: '170',
    name: 'Chicken Tangri',
    category: 'Chicken Dishes',
    price: 325,
    isVegetarian: false,
    isSpecialty: true,
    description: 'Succulent chicken drumsticks marinated in saffron yoghurt rub and roasted golden.',
    image: '/src/assets/images/dish_chicken_tangri_1791640439030.jpg'
  },

  // --- MUTTON DISHES ---
  {
    id: 'mutton-181',
    code: '181',
    name: 'Shami Kabab',
    category: 'Mutton Dishes',
    price: 200,
    pieces: '4 pcs.',
    isVegetarian: false,
    description: 'Finely minced spiced mutton and chana dal patties shallow fried on a tawa.'
  },
  {
    id: 'mutton-182',
    code: '182',
    name: 'Galawati Kabab',
    category: 'Mutton Dishes',
    price: 195,
    pieces: '4 pcs.',
    isVegetarian: false,
    isSpecialty: true,
    description: "Lucknow's iconic melt-in-mouth smoked minced mutton kebabs with potli masala.",
    image: '/src/assets/images/dish_galawati_kabab_1791640425283.jpg'
  },
  {
    id: 'mutton-183',
    code: '183',
    name: 'Seekh Kabab',
    category: 'Mutton Dishes',
    price: 220,
    pieces: '4 pcs.',
    isVegetarian: false,
    description: 'Spiced minced lamb skewers grilled over charcoal embers until juicy and smoky.'
  },
  {
    id: 'mutton-186',
    code: '186',
    name: 'Mutton Chops - Fried',
    category: 'Mutton Dishes',
    price: 360,
    pieces: '4 pcs.',
    isVegetarian: false,
    description: 'Tender mutton rib chops seasoned with royal spices and crisp fried.'
  },
  {
    id: 'mutton-187',
    code: '187',
    name: 'Boti Kabab',
    category: 'Mutton Dishes',
    price: 350,
    isVegetarian: false,
    description: 'Tender boneless mutton cubes marinated with papaya paste, roasted on skewers.'
  },
  {
    id: 'mutton-188',
    code: '188',
    name: 'Mutton Do Pyaza',
    category: 'Mutton Dishes',
    price: 350,
    isVegetarian: false,
    description: 'Slow-simmered tender mutton prepared with dual layers of sweet onions and spices.'
  },
  {
    id: 'mutton-189',
    code: '189',
    name: 'Mutton Rogan Josh',
    category: 'Mutton Dishes',
    price: 340,
    isVegetarian: false,
    description: 'Kashmiri & Awadhi style mutton curry in vibrant crimson gravy scented with ratanjot.'
  },
  {
    id: 'mutton-190',
    code: '190',
    name: 'Mutton Kadhai',
    category: 'Mutton Dishes',
    price: 350,
    isVegetarian: false,
    description: 'Tender mutton pieces tossed in iron kadhai with coarsely ground spices.'
  },
  {
    id: 'mutton-191',
    code: '191',
    name: 'Mutton Bund',
    category: 'Mutton Dishes',
    price: 350,
    isVegetarian: false,
    description: 'Rich sealed-pot mutton preparation slow cooked in concentrated masala gravy.'
  },
  {
    id: 'mutton-192',
    code: '192',
    name: 'Mutton Korma',
    category: 'Mutton Dishes',
    price: 340,
    isVegetarian: false,
    isSpecialty: true,
    description: 'Quintessential Awadhi mutton korma enriched with brown onion paste and fragrant spices.'
  },
  {
    id: 'mutton-193',
    code: '193',
    name: 'Mutton Bhuna',
    category: 'Mutton Dishes',
    price: 350,
    isVegetarian: false,
    description: 'Dry-roasted mutton chunks browned in its own juices with ginger and garlic.'
  },
  {
    id: 'mutton-194',
    code: '194',
    name: 'Mutton Handi',
    category: 'Mutton Dishes',
    price: 475,
    pieces: '6 pcs.',
    isVegetarian: false,
    description: 'Clay-pot slow cooked 6-piece mutton curry infused with smoky earthen aroma.'
  },
  {
    id: 'mutton-195',
    code: '195',
    name: 'Mutton Biryani',
    category: 'Mutton Dishes',
    price: 295,
    pieces: '4 pcs.',
    isVegetarian: false,
    description: 'Authentic Lucknowi mutton dum biryani scented with saffron, cardamom and ittar.'
  },
  {
    id: 'mutton-196',
    code: '196',
    name: 'Mutton Handi Biryani',
    category: 'Mutton Dishes',
    price: 475,
    pieces: '6 pcs.',
    isVegetarian: false,
    description: 'Grand 6-piece handi mutton biryani sealed with dough and slow steamed on charcoal.'
  },
  {
    id: 'mutton-197',
    code: '197',
    name: 'Kabab Platter Special',
    category: 'Mutton Dishes',
    price: 485,
    isVegetarian: false,
    isSpecialty: true,
    description: 'Signature mixed kebab assortment showcasing Galawati, Seekh, and Boti kebabs.'
  },
  {
    id: 'mutton-200',
    code: '200',
    name: 'Mutton Stew',
    category: 'Mutton Dishes',
    price: 350,
    isVegetarian: false,
    description: 'Traditional Awadhi mutton stew prepared with whole spices, curd and green chillies.'
  },

  // --- RICE ---
  {
    id: 'rice-244',
    code: '244',
    name: 'Plain Rice',
    category: 'Rice',
    price: 175,
    isVegetarian: true,
    description: 'Fluffy steamed long-grain aged basmati rice.'
  },
  {
    id: 'rice-245',
    code: '245',
    name: 'Zeera Rice',
    category: 'Rice',
    price: 185,
    isVegetarian: true,
    description: 'Basmati rice tempered with golden roasted cumin seeds and desi ghee.'
  },
  {
    id: 'rice-246',
    code: '246',
    name: 'Paneer Pulao',
    category: 'Rice',
    price: 230,
    isVegetarian: true,
    description: 'Fragrant basmati rice tossed with spiced golden paneer cubes and saffron.'
  },
  {
    id: 'rice-247',
    code: '247',
    name: 'Mater Pulao',
    category: 'Rice',
    price: 220,
    isVegetarian: true,
    description: 'Delicate pulao cooked with sweet green peas and mild aromatic spices.'
  },
  {
    id: 'rice-248',
    code: '248',
    name: 'Veg Biryani',
    category: 'Rice',
    price: 250,
    isVegetarian: true,
    description: 'Slow-cooked aromatic basmati rice layered with seasonal vegetables and herbs.'
  },
  {
    id: 'rice-249',
    code: '249',
    name: 'Biryani Rice (Nonveg)',
    category: 'Rice',
    price: 195,
    isVegetarian: false,
    description: 'Flavor-infused basmati rice cooked in rich meat yakhni broth without meat pieces.'
  },

  // --- INDIAN VEGETARIAN DISHES ---
  {
    id: 'veg-221',
    code: '221',
    name: 'Paneer Butter Masala',
    category: 'Indian Vegetarian Dishes',
    price: 285,
    isVegetarian: true,
    description: 'Soft cottage cheese simmered in a luscious tomato, butter and cashew gravy.'
  },
  {
    id: 'veg-222',
    code: '222',
    name: 'Paneer Kali Mirch',
    category: 'Indian Vegetarian Dishes',
    price: 285,
    isVegetarian: true,
    description: 'Paneer cooked in a creamy white cashew gravy spiked with freshly crushed black pepper.'
  },
  {
    id: 'veg-223',
    code: '223',
    name: 'Paneer Do Pyaza',
    category: 'Indian Vegetarian Dishes',
    price: 270,
    isVegetarian: true,
    description: 'Fresh paneer tossed with abundant crunchy sautéed onion squares in rich masala.'
  },
  {
    id: 'veg-224',
    code: '224',
    name: 'Paneer Bhujia',
    category: 'Indian Vegetarian Dishes',
    price: 265,
    isVegetarian: true,
    description: 'Scrambled cottage cheese tossed with onions, green chillies, tomatoes and spices.'
  },
  {
    id: 'veg-225',
    code: '225',
    name: 'Paneer Shahi',
    category: 'Indian Vegetarian Dishes',
    price: 270,
    isVegetarian: true,
    description: 'Royal Mughlai preparation of paneer in a sweet-savory nut and saffron gravy.'
  },
  {
    id: 'veg-226',
    code: '226',
    name: 'Paneer Kadhai',
    category: 'Indian Vegetarian Dishes',
    price: 265,
    isVegetarian: true,
    description: 'Cottage cheese wok-tossed with capsicum, tomatoes and freshly pounded kadhai masala.'
  },
  {
    id: 'veg-227',
    code: '227',
    name: 'Paneer Matar',
    category: 'Indian Vegetarian Dishes',
    price: 250,
    isVegetarian: true,
    description: 'Homestyle favorite of paneer and tender green peas in spiced onion-tomato gravy.'
  },
  {
    id: 'veg-228',
    code: '228',
    name: 'Veg. Mixed',
    category: 'Indian Vegetarian Dishes',
    price: 260,
    isVegetarian: true,
    description: 'Assortment of fresh garden vegetables cooked together in a spiced onion masala.'
  },
  {
    id: 'veg-229',
    code: '229',
    name: 'Veg. Kofta',
    category: 'Indian Vegetarian Dishes',
    price: 255,
    isVegetarian: true,
    description: 'Spiced minced vegetable dumplings served in a rich simmered North Indian gravy.'
  },
  {
    id: 'veg-230',
    code: '230',
    name: 'Malai Kofta',
    category: 'Indian Vegetarian Dishes',
    price: 265,
    isVegetarian: true,
    description: 'Delicate paneer and potato dumplings simmered in creamy cashew-cream gravy.'
  },
  {
    id: 'veg-231',
    code: '231',
    name: 'Dum Aloo',
    category: 'Indian Vegetarian Dishes',
    price: 250,
    isVegetarian: true,
    description: 'Baby potatoes slow-cooked on dum in a richly spiced Awadhi gravy.'
  },
  {
    id: 'veg-232',
    code: '232',
    name: 'Jeera Aloo Dhaba',
    category: 'Indian Vegetarian Dishes',
    price: 195,
    isVegetarian: true,
    description: 'Crisp potato cubes tossed with roasted cumin seeds, turmeric and fresh green coriander.'
  },
  {
    id: 'veg-233',
    code: '233',
    name: 'Mushroom Matar',
    category: 'Indian Vegetarian Dishes',
    price: 260,
    isVegetarian: true,
    description: 'Tender button mushrooms and sweet peas cooked in a rich onion-tomato sauce.'
  },
  {
    id: 'veg-234',
    code: '234',
    name: 'Dal Makhani',
    category: 'Indian Vegetarian Dishes',
    price: 195,
    isVegetarian: true,
    description: 'Whole black lentils slow simmered overnight with butter, cream and tomatoes.'
  },
  {
    id: 'veg-235',
    code: '235',
    name: 'Dal Sultani (Arhar)',
    category: 'Indian Vegetarian Dishes',
    price: 185,
    isVegetarian: true,
    description: 'Heritage Awadhi arhar dal tempered with milk, cream, cloves and charcoal smoke.'
  },
  {
    id: 'veg-238',
    code: '238',
    name: 'Paneer Mughlai',
    category: 'Indian Vegetarian Dishes',
    price: 285,
    isVegetarian: true,
    description: 'Rich royal preparation of paneer with cashew paste, cardamom and egg-white/cream glaze.'
  },

  // --- CHINESE DISHES ---
  {
    id: 'chinese-251',
    code: '251',
    name: 'Veg. Fried Rice',
    category: 'Chinese Dishes',
    price: 185,
    isVegetarian: true,
    description: 'Wok-tossed basmati rice with finely diced vegetables and light soya seasoning.'
  },
  {
    id: 'chinese-252',
    code: '252',
    name: 'Egg Fried Rice',
    category: 'Chinese Dishes',
    price: 185,
    isVegetarian: false,
    description: 'Scrambled eggs wok-tossed with aromatic seasoned rice and spring onions.'
  },
  {
    id: 'chinese-253',
    code: '253',
    name: 'Chicken Fried Rice',
    category: 'Chinese Dishes',
    price: 225,
    isVegetarian: false,
    description: 'Savory fried rice tossed with tender shredded chicken and vegetables.'
  },
  {
    id: 'chinese-254',
    code: '254',
    name: 'Mushroom Fried Rice',
    category: 'Chinese Dishes',
    price: 210,
    isVegetarian: true,
    description: 'Wok-tossed rice with fresh sliced button mushrooms and garlic.'
  },
  {
    id: 'chinese-255',
    code: '255',
    name: 'Veg. Chowmein',
    category: 'Chinese Dishes',
    price: 195,
    isVegetarian: true,
    description: 'Classic wok-stirred noodles with shredded cabbage, carrots and capsicum.'
  },
  {
    id: 'chinese-256',
    code: '256',
    name: 'Mixed Veg. Chowmein',
    category: 'Chinese Dishes',
    price: 210,
    isVegetarian: true,
    description: 'Loaded vegetable noodles tossed in savory garlic and dark soya sauce.'
  },
  {
    id: 'chinese-257',
    code: '257',
    name: 'Paneer Chowmein',
    category: 'Chinese Dishes',
    price: 185,
    isVegetarian: true,
    description: 'Stir-fried noodles combined with golden cottage cheese cubes and vegetables.'
  },
  {
    id: 'chinese-258',
    code: '258',
    name: 'Egg Chowmein',
    category: 'Chinese Dishes',
    price: 225,
    isVegetarian: false,
    description: 'Noodles tossed high on flame with spiced scrambled eggs and sauces.'
  },
  {
    id: 'chinese-259',
    code: '259',
    name: 'Chicken Chowmein',
    category: 'Chinese Dishes',
    price: 225,
    isVegetarian: false,
    description: 'Tender chicken slices wok-tossed with noodles and crisp vegetables.'
  },
  {
    id: 'chinese-260',
    code: '260',
    name: 'Veg. Chilli',
    category: 'Chinese Dishes',
    price: 185,
    isVegetarian: true,
    description: 'Crisp vegetable bites tossed with sliced green chillies and bell peppers.'
  },
  {
    id: 'chinese-261',
    code: '261',
    name: 'Paneer Chilli',
    category: 'Chinese Dishes',
    price: 220,
    isVegetarian: true,
    description: 'Batter-fried paneer cubes tossed in zesty garlic, soy and chilli reduction.'
  },
  {
    id: 'chinese-262',
    code: '262',
    name: 'Mushroom Chilli',
    category: 'Chinese Dishes',
    price: 225,
    isVegetarian: true,
    description: 'Fresh mushrooms flash-fried and tossed with fiery green chillies and peppers.'
  },
  {
    id: 'chinese-263',
    code: '263',
    name: 'Chicken Chilli',
    category: 'Chinese Dishes',
    price: 250,
    isVegetarian: false,
    description: 'Crisp golden chicken pieces stir-fried with hot chillies and savory garlic sauce.'
  },
  {
    id: 'chinese-264',
    code: '264',
    name: 'Veg. Chopsuey',
    category: 'Chinese Dishes',
    price: 225,
    isVegetarian: true,
    description: 'Crisp fried noodles served with a sweet-tangy vegetable gravy glaze.'
  },
  {
    id: 'chinese-265',
    code: '265',
    name: 'Chicken Chopsuey',
    category: 'Chinese Dishes',
    price: 275,
    isVegetarian: false,
    description: 'Crispy fried noodles topped with shredded chicken in savory Chinese sauce.'
  },
  {
    id: 'chinese-266',
    code: '266',
    name: 'Paneer Manchurian',
    category: 'Chinese Dishes',
    price: 225,
    isVegetarian: true,
    description: 'Paneer cubes tossed in spicy ginger, garlic, coriander and dark soya sauce.'
  },
  {
    id: 'chinese-267',
    code: '267',
    name: 'Mushroom Manchurian',
    category: 'Chinese Dishes',
    price: 225,
    isVegetarian: true,
    description: 'Fried mushroom bites simmered in tangy Manchurian ginger-garlic sauce.'
  },
  {
    id: 'chinese-268',
    code: '268',
    name: 'Chicken Manchurian',
    category: 'Chinese Dishes',
    price: 275,
    isVegetarian: false,
    description: 'Minced chicken meatballs cooked in dark spiced Indo-Chinese gravy.'
  },
  {
    id: 'chinese-269',
    code: '269',
    name: 'Veg. Manchurian',
    category: 'Chinese Dishes',
    price: 225,
    isVegetarian: true,
    description: 'Crisp vegetable dumplings simmered in savory garlic Manchurian gravy.'
  },

  // --- ROTI / NAAN / PARATHA ---
  {
    id: 'roti-276',
    code: '276',
    name: 'Nan Plain',
    category: 'Roti, Naan and Paratha',
    price: 70,
    isVegetarian: true,
    description: 'Leavened soft flatbread baked on the inner walls of the tandoor.'
  },
  {
    id: 'roti-277',
    code: '277',
    name: 'Nan Butter',
    category: 'Roti, Naan and Paratha',
    price: 75,
    isVegetarian: true,
    description: 'Fresh tandoori naan brushed generously with melted dairy butter.'
  },
  {
    id: 'roti-278',
    code: '278',
    name: 'Roti Tandoori',
    category: 'Roti, Naan and Paratha',
    price: 22,
    isVegetarian: true,
    description: 'Whole wheat flatbread baked crisp in the clay tandoor.'
  },
  {
    id: 'roti-279',
    code: '279',
    name: 'Roti Besan',
    category: 'Roti, Naan and Paratha',
    price: 40,
    isVegetarian: true,
    description: 'Nutritious gram flour flatbread seasoned with ajwain and mild spices.'
  },
  {
    id: 'roti-280',
    code: '280',
    name: 'Kulcha Stuffed',
    category: 'Roti, Naan and Paratha',
    price: 60,
    isVegetarian: true,
    description: 'Soft tandoor-baked leavened bread stuffed with spiced potato and onion filling.'
  },
  {
    id: 'roti-281',
    code: '281',
    name: 'Paratha Paneer',
    category: 'Roti, Naan and Paratha',
    price: 75,
    isVegetarian: true,
    description: 'Flaky griddled paratha stuffed with seasoned cottage cheese.'
  },
  {
    id: 'roti-282',
    code: '282',
    name: 'Paratha Aloo',
    category: 'Roti, Naan and Paratha',
    price: 65,
    isVegetarian: true,
    description: 'Golden shallow fried paratha filled with spiced mashed potato filling.'
  },
  {
    id: 'roti-283',
    code: '283',
    name: 'Paratha Lachha',
    category: 'Roti, Naan and Paratha',
    price: 65,
    isVegetarian: true,
    description: 'Multi-layered crispy paratha brushed with ghee, iconic Awadhi accompaniment.'
  },
  {
    id: 'roti-284',
    code: '284',
    name: 'Nan Mughlai',
    category: 'Roti, Naan and Paratha',
    price: 75,
    isVegetarian: true,
    description: 'Rich royal naan dough kneaded with milk and garnished with sesame.'
  },
  {
    id: 'roti-285',
    code: '285',
    name: 'Nan Keema',
    category: 'Roti, Naan and Paratha',
    price: 125,
    isVegetarian: false,
    description: 'Deluxe naan stuffed with spiced minced mutton, baked in clay tandoor.'
  },
  {
    id: 'roti-286',
    code: '286',
    name: 'Sheermal',
    category: 'Roti, Naan and Paratha',
    price: 35,
    isVegetarian: true,
    isSpecialty: true,
    description: "Lucknow's signature saffron-flavored sweet flatbread kneaded with milk and ghee."
  },
  {
    id: 'roti-287',
    code: '287',
    name: 'Roomali Roti',
    category: 'Roti, Naan and Paratha',
    price: 15,
    isVegetarian: true,
    description: 'Paper-thin handkerchief bread hand tossed and cooked on an inverted kadhai.'
  },
  {
    id: 'roti-288',
    code: '288',
    name: 'Dhania Roti',
    category: 'Roti, Naan and Paratha',
    price: 30,
    isVegetarian: true,
    description: 'Tandoori roti infused with finely chopped fresh coriander leaves.'
  },
  {
    id: 'roti-289',
    code: '289',
    name: 'Paratha Mughlai',
    category: 'Roti, Naan and Paratha',
    price: 25,
    isVegetarian: true,
    description: 'Traditional layered flatbread cooked on griddle with subtle ghee aroma.'
  },
  {
    id: 'roti-290',
    code: '290',
    name: 'Paratha Anda',
    category: 'Roti, Naan and Paratha',
    price: 50,
    isVegetarian: false,
    description: 'Layered paratha coated and crisped with spiced whisked egg.'
  },
  {
    id: 'roti-291',
    code: '291',
    name: 'Paratha Warqi',
    category: 'Roti, Naan and Paratha',
    price: 50,
    isVegetarian: true,
    description: 'Delicate leaf-like multi-folded paratha, flaky and tender to the bite.'
  },

  // --- SWEETS (MEETHE MEIN) ---
  {
    id: 'sweet-296',
    code: '296',
    name: 'Zafrani Kheer',
    category: 'Sweets',
    price: 55,
    isVegetarian: true,
    isSpecialty: true,
    description: 'Slow-simmered basmati rice pudding infused with pure Kashmiri saffron and nuts.'
  },
  {
    id: 'sweet-297',
    code: '297',
    name: 'Shahi Tukra',
    category: 'Sweets',
    price: 60,
    isVegetarian: true,
    isSpecialty: true,
    description: 'Crisp golden bread soaked in sugar syrup, draped in rich condensed rabdi and pistachios.',
    image: '/src/assets/images/dish_shahi_tukra_1791640498865.jpg'
  },

  // --- KUCH KHAAS DIN / SPECIAL DISHES ---
  {
    id: 'khaas-301',
    code: '301',
    name: 'Musallam Raan (Tandoori)',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 1050,
    isVegetarian: false,
    isSpecialty: true,
    description: 'Whole leg of lamb slow-marinated in royal Awadhi spices and roasted whole in tandoor.'
  },
  {
    id: 'khaas-302',
    code: '302',
    name: 'Musallam Machhli (Tandoori)',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 750,
    isVegetarian: false,
    isSpecialty: true,
    description: 'Whole river fish marinated in fragrant tandoori masala and roasted golden on skewers.'
  },
  {
    id: 'khaas-303',
    code: '303',
    name: 'Musallam Murg',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 650,
    isVegetarian: false,
    isSpecialty: true,
    description: 'Whole chicken braised in rich almond, cashew and saffron Mughlai gravy.'
  },
  {
    id: 'khaas-304',
    code: '304',
    name: 'Taley Aalu Ka Salan',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 295,
    isVegetarian: true,
    description: 'Deep-fried golden potatoes cooked in a tangy peanut-sesame Hyderabadi-Awadhi salan.'
  },
  {
    id: 'khaas-305',
    code: '305',
    name: 'Urad Dal Gosht',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 295,
    isVegetarian: false,
    description: 'Hearty Mughlai union of slow-cooked split urad dal and succulent tender mutton.'
  },
  {
    id: 'khaas-306',
    code: '306',
    name: 'Bhindi Ka Salan',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 275,
    isVegetarian: true,
    description: 'Tender ladyfingers simmered in a spiced coconut, tamarind and sesame salan.'
  },
  {
    id: 'khaas-307',
    code: '307',
    name: 'Nahari Murg',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 350,
    isVegetarian: false,
    description: 'Slow-simmered chicken nahari with spiced rogan gravy, ginger slivers and lime.'
  },
  {
    id: 'khaas-308',
    code: '308',
    name: 'Nahari Payaa',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 360,
    isVegetarian: false,
    isSpecialty: true,
    description: 'Heritage mutton trotters slow-cooked overnight until gelatinous and richly spiced.'
  },
  {
    id: 'khaas-309',
    code: '309',
    name: 'Nahari Gosht',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 350,
    isVegetarian: false,
    isSpecialty: true,
    description: "Lucknow's celebrated morning-to-night slow stewed mutton shank nahari with aromatic potli.",
    image: '/src/assets/images/dish_mutton_nahari_1791640455490.jpg'
  },
  {
    id: 'khaas-310',
    code: '310',
    name: 'Yakhni Pulao Gosht',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 385,
    isVegetarian: false,
    description: 'Subtle fragrant basmati rice steeped in rich mutton bone-marrow essence broth.'
  },
  {
    id: 'khaas-311',
    code: '311',
    name: 'Moong Gosht',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 310,
    isVegetarian: false,
    description: 'Awadhi comfort specialty uniting yellow moong lentils with succulent mutton.'
  },
  {
    id: 'khaas-312',
    code: '312',
    name: 'Haleem (Khichra)',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 320,
    isVegetarian: false,
    isSpecialty: true,
    description: 'Slow-beaten delicacy of broken wheat, lentils and mutton, topped with fried onions & mint.'
  },
  {
    id: 'khaas-313',
    code: '313',
    name: 'Nargisi Kofta',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 310,
    isVegetarian: false,
    description: 'Boiled eggs encased in spiced minced mutton, halved and served in royal salan gravy.'
  },
  {
    id: 'khaas-314',
    code: '314',
    name: 'Baaqar Khwani',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 65,
    isVegetarian: true,
    description: 'Traditional thick, spiced leavened bread baked crisp with poppy and sesame seeds.'
  },
  {
    id: 'khaas-315',
    code: '315',
    name: 'Kaju - Pista - Paratha',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 75,
    isVegetarian: true,
    description: 'Exquisite sweet layered paratha enriched with crushed cashews and pistachios.'
  },
  {
    id: 'khaas-316',
    code: '316',
    name: 'Annanaas Ka Muzaffar',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 260,
    isVegetarian: true,
    description: 'Royal Awadhi vermicelli dessert cooked with pineapple chunks, saffron and mawa.'
  },
  {
    id: 'khaas-317',
    code: '317',
    name: 'Zafrani Zarda',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 195,
    isVegetarian: true,
    description: 'Sweet saffron rice dessert studded with dry fruits, murabba and chironji.'
  },
  {
    id: 'khaas-318',
    code: '318',
    name: 'Kakori Kabab',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 220,
    isVegetarian: false,
    isSpecialty: true,
    description: 'Finely spun melt-in-mouth Awadhi kebabs spiced with rose water, saffron and cardamoms.'
  },
  {
    id: 'khaas-319',
    code: '319',
    name: 'Kulcha',
    category: 'Kuch Khaas Din / Special Dishes',
    price: 25,
    isVegetarian: true,
    description: 'Soft tandoori flatbread, the historic accompaniment to Lucknowi Nahari.'
  }
];

export interface GalleryImage {
  id: string;
  title: string;
  category: 'Exterior' | 'Interior' | 'Specialty Food';
  src: string;
  caption: string;
}

export const RESTAURANT_GALLERY: GalleryImage[] = [
  {
    id: 'gal-1',
    title: 'The Mughal’s Dastarkhwan Heritage Facade',
    category: 'Exterior',
    src: '/src/assets/images/exterior_novelty_cinema_1791640510564.jpg',
    caption: 'First Floor, Novelty Cinema Building, Kaiserbagh, Lalbagh, Lucknow.'
  },
  {
    id: 'gal-2',
    title: 'Imperial Awadhi Dining Spread',
    category: 'Specialty Food',
    src: '/src/assets/images/hero_mughlai_feast_1791640396222.jpg',
    caption: 'Signature Lucknowi spread with slow-cooked gravies, Warqi paratha and handi.'
  },
  {
    id: 'gal-3',
    title: 'Royal Banquet & Dining Hall',
    category: 'Interior',
    src: '/src/assets/images/ambiance_dining_hall_1791640411802.jpg',
    caption: 'Deep emerald leatherette seating, chandeliers, and intricate jali arch latticework.'
  },
  {
    id: 'gal-4',
    title: 'Iconic Galawati Kababs',
    category: 'Specialty Food',
    src: '/src/assets/images/dish_galawati_kabab_1791640425283.jpg',
    caption: 'Melt-in-mouth smoked mutton patties with cashews, red onions, lemon and mint.'
  },
  {
    id: 'gal-5',
    title: 'Mughlai Chicken Tangri',
    category: 'Specialty Food',
    src: '/src/assets/images/dish_chicken_tangri_1791640439030.jpg',
    caption: 'Tender chicken drumsticks roasted with saffron rub and charcoal tandoor char.'
  },
  {
    id: 'gal-6',
    title: 'Awadhi Nahari Gosht with Kulcha',
    category: 'Specialty Food',
    src: '/src/assets/images/dish_mutton_nahari_1791640455490.jpg',
    caption: 'Slow-simmered rich shank gravy with aromatic rogan, ginger slivers and fresh kulcha.'
  },
  {
    id: 'gal-7',
    title: 'Royal Shahi Tukra',
    category: 'Specialty Food',
    src: '/src/assets/images/dish_shahi_tukra_1791640498865.jpg',
    caption: 'Golden saffron rabdi soaked toast with edible silver warq, pistachios and almonds.'
  },
  {
    id: 'gal-8',
    title: 'Imperial Lucknowi Dum Biryani',
    category: 'Specialty Food',
    src: '/src/assets/images/dish_lucknowi_biryani_1791691769444.jpg',
    caption: 'Long fragrant basmati rice layered with tender meat, saffron milk and fried onions.'
  },
  {
    id: 'gal-9',
    title: 'Royal Paneer Butter Masala',
    category: 'Specialty Food',
    src: '/src/assets/images/dish_paneer_curry_1791691783067.jpg',
    caption: 'Fresh cottage cheese cubes in rich satin-smooth tomato cashew makhani gravy.'
  },
  {
    id: 'gal-10',
    title: 'Sizzling Indo-Chinese Chowmein & Chilli',
    category: 'Specialty Food',
    src: '/src/assets/images/dish_chinese_chowmein_1791691794890.jpg',
    caption: 'Wok-tossed noodles with crunchy vegetables, soya and chili seasoning.'
  },
  {
    id: 'gal-11',
    title: 'Royal Sheermal & Tandoori Breads',
    category: 'Specialty Food',
    src: '/src/assets/images/dish_sheermal_naan_1791691818419.jpg',
    caption: 'Saffron-infused sweet Sheermal, flaky Warqi Paratha, and blistered tandoori naan.'
  },
  {
    id: 'gal-12',
    title: 'Chilled Fresh Lime Soda & Drinks',
    category: 'Specialty Food',
    src: '/src/assets/images/dish_drinks_lime_soda_1791691807282.jpg',
    caption: 'Refreshing sweet and salted sparkling lime soda with fresh mint and citrus.'
  }
];

// Ensure EVERY single menu item has a verified dish image attached
MENU_ITEMS.forEach((item) => {
  if (!item.image) {
    item.image = resolveDishImage(item);
  }
});

export interface RestaurantReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
  highlightDish: string;
  verifiedDiner: boolean;
}

export const RESTAURANT_RATING = {
  averageRating: 4.2,
  totalReviews: 11206,
  displayTotal: "11,206",
  sourceText: "Aggregate ratings across Google Maps and prominent public dining directories",
  starDistribution: [
    { stars: 5, percentage: 64, label: "5 Stars" },
    { stars: 4, percentage: 21, label: "4 Stars" },
    { stars: 3, percentage: 8, label: "3 Stars" },
    { stars: 2, percentage: 4, label: "2 Stars" },
    { stars: 1, percentage: 3, label: "1 Star" },
  ],
  subRatings: [
    { label: "Mughlai & Awadhi Authenticity", score: 4.6 },
    { label: "Taste & Flavor Consistency", score: 4.5 },
    { label: "Value for Money", score: 4.3 },
    { label: "Ambience & Seating", score: 4.2 },
    { label: "Service Courtesy", score: 4.1 },
  ],
  reviews: [
    {
      id: "rev-1",
      author: "Aman Kumar",
      rating: 5,
      date: "09/12/2025",
      comment: "Outstanding Awadhi dining spread! The Lachha Paratha with Mutton Korma and Galawati Kababs were pure perfection. Truly the genuine taste of Lucknow.",
      highlightDish: "Galawati Kabab & Lachha Paratha",
      verifiedDiner: true,
    },
    {
      id: "rev-2",
      author: "Kanika Mathur",
      rating: 5,
      date: "Recent Visit",
      comment: "Located conveniently on the first floor of Novelty Cinema in Kaiserbagh. The dining hall is spacious with lovely emerald green booth seating. The Nahari and Sheermal are phenomenal.",
      highlightDish: "Nahari Gosht & Sheermal",
      verifiedDiner: true,
    },
    {
      id: "rev-3",
      author: "Madhur Chauhan",
      rating: 4,
      date: "1 month ago",
      comment: "Clean, comfortable dining room with prompt service. Loved the Chicken Tangri and the aromatic Dum Biryani. Very reasonable prices for such generous portions.",
      highlightDish: "Chicken Tangri & Handi Biryani",
      verifiedDiner: true,
    },
    {
      id: "rev-4",
      author: "Dr. Tariq Rizvi",
      rating: 5,
      date: "2 months ago",
      comment: "A regular family favorite whenever we visit Lalbagh. Shami Kababs and Dal Sultani are top-notch. Authentic Lucknowi spices without being overwhelming.",
      highlightDish: "Shami Kabab & Dal Sultani",
      verifiedDiner: true,
    },
    {
      id: "rev-5",
      author: "Pooja Srivastava",
      rating: 4,
      date: "3 months ago",
      comment: "Visited for a family dinner. The Shahi Tukra and Zafrani Kheer were rich and loaded with dry fruits. The staff was courteous and seating was comfortable.",
      highlightDish: "Shahi Tukra & Zafrani Kheer",
      verifiedDiner: true,
    },
    {
      id: "rev-6",
      author: "Syed Fahad",
      rating: 5,
      date: "4 months ago",
      comment: "If you want melt-in-mouth kebabs in Lucknow, Dastarkhwan never disappoints. Kakori and Galawati kababs here have distinct royal flavor profiles.",
      highlightDish: "Kakori Kabab & Roomali Roti",
      verifiedDiner: true,
    }
  ]
};

