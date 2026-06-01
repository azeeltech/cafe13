import { MenuItem, Review, GalleryItem } from './types';

export const MENU_CATEGORIES = [
  { id: 'BREAKFAST', label: 'Breakfast', icon: 'Sunrise' },
  { id: 'LUNCH', label: 'Lunch', icon: 'Sun' },
  { id: 'DINNER', label: 'Dinner', icon: 'Moon' },
  { id: 'DRINKS', label: 'Drinks & Mocktails', icon: 'GlassWater' },
  { id: 'DESSERTS', label: 'Desserts & Sweets', icon: 'Cookie' },
  { id: 'COFFEE', label: 'Coffee Bar', icon: 'Coffee' },
  { id: 'SHAKES', label: 'Shakes', icon: 'Milk' },
  { id: 'PIZZA', label: 'Pizza & Flatbreads', icon: 'Pizza' },
  { id: 'PASTA', label: 'Artisanal Pasta', icon: 'Soup' },
  { id: 'SNACKS', label: 'Quick Snacks', icon: 'Utensils' },
];

export const MENU_ITEMS: Record<string, MenuItem[]> = {
  BREAKFAST: [
    {
      id: 'bf-1',
      name: 'Cafe 13 English Classic',
      price: 299,
      description: 'Sautéed mushrooms, grilled tomatoes, golden potato wedges, buttered artisanal sourdough, and scrambled free-range eggs.',
      image: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&q=80&w=600',
      rating: 4.8,
      tag: 'Chef Signature',
      isPopular: true
    },
    {
      id: 'bf-2',
      name: 'Avocado Toast with Poached Egg',
      price: 260,
      description: 'Chunky mashed seasoned avocado, cherry tomatoes, toasted pumpkin seeds, and a perfectly oozing soft-poached egg on locally baked multigrain.',
      image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=600',
      rating: 4.7,
      tag: 'Healthy Living',
      isPopular: false
    },
    {
      id: 'bf-3',
      name: 'Fluffy Golden Pancakes',
      price: 220,
      description: 'Three stacked hot buttermilk pancakes topped with rich whipped butter, fresh forest berries, and a generous drizzle of dark organic maple syrup.',
      image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&q=80&w=600',
      rating: 4.9,
      tag: 'Crowd Favorite',
      isPopular: true
    }
  ],
  LUNCH: [
    {
      id: 'lu-1',
      name: 'Paneer Butter Masala Bowl',
      price: 340,
      description: 'Delicately grilled cottage cheese cubes simmered in a luscious cashew-tomato gravy, served with fluffy basmati jeera rice & pickled onion rings.',
      image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=600',
      rating: 4.8,
      tag: 'Indian Premium',
      isPopular: true
    },
    {
      id: 'lu-2',
      name: 'Gourmet Grilled Chicken Breast Platter',
      price: 390,
      description: 'Herb-marinated chicken breast glazed with pepper jus, served alongside buttery garlic mashed potatoes and flame-roasted garden vegetables.',
      image: 'https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&q=80&w=600',
      rating: 4.9,
      tag: 'High Protein',
      isPopular: true
    },
    {
      id: 'lu-3',
      name: 'Artisanal Mediterranean Quinoa Bowl',
      price: 310,
      description: 'Fluffy organic quinoa tossed with Greek feta, kalamata olives, crunchy cucumber, mint, and a zesty home-crafted lemon-herb vinaigrette.',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600',
      rating: 4.6,
      tag: 'Diet Friendly'
    }
  ],
  DINNER: [
    {
      id: 'dn-1',
      name: 'Signature Mughlai Kofta Feast',
      price: 380,
      description: 'Soft almond-stuffed cottage cheese dumplings in a velvety royal saffron gravy. Accompanying laccha paratha and mint chutney.',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600',
      rating: 4.9,
      tag: 'Royal Special',
      isPopular: true
    },
    {
      id: 'dn-2',
      name: 'Pan-Seared Herb Fish Fillet',
      price: 395,
      description: 'Succulent river fish fillet pan-seared in an aromatic lemon-capers butter sauce, accompanied by garlic-sautéed broccoli and warm baby carrots.',
      image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&q=80&w=600',
      rating: 4.8,
      tag: 'Seafood Selection'
    },
    {
      id: 'dn-3',
      name: 'Classic Smoky Butter Chicken Roll Out',
      price: 360,
      description: 'Tandoori chicken shreds slow-simmered in smoky orange cream butter sauce. Layered on handmade flatbread with fresh coriander.',
      image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=600',
      rating: 4.7,
      isPopular: false
    }
  ],
  DRINKS: [
    {
      id: 'dr-1',
      name: 'Classic C13 Fresh Mint Mojito',
      price: 210,
      description: 'Fresh Patna mint leaves bruised with organic brown sugar, lime wedges, sparkling water, and crushed pure crystal ice cascade.',
      image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600',
      rating: 4.8,
      tag: 'Best Seller',
      isPopular: true
    },
    {
      id: 'dr-2',
      name: 'Chili Guava Cold Brew Infusion',
      price: 230,
      description: 'Pink guava extract blended with sparkling tonic oil and a splash of bird’s eye chili salt rim to elevate afternoon spirits.',
      image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?auto=format&fit=crop&q=80&w=600',
      rating: 4.6,
      tag: 'Spicy Kick'
    },
    {
      id: 'dr-3',
      name: 'Zesty Blue Curacao Breeze',
      price: 199,
      description: 'Electric blue curaçao splash layered with citrus cordial, sparkling sprite, and a cooling sliver of Patna ginger root.',
      image: 'https://images.unsplash.com/photo-1543007630-9710e4a00a20?auto=format&fit=crop&q=80&w=600',
      rating: 4.5,
      isPopular: false
    }
  ],
  DESSERTS: [
    {
      id: 'de-1',
      name: 'Decadent Fudgy Brownie with Ice Cream',
      price: 240,
      description: 'A warm, freshly baked Belgian chocolate brownie topped with premium imported vanilla bean gelato and warm cocoa syrup.',
      image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=600',
      rating: 4.9,
      tag: 'Patna No.1 Sweet',
      isPopular: true
    },
    {
      id: 'de-2',
      name: 'Sizzling Caramel Walnut Tart',
      price: 220,
      description: 'Buttery shortcrust shell overflowing with caramelized premium walnuts and toasted sea-salt flakes, baked to crunch perfection.',
      image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600',
      rating: 4.7
    },
    {
      id: 'de-3',
      name: 'Classic Creamy Tiramisu Cup',
      price: 260,
      description: 'Layers of premium espresso-soaked ladyfingers, velvety mascarpone sabayon, and a thick dusting of organic dark cocoa powder.',
      image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&q=80&w=600',
      rating: 4.8,
      tag: 'Luxurious Edition',
      isPopular: true
    }
  ],
  COFFEE: [
    {
      id: 'cf-1',
      name: 'Classic Hot Cappuccino',
      price: 180,
      description: 'Full-bodied single estate Indian espresso roast topped with perfectly micro-foamed hot velvet milk and a hand-dusted cocoa heart.',
      image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=600',
      rating: 4.9,
      tag: 'Daily Standard',
      isPopular: true
    },
    {
      id: 'cf-2',
      name: 'Aromatic Latte Macchiato',
      price: 195,
      description: 'Layered milk beverage featuring thick textured dairy, a slow-poured intense shot of arabica crema, and aromatic vanilla essence.',
      image: 'https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&q=80&w=600',
      rating: 4.8,
      isPopular: false
    },
    {
      id: 'cf-3',
      name: 'Spanish Rose Latte',
      price: 220,
      description: 'Velvety espresso steamed with organic rose-infused condensed milk, garnished with dried crimson edible Damascus rose petals.',
      image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=600',
      rating: 4.9,
      tag: 'Instagrammable',
      isPopular: true
    }
  ],
  SHAKES: [
    {
      id: 'sh-1',
      name: 'Double-Chocolate KitKat Shake',
      price: 260,
      description: 'Rich creamy milk thick-blended with crunchy chocolate KitKat bars, sweet hot fudge, and heavy mountain whipped cream clouds.',
      image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=600',
      rating: 4.9,
      tag: 'Legends Choice',
      isPopular: true
    },
    {
      id: 'sh-2',
      name: 'Luxurious Belgian Chocolate Shake',
      price: 250,
      description: 'Premium organic dark chocolate chips melted and blended into heavy vanilla cream, crowned by crispy cocoa dust spirals.',
      image: 'https://images.unsplash.com/photo-1579954115545-a95591f28bfc?auto=format&fit=crop&q=80&w=600',
      rating: 4.8,
      isPopular: false
    },
    {
      id: 'sh-3',
      name: 'Madagascar Vanilla Bean & Biscoff Shake',
      price: 270,
      description: 'Authentic imported vanilla bean pods blended with original Lotus Biscoff spread, caramel crunch, and biscoff biscuit wedges.',
      image: 'https://images.unsplash.com/photo-1534706936160-d5ee67737249?auto=format&fit=crop&q=80&w=600',
      rating: 4.8,
      tag: 'Trending Now',
      isPopular: true
    }
  ],
  PIZZA: [
    {
      id: 'pz-1',
      name: 'Royal Margherita with Pesto Swirl',
      price: 320,
      description: 'Fresh pulled premium mozzarella, local organic cherry tomatoes, fresh sweet basil leaves, and a gourmet hand-stretched olive oil crust.',
      image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=600',
      rating: 4.7,
      isPopular: false
    },
    {
      id: 'pz-2',
      name: 'Boring Road Spicy Chicken Supreme Pizza',
      price: 395,
      description: 'Shredded roasted tikka chicken, crunchy local bell peppers, hand-cut red onions, hot red paprika, and premium hot honey drizzle.',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&q=80&w=600',
      rating: 4.9,
      tag: 'Bestseller in Patna',
      isPopular: true
    },
    {
      id: 'pz-3',
      name: 'The C13 Overloaded Farmhouse Pizza',
      price: 360,
      description: 'Loaded with seasoned black olives, button mushrooms, baby corn, sweet corn, green capsicum, extra mozzarella, and wild dried oregano.',
      image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?auto=format&fit=crop&q=80&w=600',
      rating: 4.8,
      tag: 'Veg Feast',
      isPopular: true
    }
  ],
  PASTA: [
    {
      id: 'pa-1',
      name: 'Penne Arrabbiata Splendido',
      price: 290,
      description: 'Al dente Italian penne pasta slow-tossed in robust spicy garlic, crushed red chilies, Italian olive oil, and organic San Marzano tomatoes.',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=600',
      rating: 4.8,
      tag: 'Classic Italian',
      isPopular: true
    },
    {
      id: 'pa-2',
      name: 'Creamy Gourmet Alfredo Penne with Veggies',
      price: 310,
      description: 'A rich mixture of hot heavy cream, real grated parmesan cheese, premium butter, garden-picked broccoli florets, and sliced mushrooms.',
      image: 'https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&q=80&w=600',
      rating: 4.7,
      isPopular: false
    },
    {
      id: 'pa-3',
      name: 'Basil Pesto Grilled Chicken Pasta',
      price: 340,
      description: 'Creamy basil-pesto infused penne pasta topped with grilled chicken breasts, scattered pignola seeds, and extra virgin olive oil drizzle.',
      image: 'https://images.unsplash.com/photo-1554998171-89445e31c52b?auto=format&fit=crop&q=80&w=600',
      rating: 4.9,
      tag: 'Rich & Comforting',
      isPopular: true
    }
  ],
  SNACKS: [
    {
      id: 'sn-1',
      name: 'Golden Herb French Fries Trio',
      price: 180,
      description: 'Double fried crispy potato batons dusted in dynamic Himalayan sea salt, mixed herbs, and served with custom C13 smoky spicy dip.',
      image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&q=80&w=600',
      rating: 4.7,
      isPopular: false
    },
    {
      id: 'sn-2',
      name: 'Boring Road Chili Chicken Fry',
      price: 320,
      description: 'Boneless chicken cubes wok-tossed with Patna spring onions, green chilies, dark bell peppers, soy sauce glaze, and garlic sparks.',
      image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=600',
      rating: 4.9,
      tag: 'Spicy Delight',
      isPopular: true
    },
    {
      id: 'sn-3',
      name: 'Signature Cheese Jalapeno Poppers',
      price: 210,
      description: 'Five breaded molten cheese spheres embedded with spicy jalapeno rounds, deep-fried until bubbly golden. Served with cooling mayo.',
      image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=600',
      rating: 4.6,
      isPopular: false
    }
  ]
};

export const INSTAGRAM_DEMO_POSTS = [
  { id: 'ig-1', url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=300' },
  { id: 'ig-2', url: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=300' },
  { id: 'ig-3', url: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=300' },
  { id: 'ig-4', url: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=300' },
  { id: 'ig-5', url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=300' },
  { id: 'ig-6', url: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=300' },
];

export const GOOGLE_REVIEWS: Review[] = [
  {
    id: 'rev-1',
    author: 'Vikas Kushwaha',
    text: 'Perfect café to work peacefully with amazing coffee and cozy ambience. The speed of the Wi-Fi is fantastic and the swing seating is extremely relaxing. Definitely Patna’s finest!',
    rating: 5,
    date: '3 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150',
    isLocalGuide: true
  },
  {
    id: 'rev-2',
    author: 'Aakriti Sharma',
    text: 'Food quality and quantity both were excellent. Staff behavior was extremely polite and we absolutely loved the aesthetic, warm lighting. The KitKat Thickshake is a dream!',
    rating: 5,
    date: '1 month ago',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    isLocalGuide: false
  },
  {
    id: 'rev-3',
    author: 'Rahul Verma',
    text: 'One of the best cafés in Patna with beautiful interiors and delicious pasta. It is extremely couple friendly and perfect for celebrating special dates. The Penne Arrabbiata was perfectly spiced!',
    rating: 4,
    date: '2 months ago',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&q=80&w=150',
    isLocalGuide: true
  },
  {
    id: 'rev-4',
    author: 'Priti Kumari',
    text: 'Affordable prices, premium ambience, and amazing shakes. Very Instagrammable and aesthetic corners everywhere. It’s also LGBTQ+ friendly and women-owned, love the vibe!',
    rating: 5,
    date: '2 weeks ago',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150',
    isLocalGuide: false
  },
  {
    id: 'rev-5',
    author: 'Sourav Sinha',
    text: 'Loved the swing seating and warm atmosphere. Perfect place to catch up with old friends on Boring Road. Quick service and very polite staff. Will bring my family next time!',
    rating: 5,
    date: '3 days ago',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    isLocalGuide: true
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Aesthetic Light Seating',
    category: 'Interior & Lights',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800',
    size: 'normal'
  },
  {
    id: 'gal-2',
    title: 'Cozy Swing Seating Nest',
    category: 'Vibe & Seating',
    image: 'https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&q=80&w=800',
    size: 'tall'
  },
  {
    id: 'gal-3',
    title: 'Micro-Foamed Cappuccino Pour',
    category: 'Barista Craft',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?auto=format&fit=crop&q=80&w=800',
    size: 'normal'
  },
  {
    id: 'gal-4',
    title: 'Pesto Swirl Royal Margherita',
    category: 'Pizza Craft',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800',
    size: 'wide'
  },
  {
    id: 'gal-5',
    title: 'Gourmet Herb Penne Arrabbiata',
    category: 'Gourmet Pasta',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&q=80&w=800',
    size: 'normal'
  },
  {
    id: 'gal-6',
    title: 'Belgian Fondue Fudge Brownie',
    category: 'Desserts & Bakes',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&q=80&w=800',
    size: 'tall'
  },
  {
    id: 'gal-7',
    title: 'Couples Celebrating Milestones',
    category: 'Happy Guests',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=800',
    size: 'wide'
  },
  {
    id: 'gal-8',
    title: 'Friendship Laughs and Sips',
    category: 'Happy Guests',
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800',
    size: 'normal'
  },
  {
    id: 'gal-9',
    title: 'Amber Edison Evening Warmth',
    category: 'Interior & Lights',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800',
    size: 'normal'
  },
  {
    id: 'gal-10',
    title: 'Afternoon Creative Work Session',
    category: 'Work Friendly',
    image: 'https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=800',
    size: 'tall'
  },
  {
    id: 'gal-11',
    title: 'Aesthetic Floral Frame Corners',
    category: 'Interior & Lights',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&q=80&w=800',
    size: 'wide'
  },
  {
    id: 'gal-12',
    title: 'Sunset Skyline View of Boring Rd',
    category: 'Vibe & Seating',
    image: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&q=80&w=800',
    size: 'normal'
  },
  {
    id: 'gal-13',
    title: 'Freshly Assembled Dessert Tower',
    category: 'Desserts & Bakes',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=800',
    size: 'normal'
  },
  {
    id: 'gal-14',
    title: 'Fresh Lime Blue Curacao Coolers',
    category: 'Barista Craft',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=800',
    size: 'tall'
  },
  {
    id: 'gal-15',
    title: 'C13 Master Artisanal Roast Beans',
    category: 'Barista Craft',
    image: 'https://images.unsplash.com/photo-1447933601403-0c6688de566e?auto=format&fit=crop&q=80&w=800',
    size: 'wide'
  }
];
