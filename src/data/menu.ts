// Ajoba Gods Gift Shack — menu, in English and Russian.
// Transcribed from the shack's own printed menu (AJOBA GOD GIFT English & Russian menu, December 2026).
// Spellings are corrected; prices are exactly as printed. Fish and seafood are priced by size on the day.
// fav: dishes Ajoba's guests praise by name in their Google reviews. tag: 'must' = marked "must try" on the
// printed menu; 'house' = the shack's own signature. Edit here and both /menu and /ru/menu update.
export interface Item { name: string; ru: string; price: string; desc?: string; descRu?: string; fav?: boolean; tag?: 'must' | 'house' }
export interface Section { title: string; ru: string; note?: string; noteRu?: string; items: Item[] }
export interface Group { id: string; title: string; ru: string; blurb: string; blurbRu: string; sections: Section[] }

export const menu: Group[] = [
  {
    "id": "breakfast",
    "title": "Sunrise at Ajoba",
    "ru": "Утро в Ajoba",
    "blurb": "Breakfast from 8 AM: plates, eggs any style, toast and a pot of tea.",
    "blurbRu": "Завтраки с 8 утра: сеты, яйца на любой вкус, тосты и чайник чая.",
    "sections": [
      {
        "title": "Breakfast Plates",
        "ru": "Завтраки",
        "items": [
          {
            "name": "Healthy Breakfast",
            "ru": "Полезный завтрак",
            "price": "420",
            "desc": "Muesli, fruit with curd, honey, fresh juice",
            "descRu": "Мюсли, фрукты с йогуртом, мёд, свежий сок"
          },
          {
            "name": "Full English Breakfast",
            "ru": "Полный английский завтрак",
            "price": "480",
            "desc": "Baked beans, fried egg, mushroom, butter jam toast, fresh juice, chicken sausage, bacon",
            "descRu": "Фасоль, жареное яйцо, грибы, тост с маслом и джемом, сок, куриная сосиска, бекон"
          },
          {
            "name": "Veg Breakfast",
            "ru": "Вегетарианский завтрак",
            "price": "450",
            "desc": "Baked beans, toasted salad, chips, toast, fresh juice",
            "descRu": "Фасоль, поджаренный салат, картофель фри, тост, свежий сок"
          },
          {
            "name": "Indian Breakfast",
            "ru": "Индийский завтрак",
            "price": "300",
            "desc": "Aloo paratha, curd, pickle, lassi",
            "descRu": "Алу паратха, йогурт, маринованные овощи, ласси"
          },
          {
            "name": "Continental Breakfast",
            "ru": "Континентальный завтрак",
            "price": "480",
            "desc": "2 boiled eggs, toast with cheese, sausage, bacon, tea / coffee, fresh juice",
            "descRu": "2 варёных яйца, тост с сыром, сосиска, бекон, чай / кофе, свежий сок"
          },
          {
            "name": "Set Breakfast",
            "ru": "Комплексный завтрак",
            "price": "420",
            "desc": "Toast, butter jam, chips, eggs any style, baked beans, tea / coffee",
            "descRu": "Тост, масло, джем, фри, яйца на выбор, фасоль, чай / кофе"
          },
          {
            "name": "Ajoba God Gift Special Breakfast",
            "ru": "Фирменный завтрак Ajoba God Gift",
            "price": "520",
            "desc": "Chicken sausage, ham, bacon, fried egg, toast, baked beans, tea / coffee, juice",
            "descRu": "Куриная сосиска, ветчина, бекон, глазунья, тост, фасоль, чай / кофе, сок",
            "tag": "house"
          }
        ]
      },
      {
        "title": "Eggs Any Style",
        "ru": "Блюда из яиц",
        "items": [
          {
            "name": "Boiled Egg",
            "ru": "Варёное яйцо",
            "price": "80"
          },
          {
            "name": "Cheese Omelette",
            "ru": "Омлет с сыром",
            "price": "180"
          },
          {
            "name": "Cheese Tomato Omelette",
            "ru": "Омлет с сыром и помидором",
            "price": "190"
          },
          {
            "name": "Cheese Mushroom Omelette",
            "ru": "Омлет с сыром и грибами",
            "price": "190"
          },
          {
            "name": "Mushroom Omelette",
            "ru": "Омлет с грибами",
            "price": "180"
          },
          {
            "name": "Chicken Cheese Omelette",
            "ru": "Омлет с курицей и сыром",
            "price": "220"
          },
          {
            "name": "Cheese Spinach Omelette",
            "ru": "Омлет с сыром и шпинатом",
            "price": "180"
          },
          {
            "name": "Masala Omelette",
            "ru": "Омлет масала",
            "price": "160"
          },
          {
            "name": "Fried Egg",
            "ru": "Яичница-глазунья",
            "price": "120"
          },
          {
            "name": "Plain Omelette",
            "ru": "Обычный омлет",
            "price": "170"
          },
          {
            "name": "Scrambled Egg on Toast",
            "ru": "Яичница-болтунья на тосте",
            "price": "220"
          }
        ]
      },
      {
        "title": "Cornflakes, Muesli & Porridge",
        "ru": "Хлопья, мюсли и каши",
        "items": [
          {
            "name": "Cornflakes with Milk",
            "ru": "Кукурузные хлопья с молоком",
            "price": "220"
          },
          {
            "name": "Mixed Fruit Muesli with Yogurt & Honey",
            "ru": "Мюсли с фруктами, йогуртом и мёдом",
            "price": "350"
          },
          {
            "name": "Plain Porridge",
            "ru": "Обычная каша",
            "price": "150"
          },
          {
            "name": "Banana Porridge with Honey",
            "ru": "Банановая каша с мёдом",
            "price": "180"
          }
        ]
      },
      {
        "title": "Toasts & Sandwiches",
        "ru": "Тосты и сэндвичи",
        "items": [
          {
            "name": "Plain Toast / Butter Toast",
            "ru": "Обычный тост / тост с маслом",
            "price": "60/80"
          },
          {
            "name": "Toast with Butter and Jam",
            "ru": "Тост с маслом и джемом",
            "price": "120"
          },
          {
            "name": "French Toast",
            "ru": "Французский тост",
            "price": "250"
          },
          {
            "name": "Cheese and Tomato Toast",
            "ru": "Тост с сыром и помидором",
            "price": "200"
          },
          {
            "name": "Veg Toast Sandwich",
            "ru": "Овощной сэндвич-тост",
            "price": "180"
          },
          {
            "name": "Eggs and Mayonnaise Toast",
            "ru": "Тост с яйцом и майонезом",
            "price": "250"
          },
          {
            "name": "Chicken Sandwich / Toast",
            "ru": "Сэндвич / тост с курицей",
            "price": "280"
          },
          {
            "name": "Tuna Sandwich / Toast",
            "ru": "Сэндвич / тост с тунцом",
            "price": "300"
          },
          {
            "name": "Seafood Sandwich / Toast with French Fries",
            "ru": "Сэндвич с морепродуктами и картофелем фри",
            "price": "400"
          },
          {
            "name": "Veg Club Sandwich / Toast with French Fries",
            "ru": "Овощной клубный сэндвич с картофелем фри",
            "price": "320"
          },
          {
            "name": "Chicken Club Sandwich / Toast with French Fries",
            "ru": "Клубный сэндвич с курицей и картофелем фри",
            "price": "350"
          },
          {
            "name": "Veg Cheese Toast",
            "ru": "Овощной тост с сыром",
            "price": "250"
          },
          {
            "name": "Ham & Cheese Club Sandwich / Toast with French Fries",
            "ru": "Клубный сэндвич с ветчиной, сыром и фри",
            "price": "390"
          },
          {
            "name": "Spinach, Corn & Cheese Sandwich / Toast with French Fries",
            "ru": "Тост с шпинатом, кукурузой, сыром и фри",
            "price": "310"
          },
          {
            "name": "Chicken, Spinach, Cheese & Corn Sandwich / Toast with French Fries",
            "ru": "Сэндвич с курицей, шпинатом, сыром и фри",
            "price": "380"
          },
          {
            "name": "Avocado Toast",
            "ru": "Тост с авокадо",
            "price": "380"
          }
        ]
      },
      {
        "title": "Hot Beverages",
        "ru": "Горячие напитки",
        "items": [
          {
            "name": "Milk Tea / Masala Tea / Black Tea",
            "ru": "Чай с молоком / масала / чёрный",
            "price": "60/70/50"
          },
          {
            "name": "Lemon Mint Tea",
            "ru": "Чай с лимоном и мятой",
            "price": "80"
          },
          {
            "name": "Ginger Lemon Honey Tea",
            "ru": "Имбирный чай с лимоном и мёдом",
            "price": "120"
          },
          {
            "name": "Coffee (Milk / Black)",
            "ru": "Кофе с молоком / чёрный",
            "price": "120/100"
          },
          {
            "name": "Pot of Tea (Black / Green)",
            "ru": "Чайник чёрного / зелёного чая",
            "price": "150/170"
          },
          {
            "name": "Pot of Black Coffee",
            "ru": "Чайник чёрного кофе",
            "price": "200"
          },
          {
            "name": "Hot Chocolate",
            "ru": "Горячий шоколад",
            "price": "120"
          },
          {
            "name": "Hot Milk",
            "ru": "Горячее молоко",
            "price": "80"
          },
          {
            "name": "Green Tea",
            "ru": "Зелёный чай",
            "price": "60"
          }
        ]
      }
    ]
  },
  {
    "id": "starters",
    "title": "Little cravings",
    "ru": "Лёгкие закуски",
    "blurb": "Snacks for the sunbed, momos, soups and salads.",
    "blurbRu": "Закуски к шезлонгу, момо, супы и салаты.",
    "sections": [
      {
        "title": "Lite Bites",
        "ru": "Лёгкие закуски",
        "items": [
          {
            "name": "Masala Papad",
            "ru": "Папад масала",
            "price": "180"
          },
          {
            "name": "Peanut Masala",
            "ru": "Арахис масала",
            "price": "220"
          },
          {
            "name": "French Fries",
            "ru": "Картофель фри",
            "price": "220"
          },
          {
            "name": "Peri Peri French Fries",
            "ru": "Картофель фри с приправой пери-пери",
            "price": "280"
          },
          {
            "name": "Cheese-Loaded Peri Peri Fries",
            "ru": "Фри пери-пери с сыром",
            "price": "350"
          },
          {
            "name": "Chicken Pakora",
            "ru": "Куриная пакора",
            "price": "350"
          },
          {
            "name": "Veg Pakora",
            "ru": "Овощная пакора",
            "price": "180"
          },
          {
            "name": "Paneer Pakora",
            "ru": "Пакора с паниром",
            "price": "250"
          },
          {
            "name": "Prawns Pakora",
            "ru": "Пакора с креветками",
            "price": "480"
          },
          {
            "name": "Fish Fingers",
            "ru": "Рыбные палочки",
            "price": "550",
            "fav": true
          },
          {
            "name": "Onion Rings",
            "ru": "Луковые кольца",
            "price": "180"
          },
          {
            "name": "Paneer Bhurji",
            "ru": "Панир бхурджи",
            "price": "350"
          },
          {
            "name": "Egg Bhurji",
            "ru": "Яичная бхурджи",
            "price": "220"
          },
          {
            "name": "Chicken Wings",
            "ru": "Куриные крылышки",
            "price": "420"
          }
        ]
      },
      {
        "title": "Tibetan Momos",
        "ru": "Тибетские момо",
        "items": [
          {
            "name": "Veg Momos",
            "ru": "Овощные момо",
            "price": "280/300"
          },
          {
            "name": "Chicken Momos",
            "ru": "Момо с курицей",
            "price": "350/370"
          },
          {
            "name": "Prawns Momos",
            "ru": "Момо с креветками",
            "price": "380/400"
          },
          {
            "name": "Spinach Cheese Momos",
            "ru": "Момо со шпинатом и сыром",
            "price": "270/300"
          },
          {
            "name": "Seafood Momos",
            "ru": "Момо с морепродуктами",
            "price": "400/420"
          },
          {
            "name": "Potato Cheese Momos",
            "ru": "Момо с картофелем и сыром",
            "price": "270/300"
          }
        ],
        "note": "Steamed / fried",
        "noteRu": "На пару / жареные"
      },
      {
        "title": "Soups",
        "ru": "Супы",
        "items": [
          {
            "name": "Cream of Mushroom Soup",
            "ru": "Крем-суп из грибов",
            "price": "200"
          },
          {
            "name": "Cream of Chicken Soup",
            "ru": "Крем-суп из курицы",
            "price": "220"
          },
          {
            "name": "Chicken Noodles Soup",
            "ru": "Куриный суп с лапшой",
            "price": "180"
          },
          {
            "name": "Cream of Tomato Soup",
            "ru": "Томатный крем-суп",
            "price": "250"
          },
          {
            "name": "Cream of Spinach Soup",
            "ru": "Крем-суп из шпината",
            "price": "250"
          },
          {
            "name": "Seafood Soup",
            "ru": "Суп из морепродуктов",
            "price": "300"
          },
          {
            "name": "Sweet Corn Soup (Veg / Non-Veg)",
            "ru": "Кукурузный суп (овощной / с мясом)",
            "price": "200/250"
          },
          {
            "name": "Hot & Sour Soup (Veg / Chicken)",
            "ru": "Кисло-острый суп (овощной / с курицей)",
            "price": "200/250"
          },
          {
            "name": "Manchow Soup (Veg / Chicken)",
            "ru": "Суп манчоу (овощной / с курицей)",
            "price": "200/250"
          },
          {
            "name": "Spinach Soup",
            "ru": "Суп из шпината",
            "price": "200"
          },
          {
            "name": "Prawns Soup",
            "ru": "Суп с креветками",
            "price": "250"
          }
        ]
      },
      {
        "title": "Salads",
        "ru": "Салаты",
        "items": [
          {
            "name": "Chicken Salad",
            "ru": "Куриный салат",
            "price": "350"
          },
          {
            "name": "Russian Salad",
            "ru": "Русский салат",
            "price": "450"
          },
          {
            "name": "Green Salad",
            "ru": "Зелёный салат",
            "price": "200"
          },
          {
            "name": "Prawns Salad",
            "ru": "Салат с креветками",
            "price": "450"
          },
          {
            "name": "Cheese Tomato Salad",
            "ru": "Салат с сыром и помидорами",
            "price": "350"
          },
          {
            "name": "Pineapple Cheese Salad",
            "ru": "Салат с ананасом и сыром",
            "price": "350"
          },
          {
            "name": "Mixed Seafood Salad",
            "ru": "Салат из морепродуктов",
            "price": "550"
          },
          {
            "name": "Tuna Salad",
            "ru": "Салат с тунцом",
            "price": "420"
          },
          {
            "name": "Prawns Avocado Salad",
            "ru": "Салат с креветками и авокадо",
            "price": "550"
          },
          {
            "name": "Mix Veg Avocado Salad",
            "ru": "Овощной салат с авокадо",
            "price": "450"
          },
          {
            "name": "Greek Salad",
            "ru": "Греческий салат",
            "price": "480"
          }
        ]
      }
    ]
  },
  {
    "id": "seafood",
    "title": "From the sea",
    "ru": "Из моря",
    "blurb": "The fresh catch — fried, buttered or Goan-style.",
    "blurbRu": "Свежий улов — жареный, в чесночном масле или по-гоански.",
    "sections": [
      {
        "title": "Seafood Starters",
        "ru": "Закуски из морепродуктов",
        "items": [
          {
            "name": "Golden Fried Prawns",
            "ru": "Золотистые жареные креветки",
            "price": "520",
            "tag": "must"
          },
          {
            "name": "Golden Fried Calamari",
            "ru": "Золотистые жареные кальмары",
            "price": "550",
            "fav": true,
            "tag": "must"
          },
          {
            "name": "Chilli Garlic Prawns / Schezwan Prawns",
            "ru": "Креветки с чесноком и чили / по-сычуаньски",
            "price": "520/550"
          },
          {
            "name": "Crispy Prawns with Sesame / Honey Chilli",
            "ru": "Хрустящие креветки с кунжутом / мёдом и чили",
            "price": "550/520"
          },
          {
            "name": "Thai Basil Prawns / Prawns Chilli Dry",
            "ru": "Креветки с тайским базиликом / острые сухие",
            "price": "550/520",
            "fav": true
          },
          {
            "name": "Chilli Garlic Fish",
            "ru": "Рыба с чесноком и чили",
            "price": "520"
          },
          {
            "name": "Fish & Chips",
            "ru": "Рыба с картофелем фри",
            "price": "550"
          },
          {
            "name": "Crispy Fish with Sweet Chilli / Thai Basil",
            "ru": "Хрустящая рыба со сладким чили / базиликом",
            "price": "520/550"
          },
          {
            "name": "Crispy Squid Chilli",
            "ru": "Хрустящие кальмары с чили",
            "price": "550"
          }
        ]
      },
      {
        "title": "Fresh Catch Fry",
        "ru": "Жареный свежий улов",
        "items": [
          {
            "name": "Kingfish (Rava / Recheado / Masala)",
            "ru": "Королевская рыба (рава / речадо / масала)",
            "price": "By size",
            "fav": true
          },
          {
            "name": "Red Snapper Fry (Rava / Masala / Recheado / Butter Garlic)",
            "ru": "Красный луциан (рава / масала / речадо / чеснок)",
            "price": "By size"
          },
          {
            "name": "Prawns Fry (Rava / Masala / Recheado)",
            "ru": "Креветки (рава / масала / речадо)",
            "price": "By size",
            "fav": true
          },
          {
            "name": "Prawns Butter Garlic",
            "ru": "Креветки с маслом и чесноком",
            "price": "By size"
          },
          {
            "name": "Squid (Rava / Masala / Recheado)",
            "ru": "Кальмары (рава / масала / речадо)",
            "price": "By size"
          },
          {
            "name": "Squid Butter Garlic",
            "ru": "Кальмары с маслом и чесноком",
            "price": "By size"
          },
          {
            "name": "Chonak Fry (Rava / Masala / Recheado)",
            "ru": "Жареная рыба чонак (рава / масала / речадо)",
            "price": "By size"
          },
          {
            "name": "Pomfret Fry (Rava / Masala / Recheado)",
            "ru": "Помфрет (рава / масала / речадо)",
            "price": "By size"
          },
          {
            "name": "Tiger Prawns (Rava / Masala / Recheado)",
            "ru": "Тигровые креветки (рава / масала / речадо)",
            "price": "By size"
          }
        ],
        "note": "Priced by size — ask what came in today. Rava is a crisp semolina crust, recheado a Goan red-chilli paste.",
        "noteRu": "Цена зависит от размера — спросите, что привезли сегодня. Рава — хрустящая манная панировка, речадо — гоанская паста из красного перца."
      },
      {
        "title": "Seafood Special",
        "ru": "Морепродукты",
        "items": [
          {
            "name": "Kingfish",
            "ru": "Королевская рыба",
            "price": "By size"
          },
          {
            "name": "Rock Fish",
            "ru": "Рифовая рыба",
            "price": "By size"
          },
          {
            "name": "Red Snapper",
            "ru": "Красный луциан",
            "price": "By size"
          },
          {
            "name": "Lobster",
            "ru": "Лобстер",
            "price": "By size"
          },
          {
            "name": "Tiger Prawns",
            "ru": "Тигровые креветки",
            "price": "By size"
          },
          {
            "name": "Lemon Fish",
            "ru": "Лимонная рыба",
            "price": "By size"
          },
          {
            "name": "Silver Fish",
            "ru": "Серебристая рыба",
            "price": "By size"
          },
          {
            "name": "Mackerel",
            "ru": "Скумбрия",
            "price": "By size"
          },
          {
            "name": "Mussels",
            "ru": "Мидии",
            "price": "By size"
          },
          {
            "name": "Tuna (Chonak)",
            "ru": "Тунец (чонак)",
            "price": "By size"
          },
          {
            "name": "Mixed Seafood Platter",
            "ru": "Ассорти морепродуктов",
            "price": "By size"
          }
        ],
        "note": "Priced by size — ask what came in today.",
        "noteRu": "Цена зависит от размера — спросите, что привезли сегодня."
      },
      {
        "title": "Goan Crab Specialities",
        "ru": "Гоанские блюда из краба",
        "items": [
          {
            "name": "Crab Masala Fry",
            "ru": "Краб, жареный в соусе масала",
            "price": "By size"
          },
          {
            "name": "Crab Recheado Fry",
            "ru": "Краб, жареный в маринаде речадо",
            "price": "By size"
          },
          {
            "name": "Crab Butter Garlic",
            "ru": "Краб в сливочно-чесночном соусе",
            "price": "By size"
          },
          {
            "name": "Crab Sukha",
            "ru": "Краб сукха (сухая обжарка)",
            "price": "By size"
          },
          {
            "name": "Crab Vindaloo",
            "ru": "Краб виндалу",
            "price": "By size"
          }
        ],
        "note": "Priced by size — ask what came in today.",
        "noteRu": "Цена зависит от размера — спросите, что привезли сегодня."
      }
    ]
  },
  {
    "id": "goan",
    "title": "Authentic Goa",
    "ru": "Настоящий Гоа",
    "blurb": "Curry rice, cafreal, vindaloo and xacuti, the way Goa cooks them.",
    "blurbRu": "Карри с рисом, кафреал, виндалу и шакути — как готовят в Гоа.",
    "sections": [
      {
        "title": "Goan Specialities",
        "ru": "Гоанские блюда",
        "items": [
          {
            "name": "Fish Curry Rice",
            "ru": "Рис с рыбным карри",
            "price": "320"
          },
          {
            "name": "Prawns Curry Rice",
            "ru": "Рис с карри из креветок",
            "price": "400",
            "fav": true
          },
          {
            "name": "Chicken Cafreal",
            "ru": "Курица кафреал",
            "price": "420"
          },
          {
            "name": "Chicken Vindaloo",
            "ru": "Курица виндалу",
            "price": "420"
          },
          {
            "name": "Fish Vindaloo",
            "ru": "Рыба виндалу",
            "price": "450"
          },
          {
            "name": "Prawns Vindaloo",
            "ru": "Креветки виндалу",
            "price": "480"
          },
          {
            "name": "Chicken Xacuti",
            "ru": "Курица шакути",
            "price": "380"
          },
          {
            "name": "Prawns Xacuti",
            "ru": "Креветки шакути",
            "price": "420"
          },
          {
            "name": "Crab Xacuti",
            "ru": "Краб шакути",
            "price": "550"
          },
          {
            "name": "Chicken Recheado Fry",
            "ru": "Жареная курица речадо",
            "price": "450"
          }
        ]
      }
    ]
  },
  {
    "id": "asia",
    "title": "Wok & Thai",
    "ru": "Вок и Таиланд",
    "blurb": "Indo-Chinese starters, fried rice and noodles, Thai curries.",
    "blurbRu": "Индо-китайские закуски, жареный рис и лапша, тайские карри.",
    "sections": [
      {
        "title": "Chinese Starters · Veg",
        "ru": "Китайские закуски · вегетарианские",
        "items": [
          {
            "name": "Veg Manchurian",
            "ru": "Овощные шарики в соусе «Маньчжурия»",
            "price": "350"
          },
          {
            "name": "Gobi Manchurian",
            "ru": "Цветная капуста «Маньчжурия»",
            "price": "320"
          },
          {
            "name": "Paneer Manchurian",
            "ru": "Панир «Маньчжурия»",
            "price": "350"
          },
          {
            "name": "Mushroom Manchurian",
            "ru": "Грибы «Маньчжурия»",
            "price": "350"
          },
          {
            "name": "Paneer Chilli",
            "ru": "Панир в соусе чили",
            "price": "380"
          },
          {
            "name": "Mushroom Chilli",
            "ru": "Грибы в соусе чили",
            "price": "380"
          },
          {
            "name": "Veg Crispy",
            "ru": "Хрустящие овощи",
            "price": "280"
          },
          {
            "name": "Chilli Potato",
            "ru": "Картофель в соусе чили",
            "price": "280"
          },
          {
            "name": "Honey Chilli Potato",
            "ru": "Картофель с мёдом и чили",
            "price": "320",
            "fav": true
          },
          {
            "name": "Corn Crispy",
            "ru": "Хрустящая кукуруза",
            "price": "320"
          },
          {
            "name": "Mushroom Pepper Dry",
            "ru": "Сухие грибы с перцем",
            "price": "350"
          }
        ]
      },
      {
        "title": "Chinese Starters · Non-Veg",
        "ru": "Китайские закуски · с мясом",
        "items": [
          {
            "name": "Chicken Chilli",
            "ru": "Курица в соусе чили",
            "price": "380"
          },
          {
            "name": "Chicken Manchurian",
            "ru": "Курица «Маньчжурия»",
            "price": "380"
          },
          {
            "name": "Garlic Chicken",
            "ru": "Курица с чесноком",
            "price": "350"
          },
          {
            "name": "Chicken Crispy",
            "ru": "Хрустящая курица",
            "price": "350"
          },
          {
            "name": "Chicken 65",
            "ru": "Курица 65",
            "price": "380"
          },
          {
            "name": "Chicken Dry Fry",
            "ru": "Курица сухой обжарки",
            "price": "380"
          },
          {
            "name": "Chicken Lollipop (Fried / Tossed)",
            "ru": "Куриные крылышки «Лоллипоп» (жареные / в соусе)",
            "price": "350/380"
          },
          {
            "name": "Egg Chilli",
            "ru": "Яйца в соусе чили",
            "price": "320"
          },
          {
            "name": "Thai Basil Chicken",
            "ru": "Курица с тайским базиликом",
            "price": "380"
          },
          {
            "name": "Crispy Honey Chicken",
            "ru": "Хрустящая курица с мёдом",
            "price": "380"
          }
        ]
      },
      {
        "title": "Chinese Rice & Noodles",
        "ru": "Китайский рис и лапша",
        "items": [
          {
            "name": "Veg Fried Rice / Noodles",
            "ru": "Жареный рис / лапша с овощами",
            "price": "290"
          },
          {
            "name": "Chicken Fried Rice / Noodles",
            "ru": "Жареный рис / лапша с курицей",
            "price": "320"
          },
          {
            "name": "Prawns Fried Rice / Noodles",
            "ru": "Жареный рис / лапша с креветками",
            "price": "350"
          },
          {
            "name": "Veg Schezwan Fried Rice / Noodles",
            "ru": "Сычуаньский рис / лапша с овощами",
            "price": "310"
          },
          {
            "name": "Chicken Schezwan Fried Rice / Noodles",
            "ru": "Сычуаньский рис / лапша с курицей",
            "price": "350"
          },
          {
            "name": "Egg Fried Rice / Noodles",
            "ru": "Жареный рис / лапша с яйцом",
            "price": "300"
          },
          {
            "name": "Seafood Fried Rice / Noodles",
            "ru": "Жареный рис / лапша с морепродуктами",
            "price": "450"
          }
        ]
      },
      {
        "title": "Thai Specialities",
        "ru": "Тайские блюда",
        "items": [
          {
            "name": "Thai Green Curry (Veg / Chicken)",
            "ru": "Тайское зелёное карри (овощи / курица)",
            "price": "400/600"
          },
          {
            "name": "Thai Red Curry (Veg / Chicken)",
            "ru": "Тайское красное карри (овощи / курица)",
            "price": "400/600"
          },
          {
            "name": "Pad Thai Noodles (Veg / Chicken / Prawns)",
            "ru": "Лапша пад-тай (овощи / курица / креветки)",
            "price": "400/600/700"
          },
          {
            "name": "Thai Basil Fried Rice (Veg / Chicken)",
            "ru": "Жареный рис с тайским базиликом (овощи / курица)",
            "price": "400/520"
          }
        ]
      }
    ]
  },
  {
    "id": "indian",
    "title": "Indian kitchen",
    "ru": "Индийская кухня",
    "blurb": "Curries, biryani, naan and raita.",
    "blurbRu": "Карри, бирьяни, наан и райта.",
    "sections": [
      {
        "title": "Indian Mains · Veg",
        "ru": "Индийские блюда · вегетарианские",
        "items": [
          {
            "name": "Dal Fry",
            "ru": "Дал фрай (жареная чечевица)",
            "price": "220"
          },
          {
            "name": "Dal Tadka",
            "ru": "Дал тадка (чечевица со специями)",
            "price": "250"
          },
          {
            "name": "Mix Veg",
            "ru": "Овощное ассорти в соусе",
            "price": "300"
          },
          {
            "name": "Aloo Mutter",
            "ru": "Картофель с зелёным горошком",
            "price": "250"
          },
          {
            "name": "Mushroom Masala",
            "ru": "Грибы масала",
            "price": "350"
          },
          {
            "name": "Palak Paneer",
            "ru": "Палак панир (сыр в шпинатном соусе)",
            "price": "350"
          },
          {
            "name": "Paneer Butter Masala",
            "ru": "Панир баттер масала",
            "price": "350"
          },
          {
            "name": "Mushroom Mutter Masala",
            "ru": "Грибы с горошком в соусе масала",
            "price": "320"
          },
          {
            "name": "Paneer Kadai",
            "ru": "Панир кадай",
            "price": "350"
          },
          {
            "name": "Paneer Tikka Masala",
            "ru": "Панир тикка масала",
            "price": "380"
          },
          {
            "name": "Malai Kofta",
            "ru": "Малай кофта (шарики в сливочном соусе)",
            "price": "400"
          },
          {
            "name": "Veg Makhanwala",
            "ru": "Овощи макханвала в сливочном соусе",
            "price": "320"
          },
          {
            "name": "Mutter Paneer",
            "ru": "Панир с зелёным горошком",
            "price": "350"
          }
        ]
      },
      {
        "title": "Indian Mains · Non-Veg",
        "ru": "Индийские блюда · с мясом и рыбой",
        "items": [
          {
            "name": "Egg Curry",
            "ru": "Яичное карри",
            "price": "350"
          },
          {
            "name": "Chicken Masala",
            "ru": "Курица масала",
            "price": "420"
          },
          {
            "name": "Chicken Kadai",
            "ru": "Курица кадай",
            "price": "420"
          },
          {
            "name": "Chicken Kolhapuri",
            "ru": "Курица по-колхапурски",
            "price": "420"
          },
          {
            "name": "Chicken Tikka Masala",
            "ru": "Курица тикка масала",
            "price": "480"
          },
          {
            "name": "Butter Chicken",
            "ru": "Курица баттер чикен",
            "price": "450"
          },
          {
            "name": "Fish Masala",
            "ru": "Рыба масала",
            "price": "480"
          },
          {
            "name": "Prawns Masala",
            "ru": "Креветки масала",
            "price": "480"
          },
          {
            "name": "Chicken Dopiaza",
            "ru": "Курица допияза с луком",
            "price": "420"
          },
          {
            "name": "Chicken Hyderabadi",
            "ru": "Курица по-хайдарабадски",
            "price": "450"
          },
          {
            "name": "Chicken Curry",
            "ru": "Куриное карри",
            "price": "420"
          }
        ]
      },
      {
        "title": "Indian Rice",
        "ru": "Индийские блюда из риса",
        "items": [
          {
            "name": "Steamed Rice",
            "ru": "Рис на пару",
            "price": "120"
          },
          {
            "name": "Veg Pulao",
            "ru": "Овощной пулао",
            "price": "250"
          },
          {
            "name": "Jeera Rice",
            "ru": "Рис с зирой",
            "price": "180"
          },
          {
            "name": "Lemon Rice",
            "ru": "Лимонный рис",
            "price": "250"
          },
          {
            "name": "Veg Biryani",
            "ru": "Овощной бирьяни",
            "price": "320"
          },
          {
            "name": "Chicken Biryani",
            "ru": "Бирьяни с курицей",
            "price": "380"
          },
          {
            "name": "Prawns Biryani",
            "ru": "Бирьяни с креветками",
            "price": "400"
          },
          {
            "name": "Seafood Biryani",
            "ru": "Бирьяни с морепродуктами",
            "price": "450"
          },
          {
            "name": "Egg Biryani",
            "ru": "Бирьяни с яйцом",
            "price": "320"
          },
          {
            "name": "Curd Rice",
            "ru": "Рис с йогуртом",
            "price": "250"
          },
          {
            "name": "Dal Khichdi",
            "ru": "Дал кичди (рис с чечевицей)",
            "price": "280"
          }
        ]
      },
      {
        "title": "Indian Breads",
        "ru": "Индийские лепёшки",
        "items": [
          {
            "name": "Roti",
            "ru": "Роти",
            "price": "30"
          },
          {
            "name": "Butter Roti",
            "ru": "Роти с маслом",
            "price": "40"
          },
          {
            "name": "Plain Naan",
            "ru": "Обычный наан",
            "price": "60"
          },
          {
            "name": "Butter Naan",
            "ru": "Наан с маслом",
            "price": "80"
          },
          {
            "name": "Cheese Naan",
            "ru": "Наан с сыром",
            "price": "140"
          },
          {
            "name": "Garlic Naan",
            "ru": "Наан с чесноком",
            "price": "100"
          },
          {
            "name": "Cheese Garlic Naan",
            "ru": "Наан с сыром и чесноком",
            "price": "160"
          },
          {
            "name": "Cheese Chilli Garlic Naan",
            "ru": "Наан с сыром, чили и чесноком",
            "price": "180"
          },
          {
            "name": "Aloo Paratha with Curd",
            "ru": "Алу паратха с йогуртом",
            "price": "180"
          },
          {
            "name": "Paneer Paratha with Curd",
            "ru": "Панир паратха с йогуртом",
            "price": "200"
          }
        ]
      },
      {
        "title": "Raita",
        "ru": "Райта",
        "items": [
          {
            "name": "Plain Curd",
            "ru": "Натуральный йогурт",
            "price": "80"
          },
          {
            "name": "Veg Raita",
            "ru": "Овощная райта",
            "price": "180"
          },
          {
            "name": "Cucumber Raita",
            "ru": "Райта с огурцом",
            "price": "150"
          },
          {
            "name": "Pineapple Raita",
            "ru": "Райта с ананасом",
            "price": "200"
          },
          {
            "name": "Mix Fruit Raita",
            "ru": "Райта из смеси фруктов",
            "price": "220"
          }
        ]
      }
    ]
  },
  {
    "id": "grill",
    "title": "Grill, pizza & pasta",
    "ru": "Гриль, пицца и паста",
    "blurb": "Sizzlers, steaks, burgers, pizza and penne.",
    "blurbRu": "Сиззлеры, стейки, бургеры, пицца и пенне.",
    "sections": [
      {
        "title": "Sizzlers",
        "ru": "Блюда на горячей сковороде",
        "items": [
          {
            "name": "Chicken Steak Sizzler",
            "ru": "Куриный стейк на горячей сковороде",
            "price": "600"
          },
          {
            "name": "Kingfish Steak Sizzler",
            "ru": "Стейк из королевской рыбы на горячей сковороде",
            "price": "900"
          },
          {
            "name": "Chicken Steak with Mushroom Sauce Sizzler",
            "ru": "Куриный стейк с грибным соусом на сковороде",
            "price": "700"
          },
          {
            "name": "Chicken Garlic Steak Sizzler",
            "ru": "Куриный стейк с чесноком на сковороде",
            "price": "650"
          },
          {
            "name": "Veg Sizzler",
            "ru": "Овощи на горячей сковороде",
            "price": "550"
          },
          {
            "name": "Mixed Seafood Sizzler",
            "ru": "Морепродукты на горячей сковороде",
            "price": "800"
          }
        ]
      },
      {
        "title": "Steaks",
        "ru": "Стейки",
        "items": [
          {
            "name": "Chicken Steak with Mushroom Sauce",
            "ru": "Куриный стейк с грибным соусом",
            "price": "550"
          },
          {
            "name": "Kingfish Steak",
            "ru": "Стейк из королевской рыбы",
            "price": "850"
          },
          {
            "name": "Chicken Garlic Steak",
            "ru": "Куриный стейк с чесноком",
            "price": "550"
          },
          {
            "name": "Prawns Steak",
            "ru": "Стейк из креветок",
            "price": "850"
          },
          {
            "name": "Mixed Seafood Steak",
            "ru": "Стейк из ассорти морепродуктов",
            "price": "950"
          }
        ]
      },
      {
        "title": "Burgers",
        "ru": "Бургеры",
        "items": [
          {
            "name": "Veg Burger",
            "ru": "Овощной бургер",
            "price": "300/350"
          },
          {
            "name": "Chicken Burger",
            "ru": "Куриный бургер",
            "price": "350/380"
          },
          {
            "name": "Chicken Roasted Burger",
            "ru": "Бургер с запечённой курицей",
            "price": "380/410"
          },
          {
            "name": "Chicken Steak Burger",
            "ru": "Бургер с куриным стейком",
            "price": "410/450"
          },
          {
            "name": "Fish Steak Burger",
            "ru": "Бургер с рыбным стейком",
            "price": "500/550"
          },
          {
            "name": "Paneer Steak Burger",
            "ru": "Бургер со стейком из панира",
            "price": "350/380"
          }
        ],
        "note": "Without / with cheese",
        "noteRu": "Без сыра / с сыром"
      },
      {
        "title": "Pizza",
        "ru": "Пицца",
        "items": [
          {
            "name": "Margherita",
            "ru": "Маргарита",
            "price": "400",
            "desc": "Fresh tomato, cheese, basil",
            "descRu": "Свежий помидор, сыр, базилик"
          },
          {
            "name": "Farmhouse Pizza",
            "ru": "Пицца «Фермерская»",
            "price": "450",
            "desc": "Capsicum, tomato, onion, mushrooms, spinach, cheese",
            "descRu": "Сладкий перец, помидор, лук, грибы, шпинат, сыр"
          },
          {
            "name": "Pepperoni Pizza",
            "ru": "Пицца с пепперони",
            "price": "550",
            "desc": "Chicken salami, capsicum, tomato, cheese",
            "descRu": "Куриная салями, сладкий перец, помидор, сыр"
          },
          {
            "name": "Frutti di Mare",
            "ru": "Пицца «Фрутти ди маре»",
            "price": "700",
            "desc": "Prawns, calamari, tomato, cheese, basil",
            "descRu": "Креветки, кальмары, помидор, сыр, базилик"
          },
          {
            "name": "Polloe Seafood Cheese Pizza",
            "ru": "Пицца с морепродуктами и сыром",
            "price": "550",
            "desc": "Fish, prawns, calamari, cheese",
            "descRu": "Рыба, креветки, кальмары, сыр"
          },
          {
            "name": "Seafood Cheese Pizza",
            "ru": "Сырная пицца с морепродуктами",
            "price": "750",
            "desc": "Fish, prawns, calamari, cheese",
            "descRu": "Рыба, креветки, кальмары, сыр"
          },
          {
            "name": "Hawaiian Pizza",
            "ru": "Гавайская пицца",
            "price": "580",
            "desc": "Chicken, pineapple, cheese",
            "descRu": "Курица, ананас, сыр"
          },
          {
            "name": "Paneer Tikka Pizza",
            "ru": "Пицца с панир тикка",
            "price": "480"
          }
        ]
      },
      {
        "title": "Italian Pasta · Penne",
        "ru": "Итальянская паста · пенне",
        "items": [
          {
            "name": "Pomodoro",
            "ru": "Помодоро (с томатами)",
            "price": "350",
            "desc": "Fresh tomato, cheese, basil",
            "descRu": "Свежие помидоры, сыр, базилик"
          },
          {
            "name": "Al Funghi",
            "ru": "Паста с грибами в сливочном соусе",
            "price": "400",
            "desc": "Mushrooms in a creamy white sauce",
            "descRu": "Грибы в сливочном соусе"
          },
          {
            "name": "Al Pesto",
            "ru": "Паста песто",
            "price": "480",
            "desc": "Fresh basil, nuts, Parmesan",
            "descRu": "Свежий базилик, орехи, пармезан"
          },
          {
            "name": "Carbonara",
            "ru": "Карбонара",
            "price": "480",
            "desc": "Bacon, egg, pepper, cheese",
            "descRu": "Бекон, яйцо, перец, сыр"
          },
          {
            "name": "Scoglio",
            "ru": "Скольо (паста с морепродуктами)",
            "price": "550",
            "desc": "Prawns, calamari, tomato, cheese, parsley",
            "descRu": "Креветки, кальмары, помидор, сыр, петрушка"
          },
          {
            "name": "Ala Pollo (Chicken in Creamy White Sauce)",
            "ru": "Паста с курицей в сливочном соусе",
            "price": "480"
          },
          {
            "name": "Pollo e Funghi",
            "ru": "Паста с курицей и грибами",
            "price": "550",
            "desc": "Chicken, mushroom, tomato, cheese, parsley",
            "descRu": "Курица, грибы, помидор, сыр, петрушка"
          },
          {
            "name": "Mare 'n' Monti",
            "ru": "Маре э Монти (креветки и грибы)",
            "price": "400",
            "desc": "Prawns, mushroom, tomato, cheese, parsley",
            "descRu": "Креветки, грибы, помидор, сыр, петрушка"
          },
          {
            "name": "Bolognese",
            "ru": "Болоньезе",
            "price": "550",
            "desc": "Chicken, bacon, tomato, Parmesan",
            "descRu": "Курица, бекон, помидор, пармезан"
          },
          {
            "name": "Marinara",
            "ru": "Маринара",
            "price": "650",
            "desc": "Seafood, tomato, cheese, parsley",
            "descRu": "Морепродукты, помидор, сыр, петрушка"
          }
        ]
      }
    ]
  },
  {
    "id": "sweet",
    "title": "Something sweet",
    "ru": "Сладкое",
    "blurb": "Pancakes, fruit and ice cream.",
    "blurbRu": "Блинчики, фрукты и мороженое.",
    "sections": [
      {
        "title": "Pancakes",
        "ru": "Блинчики",
        "items": [
          {
            "name": "Nutella Pancake",
            "ru": "Блинчики с Nutella",
            "price": "200/280"
          },
          {
            "name": "Banana Pancake",
            "ru": "Банановые блинчики",
            "price": "180/250"
          },
          {
            "name": "Chocolate Pancake",
            "ru": "Шоколадные блинчики",
            "price": "200/260"
          },
          {
            "name": "Mix Fruit Pancake",
            "ru": "Блинчики с фруктами",
            "price": "220/280"
          },
          {
            "name": "Lemon Sugar Pancake",
            "ru": "Блинчики с лимоном и сахаром",
            "price": "150/220"
          },
          {
            "name": "Honey Pancake",
            "ru": "Блинчики с мёдом",
            "price": "150/220"
          },
          {
            "name": "Coconut Pancake",
            "ru": "Кокосовые блинчики",
            "price": "160/220"
          }
        ],
        "note": "Plain / with ice cream",
        "noteRu": "Без мороженого / с мороженым"
      },
      {
        "title": "Desserts",
        "ru": "Десерты",
        "items": [
          {
            "name": "Ice Cream (Choice of Flavours)",
            "ru": "Мороженое на выбор",
            "price": "150"
          },
          {
            "name": "Fruit Salad with Ice Cream",
            "ru": "Фруктовый салат с мороженым",
            "price": "300"
          },
          {
            "name": "Fruit Salad with Curd",
            "ru": "Фруктовый салат с йогуртом",
            "price": "300"
          },
          {
            "name": "Banana Fritter",
            "ru": "Банан в кляре",
            "price": "180"
          },
          {
            "name": "Banana Split with Ice Cream",
            "ru": "Банановый сплит с мороженым",
            "price": "250"
          }
        ]
      }
    ]
  },
  {
    "id": "drinks",
    "title": "Tropical sips",
    "ru": "Тропические напитки",
    "blurb": "Fresh juices, lassi, shakes and mocktails.",
    "blurbRu": "Свежие соки, ласси, шейки и безалкогольные коктейли.",
    "sections": [
      {
        "title": "Fresh Juices",
        "ru": "Свежевыжатые соки",
        "items": [
          {
            "name": "Watermelon / Pineapple / Orange / Papaya",
            "ru": "Арбуз / ананас / апельсин / папайя",
            "price": "190"
          },
          {
            "name": "Mango / Strawberry",
            "ru": "Манго / клубника",
            "price": "250"
          },
          {
            "name": "Mix Fruit Juice",
            "ru": "Сок из смеси фруктов",
            "price": "250"
          },
          {
            "name": "Grape Juice",
            "ru": "Виноградный сок",
            "price": "250"
          },
          {
            "name": "Pomegranate Juice",
            "ru": "Гранатовый сок",
            "price": "250"
          },
          {
            "name": "Carrot Juice",
            "ru": "Морковный сок",
            "price": "180"
          },
          {
            "name": "Mint Lemon Juice (Lemonana)",
            "ru": "Лимонный сок с мятой (Лемонана)",
            "price": "190"
          },
          {
            "name": "Lime Juice",
            "ru": "Сок лайма",
            "price": "120"
          },
          {
            "name": "Pineapple Basil Juice",
            "ru": "Ананасовый сок с базиликом",
            "price": "210"
          }
        ]
      },
      {
        "title": "Lassi",
        "ru": "Ласси",
        "items": [
          {
            "name": "Lassi (Sweet / Salty)",
            "ru": "Сладкий / солёный ласси",
            "price": "180"
          },
          {
            "name": "Banana Lassi",
            "ru": "Банановый ласси",
            "price": "190"
          },
          {
            "name": "Mango Lassi",
            "ru": "Манговый ласси",
            "price": "220"
          },
          {
            "name": "Mixed Fruit Lassi",
            "ru": "Ласси из смеси фруктов",
            "price": "250"
          },
          {
            "name": "Papaya Lassi",
            "ru": "Ласси с папайей",
            "price": "210"
          },
          {
            "name": "Mango Mint Lassi",
            "ru": "Манговый ласси с мятой",
            "price": "250"
          },
          {
            "name": "Coconut Lassi",
            "ru": "Кокосовый ласси",
            "price": "220"
          },
          {
            "name": "Avocado Lassi",
            "ru": "Ласси с авокадо",
            "price": "250"
          }
        ]
      },
      {
        "title": "Milkshakes",
        "ru": "Молочные коктейли",
        "items": [
          {
            "name": "Cold Coffee",
            "ru": "Холодный кофе",
            "price": "190"
          },
          {
            "name": "Chocolate Milkshake",
            "ru": "Шоколадный молочный коктейль",
            "price": "220"
          },
          {
            "name": "Banana Milkshake",
            "ru": "Банановый молочный коктейль",
            "price": "210"
          },
          {
            "name": "Mango Milkshake",
            "ru": "Манговый молочный коктейль",
            "price": "250"
          },
          {
            "name": "Strawberry Milkshake",
            "ru": "Клубничный молочный коктейль",
            "price": "250"
          },
          {
            "name": "Oreo Chocolate Shake",
            "ru": "Шоколадный коктейль с Oreo",
            "price": "210"
          },
          {
            "name": "Pomegranate Milkshake",
            "ru": "Гранатовый молочный коктейль",
            "price": "280"
          },
          {
            "name": "Papaya Shake",
            "ru": "Коктейль с папайей",
            "price": "220"
          },
          {
            "name": "Mango Papaya Shake",
            "ru": "Коктейль с манго и папайей",
            "price": "260"
          },
          {
            "name": "Avocado Shake",
            "ru": "Коктейль с авокадо",
            "price": "260"
          },
          {
            "name": "Vanilla Shake",
            "ru": "Ванильный коктейль",
            "price": "220"
          },
          {
            "name": "Nutella Shake",
            "ru": "Коктейль с Nutella",
            "price": "260"
          }
        ]
      },
      {
        "title": "Mocktails",
        "ru": "Безалкогольные коктейли",
        "items": [
          {
            "name": "Virgin Mojito",
            "ru": "Безалкогольный мохито",
            "price": "300"
          },
          {
            "name": "Virgin Piña Colada",
            "ru": "Безалкогольная пина колада",
            "price": "300",
            "desc": "Pineapple juice, coconut cream, sweetener",
            "descRu": "Ананасовый сок, кокосовые сливки, подсластитель"
          },
          {
            "name": "Mickey Mouse",
            "ru": "Микки Маус",
            "price": "350",
            "desc": "Pineapple juice, orange juice, vanilla ice cream",
            "descRu": "Ананасовый и апельсиновый сок, ванильное мороженое"
          },
          {
            "name": "Fruit Punch",
            "ru": "Фруктовый пунш",
            "price": "380",
            "desc": "Pineapple juice, orange juice, mango juice, vanilla ice cream",
            "descRu": "Ананасовый, апельсиновый, манговый сок, ванильное мороженое"
          },
          {
            "name": "Blue Lagoon",
            "ru": "Голубая лагуна",
            "price": "350",
            "desc": "Blue Curaçao, lime, Sprite",
            "descRu": "Блю кюрасао, лайм, Sprite"
          },
          {
            "name": "Ajoba Special",
            "ru": "Фирменный коктейль Ajoba",
            "price": "380",
            "desc": "Pineapple, orange, lime, grenadine",
            "descRu": "Ананас, апельсин, лайм, гренадин",
            "tag": "house"
          },
          {
            "name": "Pink Paradise",
            "ru": "Розовый рай",
            "price": "380",
            "desc": "Strawberry syrup, pineapple",
            "descRu": "Клубничный сироп, ананас"
          },
          {
            "name": "Sunset Bliss",
            "ru": "Закатное блаженство",
            "price": "380",
            "desc": "Orange, mango & grenadine",
            "descRu": "Апельсин, манго, гренадин"
          },
          {
            "name": "Beach Punch",
            "ru": "Пляжный пунш",
            "price": "420",
            "desc": "Pineapple, orange, mango, lemon",
            "descRu": "Ананас, апельсин, манго, лимон"
          }
        ]
      },
      {
        "title": "Cold Drinks",
        "ru": "Холодные напитки",
        "items": [
          {
            "name": "Cola, Sprite, Fanta, Slice",
            "ru": "Кола / Sprite / Fanta / Slice",
            "price": "40"
          },
          {
            "name": "Mineral Water",
            "ru": "Минеральная вода",
            "price": "40"
          },
          {
            "name": "Lime Soda (Sweet / Salted)",
            "ru": "Сладкая / солёная содовая с лаймом",
            "price": "120"
          },
          {
            "name": "Soda",
            "ru": "Содовая",
            "price": "50"
          },
          {
            "name": "Tonic Water",
            "ru": "Тоник",
            "price": "120"
          },
          {
            "name": "Diet Coke",
            "ru": "Диетическая кола",
            "price": "120"
          },
          {
            "name": "Lemon Iced Tea",
            "ru": "Холодный чай с лимоном",
            "price": "150"
          },
          {
            "name": "Red Bull",
            "ru": "Red Bull",
            "price": "220"
          }
        ]
      }
    ]
  },
  {
    "id": "bar",
    "title": "From the bar",
    "ru": "Бар",
    "blurb": "Sunset cocktails, cold beer, feni and spirits by the 60 ml.",
    "blurbRu": "Коктейли на закате, холодное пиво, фени и крепкие напитки по 60 мл.",
    "sections": [
      {
        "title": "Cocktails",
        "ru": "Алкогольные коктейли",
        "items": [
          {
            "name": "Mojito",
            "ru": "Мохито",
            "price": "450",
            "desc": "Lemon, mint leaves, sugar, Sprite, rum",
            "descRu": "Лимон, листья мяты, сахар, Sprite, ром"
          },
          {
            "name": "Piña Colada",
            "ru": "Пина колада",
            "price": "450",
            "desc": "Coconut cream, pineapple juice, white rum, vanilla ice cream",
            "descRu": "Кокосовые сливки, ананасовый сок, белый ром, ванильное мороженое"
          },
          {
            "name": "Cosmopolitan",
            "ru": "Космополитен",
            "price": "500",
            "desc": "Vodka, cranberry juice, triple sec, lemon juice",
            "descRu": "Водка, клюквенный сок, трипл-сек, лимонный сок"
          },
          {
            "name": "Margarita",
            "ru": "Маргарита",
            "price": "800",
            "desc": "Tequila, lime juice, triple sec",
            "descRu": "Текила, сок лайма, трипл-сек"
          },
          {
            "name": "Tequila Sunrise",
            "ru": "Текила санрайз",
            "price": "600",
            "desc": "Tequila, grenadine syrup, orange juice, pineapple juice",
            "descRu": "Текила, гренадин, апельсиновый и ананасовый сок"
          },
          {
            "name": "Apple Martini",
            "ru": "Яблочный мартини",
            "price": "550",
            "desc": "Green apple crush, vodka, triple sec",
            "descRu": "Зелёное яблоко, водка, трипл-сек"
          },
          {
            "name": "Sex on the Beach",
            "ru": "Секс на пляже",
            "price": "450",
            "desc": "Vodka, cranberry juice, peach schnapps, orange juice",
            "descRu": "Водка, клюквенный сок, персиковый ликёр, апельсиновый сок"
          },
          {
            "name": "Daiquiri",
            "ru": "Дайкири",
            "price": "450",
            "desc": "White rum, lemon juice, triple sec",
            "descRu": "Белый ром, лимонный сок, трипл-сек"
          },
          {
            "name": "Blue Lagoon",
            "ru": "Голубая лагуна",
            "price": "450",
            "desc": "Blue Curaçao, lemon juice, vodka, Sprite",
            "descRu": "Блю кюрасао, лимонный сок, водка, Sprite"
          },
          {
            "name": "Sangria",
            "ru": "Сангрия",
            "price": "600",
            "desc": "Fresh fruit, orange juice, red wine, brandy",
            "descRu": "Свежие фрукты, апельсиновый сок, красное вино, бренди"
          },
          {
            "name": "Blue Hawaiian",
            "ru": "Голубые Гавайи",
            "price": "500",
            "desc": "Blue Curaçao, rum, pineapple juice, cream",
            "descRu": "Блю кюрасао, ром, ананасовый сок, сливки"
          },
          {
            "name": "Whiskey Sour",
            "ru": "Виски сауэр",
            "price": "600",
            "desc": "Egg white, whiskey, pineapple juice, cream",
            "descRu": "Яичный белок, виски, ананасовый сок, сливки"
          },
          {
            "name": "Devil's Margarita",
            "ru": "Дьявольская маргарита",
            "price": "550",
            "desc": "Tequila, lime juice, triple sec, red wine",
            "descRu": "Текила, сок лайма, трипл-сек, красное вино"
          },
          {
            "name": "Watermelon Mojito",
            "ru": "Арбузный мохито",
            "price": "450",
            "desc": "Fresh watermelon, white rum, lemon, mint leaves, Sprite",
            "descRu": "Свежий арбуз, белый ром, лимон, листья мяты, Sprite"
          },
          {
            "name": "Strawberry Mojito",
            "ru": "Клубничный мохито",
            "price": "450",
            "desc": "Strawberry crush, strawberry vodka, Sprite, lemon, mint leaves",
            "descRu": "Клубничный сироп, клубничная водка, Sprite, лимон, листья мяты"
          },
          {
            "name": "Guava Mary",
            "ru": "Гуава Мэри",
            "price": "480",
            "desc": "Guava juice, vodka, lemon juice, Tabasco sauce",
            "descRu": "Сок гуавы, водка, лимонный сок, соус табаско"
          },
          {
            "name": "Bloody Mary",
            "ru": "Кровавая Мэри",
            "price": "380",
            "desc": "Tomato juice, vodka, lemon juice, Tabasco sauce",
            "descRu": "Томатный сок, водка, лимонный сок, соус табаско"
          },
          {
            "name": "Cuba Libre",
            "ru": "Куба либре",
            "price": "380",
            "desc": "Fresh lime juice, white rum, Coke",
            "descRu": "Свежий сок лайма, белый ром, кола"
          },
          {
            "name": "Mai Tai",
            "ru": "Май тай",
            "price": "550",
            "desc": "Dark rum, white rum, pineapple juice, lime juice",
            "descRu": "Тёмный и белый ром, ананасовый сок, сок лайма"
          },
          {
            "name": "Fenny Runny",
            "ru": "Фени ранни",
            "price": "450",
            "desc": "Cashew feni, orange juice, lime juice",
            "descRu": "Фени из кешью, апельсиновый сок, сок лайма"
          },
          {
            "name": "LIT (Long Island Iced Tea)",
            "ru": "Лонг-Айленд айс ти (LIT)",
            "price": "800",
            "desc": "Vodka, white rum, tequila, gin, lemon juice, triple sec Coke",
            "descRu": "Водка, белый ром, текила, джин, лимонный сок, трипл-сек, кола"
          }
        ]
      },
      {
        "title": "Beers",
        "ru": "Пиво",
        "items": [
          {
            "name": "Kingfisher Premium 650 ml",
            "ru": "Кингфишер Премиум 650 мл",
            "price": "200"
          },
          {
            "name": "Kingfisher Premium Pint 330 ml",
            "ru": "Кингфишер Премиум 330 мл",
            "price": "150"
          },
          {
            "name": "Kingfisher Strong 650 ml",
            "ru": "Кингфишер Стронг 650 мл",
            "price": "230"
          },
          {
            "name": "Kingfisher Ultra Pint 330 ml",
            "ru": "Кингфишер Ультра 330 мл",
            "price": "170"
          },
          {
            "name": "Budweiser 650 ml",
            "ru": "Будвайзер 650 мл",
            "price": "250"
          },
          {
            "name": "Budweiser 330 ml",
            "ru": "Будвайзер 330 мл",
            "price": "160"
          },
          {
            "name": "Budweiser Magnum 330 ml",
            "ru": "Будвайзер Магнум 330 мл",
            "price": "180"
          },
          {
            "name": "Budweiser Magnum 650 ml",
            "ru": "Будвайзер Магнум 650 мл",
            "price": "300"
          },
          {
            "name": "Tuborg Strong 650 ml",
            "ru": "Туборг Стронг 650 мл",
            "price": "250"
          },
          {
            "name": "Tuborg Small 330 ml",
            "ru": "Туборг 330 мл",
            "price": "160"
          },
          {
            "name": "Breezer",
            "ru": "Бризер",
            "price": "190"
          },
          {
            "name": "Hoegaarden",
            "ru": "Хугарден",
            "price": "270"
          },
          {
            "name": "People's",
            "ru": "Пиплс",
            "price": "250"
          },
          {
            "name": "Corona Extra",
            "ru": "Корона Экстра",
            "price": "250"
          },
          {
            "name": "Carlsberg Pint 330 ml",
            "ru": "Карлсберг 330 мл",
            "price": "160"
          },
          {
            "name": "Carlsberg Strong",
            "ru": "Карлсберг Стронг",
            "price": "250"
          }
        ]
      },
      {
        "title": "Goan Spirits · 60 ml",
        "ru": "Гоанский алкоголь · 60 мл",
        "items": [
          {
            "name": "Cashew Feni",
            "ru": "Фени из кешью",
            "price": "180"
          },
          {
            "name": "Coconut Feni",
            "ru": "Кокосовый фени",
            "price": "200"
          },
          {
            "name": "Urrak",
            "ru": "Уррак",
            "price": "300"
          }
        ]
      },
      {
        "title": "Gin · 60 ml",
        "ru": "Джин · 60 мл",
        "items": [
          {
            "name": "Bombay Sapphire",
            "ru": "Бомбей Сапфир",
            "price": "400"
          },
          {
            "name": "Blue Riband",
            "ru": "Блю Рибанд",
            "price": "220"
          },
          {
            "name": "Greater Than",
            "ru": "Грейтер Зэн",
            "price": "300"
          },
          {
            "name": "Stranger & Sons",
            "ru": "Стрейнджер энд Санс",
            "price": "150"
          },
          {
            "name": "Tickle",
            "ru": "Тикл",
            "price": "200"
          }
        ]
      },
      {
        "title": "Whisky · 60 ml",
        "ru": "Виски · 60 мл",
        "items": [
          {
            "name": "Blenders Reserve",
            "ru": "Блендерс Резерв",
            "price": "220"
          },
          {
            "name": "Blenders Pride",
            "ru": "Блендерс Прайд",
            "price": "220"
          },
          {
            "name": "Signature",
            "ru": "Сигнатюр",
            "price": "250"
          },
          {
            "name": "Royal Stag",
            "ru": "Роял Стэг",
            "price": "120"
          },
          {
            "name": "Royal Challenge",
            "ru": "Роял Челлендж",
            "price": "150"
          },
          {
            "name": "McDowell's",
            "ru": "Макдауэллс",
            "price": "120"
          },
          {
            "name": "Antiquity",
            "ru": "Антиквити",
            "price": "250"
          }
        ]
      },
      {
        "title": "Scotch Whisky · 60 ml",
        "ru": "Шотландский виски · 60 мл",
        "items": [
          {
            "name": "100 Pipers",
            "ru": "100 Пайперс",
            "price": "300"
          },
          {
            "name": "Black Dog",
            "ru": "Блэк Дог",
            "price": "320"
          },
          {
            "name": "Teacher's",
            "ru": "Тичерс",
            "price": "300"
          },
          {
            "name": "Black & White",
            "ru": "Блэк энд Уайт",
            "price": "320"
          },
          {
            "name": "Vat 69",
            "ru": "Ват 69",
            "price": "250"
          },
          {
            "name": "Red Label",
            "ru": "Ред Лейбл",
            "price": "450"
          },
          {
            "name": "Jack Daniel's",
            "ru": "Джек Дэниелс",
            "price": "700"
          },
          {
            "name": "Chivas Regal",
            "ru": "Чивас Ригал",
            "price": "700"
          },
          {
            "name": "Black Label",
            "ru": "Блэк Лейбл",
            "price": "650"
          },
          {
            "name": "Ballantine's",
            "ru": "Баллантайнс",
            "price": "550"
          },
          {
            "name": "Woodburns",
            "ru": "Вудбёрнс",
            "price": "450"
          }
        ]
      },
      {
        "title": "Rum · 60 ml",
        "ru": "Ром · 60 мл",
        "items": [
          {
            "name": "Old Monk",
            "ru": "Олд Монк",
            "price": "120"
          },
          {
            "name": "Bacardi White / Lemon",
            "ru": "Бакарди белый / лимонный",
            "price": "180"
          },
          {
            "name": "McDowell's White Rum",
            "ru": "Макдауэллс белый ром",
            "price": "150"
          },
          {
            "name": "Malibu",
            "ru": "Малибу",
            "price": "380"
          },
          {
            "name": "Cabu",
            "ru": "Кабу",
            "price": "380"
          }
        ]
      },
      {
        "title": "Vodka · 60 ml",
        "ru": "Водка · 60 мл",
        "items": [
          {
            "name": "Romanov",
            "ru": "Романов",
            "price": "120"
          },
          {
            "name": "Smirnoff / Minty Jamun",
            "ru": "Смирнофф / мятный джамун",
            "price": "200"
          },
          {
            "name": "Magic Moments",
            "ru": "Мэджик Моментс",
            "price": "180"
          },
          {
            "name": "Absolut",
            "ru": "Абсолют",
            "price": "450"
          }
        ]
      },
      {
        "title": "Brandy · 60 ml",
        "ru": "Бренди · 60 мл",
        "items": [
          {
            "name": "Honey Bee",
            "ru": "Хани Би",
            "price": "120"
          },
          {
            "name": "Mansion House",
            "ru": "Мэншн Хаус",
            "price": "180"
          }
        ]
      },
      {
        "title": "Tequila Shots & More",
        "ru": "Текила, шоты и другое",
        "items": [
          {
            "name": "Desmondji Tequila",
            "ru": "Десмонджи текила",
            "price": "450"
          },
          {
            "name": "Villa Vercelli",
            "ru": "Вилла Верчелли",
            "price": "550"
          },
          {
            "name": "Jägerbomb",
            "ru": "Егер-бомба",
            "price": "650",
            "desc": "Jägermeister, Red Bull",
            "descRu": "Егермейстер, Red Bull"
          },
          {
            "name": "Fireball",
            "ru": "Файербол",
            "price": "350"
          }
        ]
      }
    ]
  }
];
