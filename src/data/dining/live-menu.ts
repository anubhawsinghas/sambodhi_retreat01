export interface LiveMenuItem {
  name: string;
  category: string;
  group:
    | 'special-asian'
    | 'cafe-breakfast'
    | 'tandoor-global'
    | 'indian-mains'
    | 'beverages-desserts';
  price: string;
  image: string;
  diet: 'veg' | 'non-veg' | 'both';
  bestseller?: boolean;
}

export interface LiveMenuCategoryGroup {
  id: LiveMenuItem['group'];
  label: string;
  subcategories: string[];
}

export const LIVE_MENU_GROUPS: LiveMenuCategoryGroup[] = [
  {
    id: 'special-asian',
    label: 'Special Menu & Asian',
    subcategories: ['Special Menu', 'Sushi Special', 'Sea Food', 'Asian', 'Caviar'],
  },
  {
    id: 'cafe-breakfast',
    label: 'Café & Breakfast',
    subcategories: [
      'Coffee',
      'Cafe Items',
      'Cafe Shake',
      'Fresh Juice & Acai Bowl',
      'Breakfast',
      'Egg Benedict',
    ],
  },
  {
    id: 'tandoor-global',
    label: 'Tandoor & Global',
    subcategories: [
      'Tandoor',
      'Chinese Delights',
      'Soup',
      'Pasta, Pizza, Burger & French Fries',
      'Naanizza',
    ],
  },
  {
    id: 'indian-mains',
    label: 'Indian Main Course',
    subcategories: [
      'Veg Indian Delights',
      'Non-Veg Indian Delights',
      'Rice & Dal',
      'Roti / Naan',
      'Salad',
      'Curd/Raita',
    ],
  },
  {
    id: 'beverages-desserts',
    label: 'Beverages & Desserts',
    subcategories: ['Beverages', 'Sweets & Dessert', 'Ice-Cream'],
  },
];

export const LIVE_MENU_ITEMS: LiveMenuItem[] = [
  // Special Menu & Asian
  {
    name: 'Volcano Sushi',
    category: 'Sushi Special',
    group: 'special-asian',
    price: '₹500',
    image: '/images/menu-images/volcano-sushi.webp',
    diet: 'non-veg',
    bestseller: true,
  },
  {
    name: 'Flame Salmon',
    category: 'Sushi Special',
    group: 'special-asian',
    price: '₹499',
    image: '/images/menu-images/flame-salmon.webp',
    diet: 'non-veg',
    bestseller: true,
  },
  {
    name: 'Veg Sushi',
    category: 'Sushi Special',
    group: 'special-asian',
    price: '₹499',
    image: '/images/menu-images/veg-sushi.webp',
    diet: 'veg',
  },
  {
    name: 'Dragon Roll',
    category: 'Sushi Special',
    group: 'special-asian',
    price: '₹350',
    image: '/images/menu-images/dragon-roll.webp',
    diet: 'non-veg',
  },
  {
    name: 'Sushi Platter',
    category: 'Sushi Special',
    group: 'special-asian',
    price: '₹799',
    image: '/images/menu-images/paneer-tikka-sushi.webp',
    diet: 'both',
    bestseller: true,
  },
  {
    name: 'Prawns Masala',
    category: 'Sea Food',
    group: 'special-asian',
    price: '₹499',
    image: '/images/menu-images/prawns-masala.webp',
    diet: 'non-veg',
  },
  {
    name: 'Chicken Satay',
    category: 'Asian',
    group: 'special-asian',
    price: '₹350',
    image: '/images/menu-images/chicken-satay.webp',
    diet: 'non-veg',
  },

  // Café & Breakfast
  {
    name: 'Avocado Toast with Poached Egg',
    category: 'Breakfast',
    group: 'cafe-breakfast',
    price: '₹450',
    image: '/images/menu-images/avocado-toast-with-poached-egg.webp',
    diet: 'non-veg',
    bestseller: true,
  },
  {
    name: 'Vada Pav',
    category: 'Cafe Items',
    group: 'cafe-breakfast',
    price: '₹150',
    image: '/images/menu-images/vada-pav.webp',
    diet: 'veg',
  },
  {
    name: 'Paw Bhaji',
    category: 'Cafe Items',
    group: 'cafe-breakfast',
    price: '₹250',
    image: '/images/menu-images/paw-bhaji.webp',
    diet: 'veg',
  },
  {
    name: 'Veg Club Sandwich',
    category: 'Cafe Items',
    group: 'cafe-breakfast',
    price: '₹280',
    image: '/images/menu-images/veg-club-sandwich.webp',
    diet: 'veg',
  },
  {
    name: 'Non Veg Club Sandwich',
    category: 'Cafe Items',
    group: 'cafe-breakfast',
    price: '₹299',
    image: '/images/menu-images/club-sandwich-veg-non-veg.webp',
    diet: 'non-veg',
  },
  {
    name: 'Garlic Bread',
    category: 'Cafe Items',
    group: 'cafe-breakfast',
    price: '₹150',
    image: '/images/menu-images/garlic-naan.webp',
    diet: 'veg',
  },

  // Tandoor & Global
  {
    name: 'Chicken Malai Tikka',
    category: 'Tandoor',
    group: 'tandoor-global',
    price: '₹340',
    image: '/images/menu-images/chicken-malai-tikka.webp',
    diet: 'non-veg',
    bestseller: true,
  },
  {
    name: 'Chicken Reshmi Kabab',
    category: 'Tandoor',
    group: 'tandoor-global',
    price: '₹340',
    image: '/images/menu-images/chicken-reshmi-kabab.webp',
    diet: 'non-veg',
  },
  {
    name: 'Chicken Tandoori (Half / Full)',
    category: 'Tandoor',
    group: 'tandoor-global',
    price: '₹320 / ₹580',
    image: '/images/menu-images/chicken-tandoori-half-full.webp',
    diet: 'non-veg',
    bestseller: true,
  },
  {
    name: 'Paneer Tikka',
    category: 'Tandoor',
    group: 'tandoor-global',
    price: '₹300',
    image: '/images/menu-images/paneer-tikka.webp',
    diet: 'veg',
    bestseller: true,
  },
  {
    name: 'Mix Veg. Kabab',
    category: 'Tandoor',
    group: 'tandoor-global',
    price: '₹300',
    image: '/images/menu-images/mix-veg-kabab.webp',
    diet: 'veg',
  },
  {
    name: 'Masala Papad',
    category: 'Tandoor',
    group: 'tandoor-global',
    price: '₹90',
    image: '/images/menu-images/masala-papad.webp',
    diet: 'veg',
  },
  {
    name: 'Chicken Pakora',
    category: 'Starter',
    group: 'tandoor-global',
    price: '₹350',
    image: '/images/menu-images/chicken-65.webp',
    diet: 'non-veg',
  },
  {
    name: 'Tom Yum Soup',
    category: 'Soup',
    group: 'tandoor-global',
    price: '₹250',
    image: '/images/menu-images/tom-yum-soup.webp',
    diet: 'both',
  },
  {
    name: 'Spaghetti Arrabbiata (Veg / Chicken / Prawn)',
    category: 'Pasta, Pizza, Burger & French Fries',
    group: 'tandoor-global',
    price: '₹350 / ₹400 / ₹450',
    image: '/images/menu-images/spaghetti-arrabbiata-veg-chicken-prawn.webp',
    diet: 'both',
  },
  {
    name: 'Halloumi Cheese Burger',
    category: 'Pasta, Pizza, Burger & French Fries',
    group: 'tandoor-global',
    price: '₹400',
    image: '/images/menu-images/haloomi-cheese-burger.webp',
    diet: 'veg',
  },

  // Indian Main Course
  {
    name: 'Shahi Paneer',
    category: 'Veg Indian Delights',
    group: 'indian-mains',
    price: '₹350',
    image: '/images/menu-images/shahi-paneer.webp',
    diet: 'veg',
    bestseller: true,
  },
  {
    name: 'Paneer Tikka Masala',
    category: 'Veg Indian Delights',
    group: 'indian-mains',
    price: '₹350',
    image: '/images/menu-images/paneer-tikka-masala.webp',
    diet: 'veg',
  },
  {
    name: 'Paneer Lababdar',
    category: 'Veg Indian Delights',
    group: 'indian-mains',
    price: '₹350',
    image: '/images/menu-images/paneer-lababdar.webp',
    diet: 'veg',
    bestseller: true,
  },
  {
    name: 'Palak Paneer',
    category: 'Veg Indian Delights',
    group: 'indian-mains',
    price: '₹350',
    image: '/images/menu-images/palak-paneer.webp',
    diet: 'veg',
  },
  {
    name: 'Kaju Korma',
    category: 'Veg Indian Delights',
    group: 'indian-mains',
    price: '₹450',
    image: '/images/menu-images/kaju-korma.webp',
    diet: 'veg',
  },
  {
    name: 'Paneer Butter Masala',
    category: 'Veg Indian Delights',
    group: 'indian-mains',
    price: '₹280',
    image: '/images/menu-images/paneer-butter-masala.webp',
    diet: 'veg',
  },
  {
    name: 'Malai Kofta',
    category: 'Veg Indian Delights',
    group: 'indian-mains',
    price: '₹260',
    image: '/images/menu-images/malai-kofta.webp',
    diet: 'veg',
  },
  {
    name: 'Aloo Jeera',
    category: 'Veg Indian Delights',
    group: 'indian-mains',
    price: '₹170',
    image: '/images/menu-images/aloo-jeera.webp',
    diet: 'veg',
  },

  // Beverages & Desserts
  {
    name: 'Tea',
    category: 'Beverages',
    group: 'beverages-desserts',
    price: '₹70',
    image: '/images/menu-images/tea.webp',
    diet: 'veg',
  },
  {
    name: 'Regular Coffee',
    category: 'Beverages',
    group: 'beverages-desserts',
    price: '₹90',
    image: '/images/menu-images/regular-coffee.webp',
    diet: 'veg',
  },
  {
    name: 'Lassi (Sweet / Salt)',
    category: 'Beverages',
    group: 'beverages-desserts',
    price: '₹120',
    image: '/images/menu-images/lassi-sweet-salt.webp',
    diet: 'veg',
  },
  {
    name: 'Fresh Lime Soda / Water',
    category: 'Beverages',
    group: 'beverages-desserts',
    price: '₹230',
    image: '/images/menu-images/fresh-lime-soda-water.webp',
    diet: 'veg',
  },
  {
    name: 'Red Bull',
    category: 'Beverages',
    group: 'beverages-desserts',
    price: 'MRP + 5%',
    image: '/images/menu-images/red-bull.webp',
    diet: 'veg',
  },
  {
    name: 'Mineral Water',
    category: 'Beverages',
    group: 'beverages-desserts',
    price: '₹50 + 5%',
    image: '/images/menu-images/mineral-water.webp',
    diet: 'veg',
  },
  {
    name: 'Gulab Jamun',
    category: 'Sweets & Dessert',
    group: 'beverages-desserts',
    price: '₹140',
    image: '/images/menu-images/gulab-jamun.webp',
    diet: 'veg',
    bestseller: true,
  },
  {
    name: 'Choco Lava Cake',
    category: 'Sweets & Dessert',
    group: 'beverages-desserts',
    price: '₹350',
    image: '/images/menu-images/choco-lava-cake.webp',
    diet: 'veg',
    bestseller: true,
  },
  {
    name: 'Brownie with Ice Cream',
    category: 'Sweets & Dessert',
    group: 'beverages-desserts',
    price: '₹280',
    image: '/images/menu-images/brownie-with-ice-cream.webp',
    diet: 'veg',
  },
];
