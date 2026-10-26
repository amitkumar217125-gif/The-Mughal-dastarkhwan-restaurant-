/**
 * The Mughal's Dastarkhwan - Complete Menu Cards Data
 * Sourced from the verified menu sheets & royal summary card
 */
import menuCard1 from '../assets/images/menu_card_new_p1_1792233369820.jpg';
import menuCard2 from '../assets/images/menu_card_new_p2_1792233371641.jpg';
import menuCard3 from '../assets/images/menu_card_new_p3_1792233371979.jpg';

export interface MenuCard {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  aspectRatio: string;
  description: string;
  categoriesCovered: string[];
  highlights: string[];
}

export const MENU_CARDS: MenuCard[] = [
  {
    id: 'card-page-1',
    title: 'Complete Menu Card — Page 1',
    subtitle: 'Drinks, Veg & Non-Veg Soups, Salads, Chicken & Mutton Dishes',
    badge: 'Card 1 of 3',
    image: menuCard1,
    aspectRatio: '9/16',
    description: 'Scanned official menu card detailing Drinks (#101-#103), Vegetarian & Non-Vegetarian Soups (#111-#125), Fresh Salads, Raita & Papad (#131-#141), Chicken Specialties with Half & Full portions (#151-#170), and Awadhi Mutton Curries (#181-#200).',
    categoriesCovered: [
      'Drinks: Cold Drinks, Fresh Lime Soda, Mineral Water',
      'Soups: Sweet Corn, Manchow, Hot & Sour, Paya Shorba',
      'Salad & Raita: Green Salad, Boondi Raita, Veg Mix Raita, Papad',
      'Chicken Dishes: Butter Chicken, Korma, Kali Mirch Dry, Lagan',
      'Mutton Dishes: Stew, Korma, Rogan Josh, Chaap, Seekh, Boti',
    ],
    highlights: [
      'Official restaurant prices with Half & Full options',
      'Authentic slow-simmered Awadhi gravies',
      'Charcoal-grilled kebab and tawa specialties',
    ],
  },
  {
    id: 'card-page-2',
    title: 'Complete Menu Card — Page 2',
    subtitle: 'Chinese Delicacies, Tandoori Breads & Royal Meethe Mein',
    badge: 'Card 2 of 3',
    image: menuCard2,
    aspectRatio: '9/16',
    description: 'Scanned official menu card covering Indo-Chinese Fried Rice, Chowmein & Manchurian (#251-#269), authentic Tandoori Naan, Roomali Roti, Saffron Sheermal & Parathas (#276-#291), and traditional Meethe Mein desserts (#296-#297).',
    categoriesCovered: [
      'Chinese: Veg & Chicken Fried Rice, Chowmein, Hakka Noodles',
      'Chinese Starters: Chilli Chicken, Chilli Paneer, Manchurian',
      'Roti & Breads: Tandoori Roti, Roomali Roti, Butter Naan, Garlic Naan',
      'Royal Breads: Saffron Sheermal, Mughlai & Laccha Paratha, Kulcha',
      'Meethe Mein: Royal Shahi Tukda, Zafrani Kheer, Gulab Jamun, Phirni',
      'Indian Veg: Paneer Butter Masala, Shahi Paneer, Dal Makhani',
    ],
    highlights: [
      'Freshly baked tandoori breads & Awadhi sheermal',
      'Wok-tossed hot noodles & fiery chilli gravies',
      'Royal Lucknowi desserts made with pure khoya & saffron',
    ],
  },
  {
    id: 'card-page-3',
    title: 'Complete Menu Card — Page 3',
    subtitle: 'Kuch Khaas Din · Royal Awadhi Dastarkhwan Heritage Specials',
    badge: 'Card 3 of 3',
    image: menuCard3,
    aspectRatio: '9/16',
    description: 'The celebrated "Kuch Khaas Din" royal banquet menu featuring slow-cooked Awadhi heritage treasures: Musallam Raan (Tandoori Whole Leg of Mutton), Musallam Murgh, Nahari Gosht, Nahari Payaa, Haleem Khichra, Kakori Kabab, Baaqar Khwani, and Muzaffar.',
    categoriesCovered: [
      'Musallam Raan (Tandoori Whole Leg of Mutton) & Musallam Murgh',
      'Nahari Gosht (Rich Lamb Stew), Nahari Murgh & Nahari Payaa',
      'Haleem Khichra (Slow-Cooked Meat, Wheat & Lentil Delicacy)',
      'Kakori Kabab, Galawati Kabab, Shami Kabab & Boti Kabab',
      'Nargisi Kofta & Crisp Flaky Baaqar Khwani Bread',
      'Zafrani Zarda (Saffron Sweet Rice) & Annanaas Ka Muzaffar',
    ],
    highlights: [
      'Heritage Nawabi slow-cooked overnight preparations',
      'Aromatic potli masala with authentic saffron and rosewater',
      'Exclusive banquet specialties served for grand feasts',
    ],
  },
];
