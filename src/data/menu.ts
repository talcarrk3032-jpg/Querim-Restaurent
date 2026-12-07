// Ajoba Gods Gift Shack — menu.
// Ajoba's own menu isn't published anywhere, so this follows the printed menus of its
// next-door neighbours on Querim beach (Sea Face Beach Shack; gaps from Planet Goa
// Beach Shack), transcribed from their Google Maps photos in December 2026.
// The owner should replace these with Ajoba's own dishes and prices — see README.
// fav: dishes Ajoba's guests praise by name in their Google reviews.
export interface Item { name: string; price: string; desc?: string; fav?: boolean }
export interface Section { title: string; note?: string; items: Item[] }
export interface Group { id: string; title: string; blurb: string; sections: Section[] }

export const menu: Group[] = [
  {
    "id": "breakfast",
    "title": "Breakfast",
    "blurb": "Served from 8 AM — eggs, toast and juice before the beach gets busy.",
    "sections": [
      {
        "title": "Breakfast sets",
        "note": "",
        "items": [
          {
            "name": "Mountain Style Breakfast",
            "price": "300",
            "desc": "Choice of Tea, Two Paratha with Curd and Pickle"
          },
          {
            "name": "Kid's Breakfast",
            "price": "220",
            "desc": "Cornflakes with Milk & Honey + Chocolate Milk"
          },
          {
            "name": "Classic Breakfast",
            "price": "390",
            "desc": "Fresh Juice/Tea/Coffee, Hash Brown Potato, Fried Egg, Salad & Butter Jam Toast"
          },
          {
            "name": "American Breakfast",
            "price": "350",
            "desc": "Fresh Juice, Fried Egg, Baked Beans, Grilled Tomato & Mushroom with Butter Jam Toast"
          },
          {
            "name": "Healthy Breakfast",
            "price": "390",
            "desc": "Fruit, Muesli, Curd, Honey, Banana Porridge"
          }
        ]
      },
      {
        "title": "Eggs, porridge & cereal",
        "note": "",
        "items": [
          {
            "name": "Plain Omelette",
            "price": "80"
          },
          {
            "name": "Cheese Omelette",
            "price": "150"
          },
          {
            "name": "Masala Omelette",
            "price": "140",
                        "fav": true
          },
          {
            "name": "Cheese & Mushroom Omelette",
            "price": "180"
          },
          {
            "name": "Spanish Omelette",
            "price": "180"
          },
          {
            "name": "Scrambled Egg",
            "price": "120",
                        "fav": true
          },
          {
            "name": "Fried Egg (sunny side up / both sides)",
            "price": "80"
          },
          {
            "name": "Boiled Egg",
            "price": "60"
          },
          {
            "name": "Egg Bhurji",
            "price": "130"
          },
          {
            "name": "Plain Porridge",
            "price": "110"
          },
          {
            "name": "Banana Porridge",
            "price": "130"
          },
          {
            "name": "Cornflakes with Milk",
            "price": "110"
          },
          {
            "name": "Muesli with Milk",
            "price": "130"
          }
        ]
      },
      {
        "title": "Grilled toast",
        "note": "",
        "items": [
          {
            "name": "Butter Toast",
            "price": "50"
          },
          {
            "name": "Butter Jam Toast",
            "price": "60"
          },
          {
            "name": "Nutella Toast",
            "price": "80"
          },
          {
            "name": "French Toast",
            "price": "150"
          },
          {
            "name": "Cheese Tomato Toast",
            "price": "150"
          },
          {
            "name": "Tuna Toast",
            "price": "200"
          },
          {
            "name": "Chicken Toast",
            "price": "170"
          },
          {
            "name": "Cheese Garlic Toast",
            "price": "200"
          }
        ]
      },
      {
        "title": "Sandwiches",
        "note": "",
        "items": [
          {
            "name": "Veg. Sandwich",
            "price": "160"
          },
          {
            "name": "Veg. Club Sandwich",
            "price": "200",
                        "fav": true
          },
          {
            "name": "Chicken Sandwich",
            "price": "190"
          },
          {
            "name": "Chicken Club",
            "price": "250"
          },
          {
            "name": "Egg Sandwich",
            "price": "160"
          },
          {
            "name": "Tuna Sandwich",
            "price": "220"
          },
          {
            "name": "Cheese & Tomato",
            "price": "200"
          }
        ]
      }
    ]
  },
  {
    "id": "starters",
    "title": "Starters & small plates",
    "blurb": "Something to share while the waves do their thing.",
    "sections": [
      {
        "title": "Veg starters",
        "note": "",
        "items": [
          {
            "name": "French Fries",
            "price": "120"
          },
          {
            "name": "Paneer Pakora",
            "price": "200"
          },
          {
            "name": "Veg. Crispy",
            "price": "220"
          },
          {
            "name": "Onion Rings",
            "price": "180"
          },
          {
            "name": "Veg. Pakora",
            "price": "160"
          },
          {
            "name": "Onion Pakora",
            "price": "160"
          },
          {
            "name": "Onion Bhaji",
            "price": "220"
          },
          {
            "name": "Masala Papad/Peanut Chat",
            "price": "100"
          },
          {
            "name": "Cheese Pakora",
            "price": "230"
          },
          {
            "name": "Crispy Honey Chilli Potato",
            "price": "280",
                        "fav": true
          }
        ]
      },
      {
        "title": "Non-veg starters",
        "note": "",
        "items": [
          {
            "name": "Crispy Chicken",
            "price": "270"
          },
          {
            "name": "Crispy Fried Chicken",
            "price": "280"
          },
          {
            "name": "Chicken 65",
            "price": "260"
          },
          {
            "name": "Chicken Pakora",
            "price": "260"
          },
          {
            "name": "Prawns Pakora",
            "price": "300"
          },
          {
            "name": "Prawns Golden Fry",
            "price": "300"
          },
          {
            "name": "Chicken Golden Fry",
            "price": "280"
          },
          {
            "name": "Calamari Golden Fry",
            "price": "270",
                        "fav": true
          },
          {
            "name": "Chicken Lollipop",
            "price": "300"
          },
          {
            "name": "Fish Fingers",
            "price": "580",
                        "fav": true
          },
          {
            "name": "Prawns Chilli",
            "price": "400",
                        "fav": true
          },
          {
            "name": "Calamari Chilli",
            "price": "400"
          }
        ]
      },
      {
        "title": "Momos",
        "note": "",
        "items": [
          {
            "name": "Veg. Momos",
            "price": "200"
          },
          {
            "name": "Paneer Momos",
            "price": "250"
          },
          {
            "name": "Eggs Momos",
            "price": "220"
          },
          {
            "name": "Chicken Momos",
            "price": "260"
          },
          {
            "name": "Sea Food Momos",
            "price": "300"
          },
          {
            "name": "Prawns Momos",
            "price": "280"
          },
          {
            "name": "Spinach Cheese Momos",
            "price": "270"
          }
        ]
      },
      {
        "title": "Spring rolls",
        "note": "",
        "items": [
          {
            "name": "Veg.",
            "price": "220"
          },
          {
            "name": "Prawns",
            "price": "280"
          },
          {
            "name": "Chicken",
            "price": "260"
          }
        ]
      },
      {
        "title": "Soups",
        "note": "",
        "items": [
          {
            "name": "Sea Food Soup",
            "price": "150"
          },
          {
            "name": "Sweet Corn Soup",
            "price": "110"
          },
          {
            "name": "French Onion Soup",
            "price": "130"
          },
          {
            "name": "Cream of Cauliflower Soup",
            "price": "130"
          },
          {
            "name": "Veg. Soup/Cream of Veg Soup",
            "price": "110/130"
          },
          {
            "name": "Tomato Soup/Cream Tomato Soup",
            "price": "100/110"
          },
          {
            "name": "Mushroom Soup/Cream of Mushroom Soup",
            "price": "110/130"
          },
          {
            "name": "Chicken Clear Soup/Chicken Man Chow Soup",
            "price": "140"
          },
          {
            "name": "Veg. Hot & Sour Soup/Chicken Hot & Sour Soup",
            "price": "130/140"
          }
        ]
      },
      {
        "title": "Salads",
        "note": "",
        "items": [
          {
            "name": "Green Salad",
            "price": "160"
          },
          {
            "name": "Tuna Salad",
            "price": "280"
          },
          {
            "name": "Russian Salad (Veg/Non-Veg)",
            "price": "170/280"
          },
          {
            "name": "Veg. Toss Salad",
            "price": "180"
          },
          {
            "name": "Chicken Toss Salad",
            "price": "260"
          },
          {
            "name": "Avocado Salad",
            "price": "300"
          },
          {
            "name": "Israeli Salad",
            "price": "230",
            "desc": "Cubes of Cucumber, Tomato, Capsicum, Onion, Carrot with Vinegar Dressing"
          },
          {
            "name": "Nicoise Salad",
            "price": "270",
            "desc": "Wedges of Tomato, Boiled Egg, Potato, Beans, Tuna, Olives"
          }
        ]
      }
    ]
  },
  {
    "id": "seafood",
    "title": "From the sea",
    "blurb": "Fish and shellfish are bought fresh and priced by size and season — ask what came in today.",
    "sections": [
      {
        "title": "Catch of the day",
        "note": "Rava fry, masala fry, grilled or in Goan curry. Served with chips and salad.",
        "items": [
          {
            "name": "Pomfret",
            "price": "Market price"
          },
          {
            "name": "Kingfish",
            "price": "Market price",
                        "fav": true
          },
          {
            "name": "Tiger Prawns",
            "price": "Market price",
                        "fav": true
          },
          {
            "name": "Lobster",
            "price": "Market price"
          },
          {
            "name": "Crab",
            "price": "Market price"
          },
          {
            "name": "Calamari",
            "price": "Market price"
          },
          {
            "name": "Silver Fish",
            "price": "Market price"
          },
          {
            "name": "King Prawns",
            "price": "Market price"
          },
          {
            "name": "Red Snapper",
            "price": "Market price"
          },
          {
            "name": "Rock Fish",
            "price": "Market price"
          },
          {
            "name": "Tuna Fish",
            "price": "Market price"
          },
          {
            "name": "Baby Kingfish",
            "price": "Market price"
          },
          {
            "name": "Seafood Platter",
            "price": "Market price"
          }
        ]
      },
      {
        "title": "Goan specials",
        "note": "The owner’s pick: Goan prawn curry with steamed rice.",
        "items": [
          {
            "name": "Veg. Caldien",
            "price": "200"
          },
          {
            "name": "Fish Curry",
            "price": "250"
          },
          {
            "name": "Prawns Balchao",
            "price": "280"
          },
          {
            "name": "Prawns Caldien",
            "price": "280",
                        "fav": true
          },
          {
            "name": "Chicken Vindalo",
            "price": "250"
          },
          {
            "name": "Chicken Cafreal (Half/Full)",
            "price": "400/700"
          },
          {
            "name": "Fish Curry Rice",
            "price": "380",
                        "fav": true
          },
          {
            "name": "Recheado Mackerel (Bangdo)",
            "price": "320"
          },
          {
            "name": "Goan Chilli Chicken",
            "price": "320"
          }
        ]
      }
    ]
  },
  {
    "id": "mains",
    "title": "Mains",
    "blurb": "Indian, Chinese and continental — the beach-shack classics.",
    "sections": [
      {
        "title": "Indian — veg",
        "note": "",
        "items": [
          {
            "name": "Dal Fry",
            "price": "150"
          },
          {
            "name": "Dal Tadka",
            "price": "170"
          },
          {
            "name": "Mix Vegetable Masala",
            "price": "240"
          },
          {
            "name": "Palak Paneer",
            "price": "240"
          },
          {
            "name": "Aloo Gobi",
            "price": "200"
          },
          {
            "name": "Aloo Mutter Masala",
            "price": "240"
          },
          {
            "name": "Mushroom Mutter Masala",
            "price": "240"
          },
          {
            "name": "Aloo Jeera",
            "price": "180"
          },
          {
            "name": "Paneer Kadai",
            "price": "250"
          },
          {
            "name": "Paneer Butter Masala",
            "price": "250"
          },
          {
            "name": "Malai Kofta",
            "price": "260"
          },
          {
            "name": "Paneer Tikka Masala",
            "price": "280"
          }
        ]
      },
      {
        "title": "Indian — non-veg",
        "note": "",
        "items": [
          {
            "name": "Chicken Masala",
            "price": "260"
          },
          {
            "name": "Calamari Masala",
            "price": "270"
          },
          {
            "name": "Eggs Masala/Curry",
            "price": "220"
          },
          {
            "name": "Prawns Masala",
            "price": "300"
          },
          {
            "name": "Butter Chicken",
            "price": "280"
          },
          {
            "name": "Chicken Kadai",
            "price": "260"
          },
          {
            "name": "Chicken Handi",
            "price": "260"
          },
          {
            "name": "Chicken Kolhapuri",
            "price": "260"
          },
          {
            "name": "Chicken Do Piyaza",
            "price": "260"
          },
          {
            "name": "Chicken Tikka Masala",
            "price": "320"
          }
        ]
      },
      {
        "title": "Rice & biryani",
        "note": "",
        "items": [
          {
            "name": "Steam Rice",
            "price": "80"
          },
          {
            "name": "Jeera Rice",
            "price": "100"
          },
          {
            "name": "Lemon Rice",
            "price": "100"
          },
          {
            "name": "Butter Rice",
            "price": "100"
          },
          {
            "name": "Mushroom & Onion",
            "price": "160"
          },
          {
            "name": "Mint & Coriander",
            "price": "120"
          },
          {
            "name": "Veg. Pulav",
            "price": "220"
          },
          {
            "name": "Veg. Biryani",
            "price": "250"
          },
          {
            "name": "Chicken Biryani",
            "price": "300"
          },
          {
            "name": "Egg Biryani",
            "price": "240"
          },
          {
            "name": "Prawns Biryani",
            "price": "350"
          },
          {
            "name": "Seafood Biryani",
            "price": "450"
          }
        ]
      },
      {
        "title": "Indian breads",
        "note": "",
        "items": [
          {
            "name": "Chapatti",
            "price": "20"
          },
          {
            "name": "Butter Chapatti",
            "price": "30"
          },
          {
            "name": "Plain Naan",
            "price": "60"
          },
          {
            "name": "Butter Naan",
            "price": "80"
          },
          {
            "name": "Cheese Naan",
            "price": "120"
          },
          {
            "name": "Garlic Naan",
            "price": "90"
          },
          {
            "name": "Cheese Garlic Naan",
            "price": "130"
          },
          {
            "name": "Butter Garlic Naan",
            "price": "100"
          }
        ]
      },
      {
        "title": "Chinese",
        "note": "",
        "items": [
          {
            "name": "Gobi Manchurian",
            "price": "170"
          },
          {
            "name": "Veg. Manchurian",
            "price": "190"
          },
          {
            "name": "Chicken Chilli",
            "price": "270"
          },
          {
            "name": "Paneer Chilli",
            "price": "250"
          },
          {
            "name": "Chicken Manchurian",
            "price": "270"
          },
          {
            "name": "Chicken in Szechuan Style",
            "price": "300"
          },
          {
            "name": "Chicken in Hot Garlic Sauce",
            "price": "270"
          },
          {
            "name": "Prawns in Hot Garlic Sauce",
            "price": "300"
          }
        ]
      },
      {
        "title": "Fried rice & noodles",
        "note": "",
        "items": [
          {
            "name": "Veg. Fried Rice / Hakka Noodles",
            "price": "170",
                        "fav": true
          },
          {
            "name": "Chicken Fried Rice/Noodles",
            "price": "220"
          },
          {
            "name": "Eggs Fried Rice/Noodles",
            "price": "190"
          },
          {
            "name": "Schezwan Fried Rice/Noodles (Veg.)",
            "price": "200"
          },
          {
            "name": "Schezwan Fried Rice/Noodles (Non-Veg.)",
            "price": "260"
          },
          {
            "name": "Prawns Fried Rice/Noodles",
            "price": "270"
          },
          {
            "name": "Seafood Fried Rice/Noodles",
            "price": "300"
          }
        ]
      },
      {
        "title": "Pizza",
        "note": "",
        "items": [
          {
            "name": "Veg. Pizza",
            "price": "280"
          },
          {
            "name": "Chicken Pizza",
            "price": "330"
          },
          {
            "name": "Margherita Pizza",
            "price": "250"
          },
          {
            "name": "Neapolitan Pizza",
            "price": "280"
          },
          {
            "name": "Al Funghi Pizza",
            "price": "280",
            "desc": "Tomato Sauce, Mushroom, Sweet Corn, Mozzarella Cheese"
          },
          {
            "name": "Tuna Pizza",
            "price": "500"
          },
          {
            "name": "Sea Food Pizza",
            "price": "550"
          }
        ]
      },
      {
        "title": "Pasta",
        "note": "",
        "items": [
          {
            "name": "Al Funghi Pasta",
            "price": "300",
            "desc": "Creamy Sauce with Mushroom, Basil & Parmesan Cheese"
          },
          {
            "name": "Ala Polo Pasta",
            "price": "320",
            "desc": "Chicken, Tomato Sauce, Olive Oil & Parmesan Cheese"
          },
          {
            "name": "Spaghetti Aglio e Olio",
            "price": "280",
            "desc": "Boiled Spaghetti with Garlic, Olive Oil, Parmesan Cheese"
          },
          {
            "name": "Spaghetti Napolitan",
            "price": "320",
            "desc": "Chicken, Garlic, Onion, Green Bell Pepper, Mushroom, Tomato Ketchup"
          },
          {
            "name": "Seafood Pasta",
            "price": "400"
          }
        ]
      },
      {
        "title": "Burgers",
        "note": "Served with chips.",
        "items": [
          {
            "name": "Veg",
            "price": "240"
          },
          {
            "name": "Chicken",
            "price": "280"
          }
        ]
      },
      {
        "title": "Continental & sizzlers",
        "note": "",
        "items": [
          {
            "name": "Mashed Potato",
            "price": "250",
            "desc": "Mashed Potato with Fried Mushroom & Onion"
          },
          {
            "name": "Grilled Chicken",
            "price": "380",
            "desc": "Served with Boiled Veg./Salad & Chips"
          },
          {
            "name": "Chicken Steak",
            "price": "400",
            "desc": "Served with Boiled Eggs/Salad & Chips"
          },
          {
            "name": "Fish & Chips",
            "price": "500"
          },
          {
            "name": "Mix Veg. Sizzler",
            "price": "320"
          },
          {
            "name": "Chicken Sizzler",
            "price": "450"
          },
          {
            "name": "Sea Food Sizzler",
            "price": "650"
          }
        ]
      },
      {
        "title": "Maggi",
        "note": "",
        "items": [
          {
            "name": "Plain Maggi",
            "price": "100"
          },
          {
            "name": "Veg Maggi",
            "price": "150"
          },
          {
            "name": "Egg Maggi",
            "price": "160"
          },
          {
            "name": "Chicken Maggi",
            "price": "170"
          },
          {
            "name": "Seafood Maggi",
            "price": "250"
          }
        ]
      }
    ]
  },
  {
    "id": "sweet",
    "title": "Something sweet",
    "blurb": "",
    "sections": [
      {
        "title": "Desserts",
        "note": "",
        "items": [
          {
            "name": "Plain Pancake",
            "price": "110"
          },
          {
            "name": "Banana Pancake",
            "price": "140"
          },
          {
            "name": "Chocolate Pancake",
            "price": "140"
          },
          {
            "name": "Nutella Pancake",
            "price": "160"
          },
          {
            "name": "Mixed Fruit Pancake",
            "price": "160"
          },
          {
            "name": "Lemon Sugar Pancake",
            "price": "140"
          },
          {
            "name": "Fruit Salad",
            "price": "200"
          },
          {
            "name": "Fruit Salad with Ice Cream",
            "price": "250"
          },
          {
            "name": "Banana Fritters",
            "price": "170"
          },
          {
            "name": "Goan Delight (Hello to the Queen)",
            "price": "220"
          }
        ]
      }
    ]
  },
  {
    "id": "drinks",
    "title": "Juices, shakes & coffee",
    "blurb": "Fresh juices, smoothies, iced teas and hot drinks.",
    "sections": [
      {
        "title": "Fresh juice",
        "note": "",
        "items": [
          {
            "name": "Pineapple / Orange / Watermelon",
            "price": "140",
                        "fav": true
          },
          {
            "name": "Strawberry / Mango",
            "price": "180"
          },
          {
            "name": "Mix Fruit Juice",
            "price": "180"
          },
          {
            "name": "Fruit Platter",
            "price": "400"
          }
        ]
      },
      {
        "title": "Shakes & lassi",
        "note": "",
        "items": [
          {
            "name": "Banana/Papaya",
            "price": "140"
          },
          {
            "name": "Strawberry",
            "price": "180"
          },
          {
            "name": "Avocado",
            "price": "180"
          },
          {
            "name": "Mix Fruit",
            "price": "180"
          }
        ]
      },
      {
        "title": "Fruit smoothies",
        "note": "",
        "items": [
          {
            "name": "Apple & Mango",
            "price": "250"
          },
          {
            "name": "Pineapple & Mango",
            "price": "230"
          },
          {
            "name": "Banana Smoothies",
            "price": "190"
          },
          {
            "name": "Strawberry & Banana",
            "price": "230"
          },
          {
            "name": "Avocado & Apple",
            "price": "260"
          },
          {
            "name": "Strawberry & Avocado",
            "price": "260"
          }
        ]
      },
      {
        "title": "Vegetable smoothies",
        "note": "",
        "items": [
          {
            "name": "Carrot & Tomato",
            "price": "160"
          },
          {
            "name": "Carrot, Apple & Mint",
            "price": "220"
          },
          {
            "name": "Apple, Beetroot, Mint & Ginger",
            "price": "250"
          }
        ]
      },
      {
        "title": "Mocktails",
        "note": "",
        "items": [
          {
            "name": "Fruit Punch",
            "price": "260",
            "desc": "Mixed Fruit Juice & Ice Cream"
          },
          {
            "name": "Virgin Colada",
            "price": "260",
            "desc": "Pineapple Juice, Sugar Syrup, Coconut Cream"
          },
          {
            "name": "Blue Night",
            "price": "260",
            "desc": "Blue Curacao Syrup, Lime Juice, Sprite"
          },
          {
            "name": "Virgin Mojito",
            "price": "250",
            "desc": "Mint Lime Juice, Salt, Sugar, Soda/Sprite"
          },
          {
            "name": "Mango Julius",
            "price": "260",
            "desc": "Mango Juice, Milk, Sugar, Vanilla Extract, Vanilla Ice-cream, Top-up Ice"
          }
        ]
      },
      {
        "title": "Iced tea",
        "note": "",
        "items": [
          {
            "name": "Lemon Ginger Ice Tea",
            "price": "70"
          },
          {
            "name": "Mint Ice Tea",
            "price": "60"
          },
          {
            "name": "Rose & Lime Ice Tea",
            "price": "60"
          },
          {
            "name": "Lemon Basil Ice Tea",
            "price": "70"
          },
          {
            "name": "Coconut Lime Ice Tea",
            "price": "120"
          },
          {
            "name": "Watermelon Ice Tea",
            "price": "100"
          }
        ]
      },
      {
        "title": "Hot drinks",
        "note": "",
        "items": [
          {
            "name": "Black Tea",
            "price": "40"
          },
          {
            "name": "Green Tea",
            "price": "60"
          },
          {
            "name": "Black Coffee",
            "price": "50"
          },
          {
            "name": "Milky Tea",
            "price": "50"
          },
          {
            "name": "Masala Tea",
            "price": "60"
          },
          {
            "name": "Milky Coffee",
            "price": "70"
          },
          {
            "name": "Filter Coffee",
            "price": "90"
          },
          {
            "name": "Hot Chocolate",
            "price": "100"
          },
          {
            "name": "Glass Milk (Hot/Cold)",
            "price": "80"
          }
        ]
      },
      {
        "title": "Cold drinks",
        "note": "",
        "items": [
          {
            "name": "Cold Coffee",
            "price": "120"
          },
          {
            "name": "Lemonade",
            "price": "120"
          },
          {
            "name": "Soda",
            "price": "20"
          },
          {
            "name": "Tonic Water",
            "price": "80"
          },
          {
            "name": "Pepsi/7up",
            "price": "30"
          },
          {
            "name": "Mineral Water",
            "price": "30"
          },
          {
            "name": "Lime Soda",
            "price": "50"
          },
          {
            "name": "Diet Coke",
            "price": "80"
          },
          {
            "name": "Red Bull",
            "price": "190"
          }
        ]
      }
    ]
  },
  {
    "id": "bar",
    "title": "The bar",
    "blurb": "Sunset is cocktail hour. Spirits are priced per 30 ml / 60 ml.",
    "sections": [
      {
        "title": "Cocktails",
        "note": "",
        "items": [
          {
            "name": "Margarita",
            "price": "490",
            "desc": "Tequila, Cointreau, Lime Juice"
          },
          {
            "name": "Screwdriver",
            "price": "365",
            "desc": "Vodka, Orange Juice"
          },
          {
            "name": "Floradora",
            "price": "350",
            "desc": "Gin, Lime Juice, Raspberry Syrup"
          },
          {
            "name": "Mojito",
            "price": "350",
            "desc": "Mint Leaves, White Rum, Sugar, Lemon Chunks"
          },
          {
            "name": "Pina Colada",
            "price": "350",
            "desc": "Pineapple Juice, White Rum, Coconut Cream"
          },
          {
            "name": "Bloody Mary",
            "price": "365",
            "desc": "Vodka, Tomato Juice, Tabasco, Fresh Lime Juice, Pepper & Salt"
          },
          {
            "name": "Long Island Iced Tea",
            "price": "590",
            "desc": "Vodka, Tequila, Little Rum, Cointreau, Gin, Lime Juice & Coke",
            "fav": true
          },
          {
            "name": "French Martini",
            "price": "380",
            "desc": "Vodka or Gin, Pineapple and Raspberry"
          },
          {
            "name": "Cuba Libre",
            "price": "365",
            "desc": "White Rum, Fresh Lime Juice, Coke"
          },
          {
            "name": "Martini",
            "price": "365",
            "desc": "Lime Juice, Gin, Sugar Syrup"
          },
          {
            "name": "Cosmopolitan",
            "price": "500",
            "desc": "Cranberry Juice, Vodka, Cointreau, Lime Juice"
          },
          {
            "name": "Blue Lagoon",
            "price": "365",
            "desc": "Lime Juice, Vodka, Sprite & Blue Curacao Syrup"
          },
          {
            "name": "Strawberry Daiquiri",
            "price": "365",
            "desc": "White Rum, Lime Juice, Strawberry Juice"
          }
        ]
      },
      {
        "title": "Beer",
        "note": "Small / large bottle.",
        "items": [
          {
            "name": "Kingfisher (Small/Large)",
            "price": "100/170"
          },
          {
            "name": "Kingfisher Strong (Large)",
            "price": "190"
          },
          {
            "name": "Kingfisher Ultra (Small)",
            "price": "130"
          },
          {
            "name": "Budweiser (Small/Large)",
            "price": "120/180"
          },
          {
            "name": "Tuborg (Small/Large)",
            "price": "100/180"
          },
          {
            "name": "Tuborg Strong (Large)",
            "price": "200"
          },
          {
            "name": "Corona",
            "price": "200"
          },
          {
            "name": "Bira White",
            "price": "150"
          },
          {
            "name": "Breezer",
            "price": "160"
          },
          {
            "name": "Hoegaarden",
            "price": "200"
          },
          {
            "name": "Magnum",
            "price": "160"
          }
        ]
      },
      {
        "title": "Whisky",
        "note": "30 ml / 60 ml",
        "items": [
          {
            "name": "Black Dog",
            "price": "200/400"
          },
          {
            "name": "Black & White",
            "price": "150/300"
          },
          {
            "name": "Teachers",
            "price": "150/300"
          },
          {
            "name": "Signature",
            "price": "60/120"
          },
          {
            "name": "Blenders Pride",
            "price": "60/120"
          },
          {
            "name": "McDowell",
            "price": "40/80"
          },
          {
            "name": "Imperial Blue",
            "price": "40/80"
          },
          {
            "name": "Royal Stage",
            "price": "40/80"
          },
          {
            "name": "Vat 69",
            "price": "100/200"
          }
        ]
      },
      {
        "title": "Vodka",
        "note": "30 ml / 60 ml",
        "items": [
          {
            "name": "Romanov",
            "price": "50/100"
          },
          {
            "name": "Smirnoff",
            "price": "70/140"
          },
          {
            "name": "Magic Moment",
            "price": "70/140"
          }
        ]
      },
      {
        "title": "Gin",
        "note": "30 ml / 60 ml",
        "items": [
          {
            "name": "Blue Riband",
            "price": "50/100"
          },
          {
            "name": "Sector London",
            "price": "100/200"
          },
          {
            "name": "Great Indian Gin",
            "price": "80/190"
          }
        ]
      },
      {
        "title": "Rum",
        "note": "30 ml / 60 ml",
        "items": [
          {
            "name": "Bacardi (White)",
            "price": "70/140"
          },
          {
            "name": "McDowell (White)",
            "price": "40/80"
          },
          {
            "name": "Old Monk (Dark)",
            "price": "40/80"
          }
        ]
      },
      {
        "title": "Brandy",
        "note": "30 ml / 60 ml",
        "items": [
          {
            "name": "Honey Bee",
            "price": "30/60"
          },
          {
            "name": "Mansion House",
            "price": "50/100"
          }
        ]
      },
      {
        "title": "Goan feni",
        "note": "90 ml",
        "items": [
          {
            "name": "Cashew Feni",
            "price": "80"
          },
          {
            "name": "Coconut Feni",
            "price": "80"
          }
        ]
      },
      {
        "title": "Wine",
        "note": "Sula: bottle (red / white). Port & Madeira: glass.",
        "items": [
          {
            "name": "Sula (Red/White)",
            "price": "600/500"
          },
          {
            "name": "Port Wine 7",
            "price": "100"
          },
          {
            "name": "Madeira (Red/White)",
            "price": "220"
          }
        ]
      },
      {
        "title": "Tequila",
        "note": "",
        "items": [
          {
            "name": "Villa Vercelli",
            "price": "350"
          }
        ]
      }
    ]
  }
];
