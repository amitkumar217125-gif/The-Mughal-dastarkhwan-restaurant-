/**
 * The Mughal's Dastarkhwan - Verified Popular Dishes Data
 * Sourced directly from menu records and verified diner highlights
 */
import galawatiImg from '../assets/images/dish_popular_galawati_combo_1791877220031.jpg';
import muttonBiryaniImg from '../assets/images/dish_mutton_biryani_1791806786451.jpg';
import chickenBiryaniImg from '../assets/images/dish_popular_chicken_biryani_1791877220124.jpg';
import muttonKormaImg from '../assets/images/dish_popular_mutton_korma_1791877143774.jpg';
import muttonChopsImg from '../assets/images/dish_popular_mutton_chops_1791877144012.jpg';
import chickenKaliMirchImg from '../assets/images/dish_popular_kali_mirch_1791877083914.jpg';
import chickenLaganImg from '../assets/images/dish_popular_chicken_lagan_1791877083747.jpg';

export interface PopularDish {
  id: string;
  name: string;
  price: number;
  priceDisplay: string;
  category: string;
  image: string;
  badge: string;
  description: string;
  dinerHighlight?: string;
  isVegetarian: boolean;
}

export const POPULAR_DISHES: PopularDish[] = [
  {
    id: 'pop-galawati',
    name: 'Galawati Kebab',
    price: 195.0,
    priceDisplay: '₹195.00',
    category: 'Mutton Kebabs',
    image: galawatiImg,
    badge: 'Popular',
    description: 'Iconic Lucknowi melt-in-mouth minced mutton kebabs infused with royal potli spices and saffron.',
    dinerHighlight: 'Top rated for genuine Awadhi flavor and texture.',
    isVegetarian: false,
  },
  {
    id: 'pop-mutton-biryani',
    name: 'Mutton Biryani',
    price: 295.0,
    priceDisplay: '₹295.00',
    category: 'Rice & Biryani',
    image: muttonBiryaniImg,
    badge: 'Popular',
    description: 'Richly flavored aromatic long-grain basmati rice layered with marinated mutton pieces in a delicate blend of whole spices.',
    dinerHighlight: 'Fragrant saffron rice layered with juicy mutton.',
    isVegetarian: false,
  },
  {
    id: 'pop-chicken-biryani',
    name: 'Chicken Biryani',
    price: 295.0,
    priceDisplay: '₹295.00',
    category: 'Rice & Biryani',
    image: chickenBiryaniImg,
    badge: 'Popular',
    description: 'Savory chicken and rice dum dish with layers of succulent chicken, aromatic spices, and fried onion birista.',
    dinerHighlight: 'Steamed to perfection, served with raw onion rings & green chili.',
    isVegetarian: false,
  },
  {
    id: 'pop-mutton-korma',
    name: 'Mutton Korma',
    price: 340.0,
    priceDisplay: '₹340.00',
    category: 'Mutton Curries',
    image: muttonKormaImg,
    badge: 'Popular',
    description: 'Tender slow-cooked lamb in a rich, deeply spiced royal gravy glistening with aromatic rogan.',
    dinerHighlight: 'Pairs divinely with hot Roomali Roti or Sheermal.',
    isVegetarian: false,
  },
  {
    id: 'pop-mutton-chops',
    name: 'Mutton Chops',
    price: 360.0,
    priceDisplay: '₹360.00',
    category: 'Mutton Specialties',
    image: muttonChopsImg,
    badge: 'Popular',
    description: 'Crisp fried spiced mutton chops with a savory seasoned crust and tender meat along the bone handle.',
    dinerHighlight: 'A legendary Kaiserbagh crowd favorite.',
    isVegetarian: false,
  },
  {
    id: 'pop-chicken-kali-mirch',
    name: 'Chicken Kali Mirch Dry',
    price: 410.0,
    priceDisplay: '₹410.00',
    category: 'Chicken Specialties',
    image: chickenKaliMirchImg,
    badge: 'Popular',
    description: 'Succulent chicken tossed with coarsely crushed black peppercorns, aromatic green chillies, and ginger glaze.',
    dinerHighlight: 'Spicy, zesty, and intensely flavorful dry preparation.',
    isVegetarian: false,
  },
  {
    id: 'pop-chicken-lagan',
    name: 'Chicken Lagan',
    price: 570.0,
    priceDisplay: '₹570.00',
    category: 'Chicken Curries',
    image: chickenLaganImg,
    badge: 'Popular',
    description: 'Rich and flavorful chicken curry slow-cooked in traditional Awadhi wide-mouthed lagan vessel with cashews and herbs.',
    dinerHighlight: 'Royal banquet staple with velvety, rich gravy.',
    isVegetarian: false,
  },
];
