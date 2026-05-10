// ── FOOD DATABASE (per 100g) ──
const FOODS = {
  "Apple": { cal: 56, protein: 0.35, carbs: 12.5, fats: 0.55 },
  "Banana": { cal: 105, protein: 1.3, carbs: 24, fats: 0.33 },
  "Mango": { cal: 42, protein: 0.55, carbs: 9, fats: 0.55 },
  "Papaya": { cal: 24, protein: 0.42, carbs: 4.6, fats: 0.16 },
  "Pineapple": { cal: 43, protein: 0.52, carbs: 9.4, fats: 0.16 },
  "Guava": { cal: 32, protein: 1.4, carbs: 5.1, fats: 0.32 },
  "Watermelon": { cal: 30, protein: 0.6, carbs: 8, fats: 0.2 },
  "Orange": { cal: 37, protein: 0.7, carbs: 8, fats: 0.13 },
  "Grapes": { cal: 55, protein: 0.8, carbs: 12.5, fats: 0.3 },
  "Pomegranate": { cal: 55, protein: 1.3, carbs: 11.5, fats: 0.15 },
  "Litchi": { cal: 54, protein: 1.0, carbs: 11.4, fats: 0.26 },
  "Custard Apple": { cal: 99, protein: 1.6, carbs: 20.3, fats: 0.67 },
  "Jackfruit": { cal: 72, protein: 2.7, carbs: 14, fats: 0.15 },
  "Pear": { cal: 38, protein: 0.36, carbs: 8.1, fats: 0.27 },
  "Peach": { cal: 40, protein: 0.86, carbs: 7.8, fats: 0.37 },
  "Plum": { cal: 57, protein: 0.64, carbs: 12.1, fats: 0.4 },
  "Apricot (dried)": { cal: 316, protein: 3.2, carbs: 72.6, fats: 0.7 },
  "Dates (dry)": { cal: 320, protein: 2.5, carbs: 75, fats: 0.35 },
  "Raisins": { cal: 305, protein: 2.6, carbs: 71, fats: 0.34 },
  "Avocado": { cal: 144, protein: 3, carbs: 1.8, fats: 13.8 },
  "Gooseberry (Amla)": { cal: 24, protein: 0.34, carbs: 4.4, fats: 0.16 },
  "Strawberry": { cal: 32, protein: 0.67, carbs: 7.7, fats: 0.3 },
  "Blueberry": { cal: 57, protein: 0.74, carbs: 14.5, fats: 0.33 },
  "Raspberry": { cal: 52, protein: 1.2, carbs: 11.9, fats: 0.65 },
  "Kiwi": { cal: 61, protein: 1.14, carbs: 14.7, fats: 0.5 },
  "Cherry": { cal: 50, protein: 1, carbs: 12, fats: 0.3 },

  "Hot tea (Garam Chai)": { cal: 16.1, protein: 0.4, carbs: 2.6, fats: 0.5 },
  "Instant coffee": { cal: 23.2, protein: 0.6, carbs: 3.7, fats: 0.7 },
  "Espreso coffee": { cal: 51.5, protein: 1.7, carbs: 6.6, fats: 2.1 },
  "Iced tea": { cal: 10.3, protein: 0.0, carbs: 2.7, fats: 0.0 },
  "Raw mango drink (Aam panna)": { cal: 35.9, protein: 0.2, carbs: 9.0, fats: 0.0 },
  "Fruit Punch (with fresh juices)": { cal: 36.1, protein: 0.1, carbs: 9.4, fats: 0.0 },
  "Fruit Punch (with squashes)": { cal: 23.1, protein: 0.1, carbs: 6.0, fats: 0.0 },
  "Lemonade": { cal: 20.8, protein: 0.0, carbs: 5.5, fats: 0.0 },
  "Lem-o-gin": { cal: 21.5, protein: 0.1, carbs: 5.6, fats: 0.0 },
  "Cumin infused water (Jeere/Zeere ka pani)": { cal: 9.1, protein: 0.2, carbs: 1.9, fats: 0.1 },
  "Coco pine cooler": { cal: 32.7, protein: 0.6, carbs: 5.7, fats: 1.0 },
  "Summer cooler": { cal: 22.4, protein: 0.4, carbs: 5.4, fats: 0.0 },
  "Hot cocoa": { cal: 90.1, protein: 3.4, carbs: 9.2, fats: 4.6 },
  "Cold coffee with ice cream": { cal: 67.8, protein: 1.6, carbs: 11.2, fats: 2.1 },
  "Banana milkshake (Kele milkshake)": { cal: 65.3, protein: 1.8, carbs: 9.1, fats: 2.4 },
  "Mango milkshake (Aam milkshake)": { cal: 56.9, protein: 1.7, carbs: 7.2, fats: 2.3 },
  "Pineapple milkshake (Ananas milkshake)": { cal: 55.7, protein: 1.7, carbs: 7.6, fats: 2.2 },
  "Orange milkshake (Narangi milkshake)": { cal: 57.4, protein: 1.9, carbs: 7.1, fats: 2.5 },
  "Egg nog": { cal: 97.1, protein: 4.8, carbs: 8.1, fats: 5.1 },
  "Sweet Lassi (Meethi lassi)": { cal: 35.7, protein: 1.3, carbs: 6.5, fats: 0.7 },
  "Lassi (salted)": { cal: 18.8, protein: 1.4, carbs: 1.9, fats: 0.7 },
  "Cheese and chilli sandwich": { cal: 218.1, protein: 6.8, carbs: 27.4, fats: 9.8 },
  "Egg sandwich (Ande ka sandwich)": { cal: 286.0, protein: 8.7, carbs: 29.2, fats: 15.8 },
  "Cucumber sandwich (Kheere ka sandwich)": { cal: 188.6, protein: 4.8, carbs: 25.8, fats: 8.0 },
  "Cheese and pineapple sandwich (Cheese aur ananas ka sandwich)": { cal: 257.7, protein: 8.2, carbs: 29.1, fats: 12.8 },
  "Cheese and tomato sandwich (Cheese aur tamatar ke sandwich)": { cal: 243.3, protein: 7.9, carbs: 26.9, fats: 12.3 },
  "Chicken sandwich": { cal: 253.3, protein: 13.1, carbs: 25.4, fats: 11.7 },
  "Peanut and tomato sandwich (Moongfali aur tamatar ka sandwich)": { cal: 291.4, protein: 9.5, carbs: 28.5, fats: 16.1 },
  "Rainbow sandwich": { cal: 272.8, protein: 7.7, carbs: 34.3, fats: 12.5 },
  "Club sandwich": { cal: 235.3, protein: 7.3, carbs: 18.5, fats: 15.1 },
  "Vegetarian club sandwich": { cal: 198.3, protein: 5.5, carbs: 19.7, fats: 11.3 },
  "Pin wheel sandwich": { cal: 311.5, protein: 8.8, carbs: 14.0, fats: 24.9 },
  "Carrot apple sandwich (Gajar aur seb ka sandwich)": { cal: 214.1, protein: 5.3, carbs: 29.0, fats: 9.1 },
  "Salami sandwich": { cal: 255.6, protein: 8.7, carbs: 21.5, fats: 15.5 },
  "Vegetable and mayonnaise sandwich": { cal: 244.3, protein: 4.5, carbs: 23.2, fats: 15.4 },
  "Egg and tomato sandwich (Ande aur tamatar ka sandwich)": { cal: 222.1, protein: 7.7, carbs: 25.9, fats: 10.5 },
  "Sweet open sandwich": { cal: 244.2, protein: 5.0, carbs: 39.2, fats: 8.2 },
  "Mushroom and cheese sandwich (toasted)": { cal: 227.4, protein: 7.8, carbs: 21.0, fats: 13.0 },
  "Cheese and tomato sandwich (toasted) (Cheese aur tamatar ke sandwich (toasted))": { cal: 224.6, protein: 6.8, carbs: 21.4, fats: 13.0 },
  "Pea potato sandwich (toasted) (Matar aloo ka sandwich)": { cal: 164.9, protein: 4.6, carbs: 25.2, fats: 5.4 },
  "Paneer pea sandwich (toasted) (Paneer matar ka sandwich)": { cal: 249.6, protein: 12.4, carbs: 24.1, fats: 12.0 },
  "Chicken sandwich (toasted)": { cal: 167.4, protein: 12.1, carbs: 18.8, fats: 5.3 },
  "Pea keema sandwich (toasted) (Matar aur keema ka sandwich)": { cal: 171.8, protein: 11.1, carbs: 20.3, fats: 5.6 },
  "Classic club sandwich": { cal: 200.8, protein: 6.7, carbs: 18.5, fats: 11.6 },
  "Sesame toast": { cal: 495.2, protein: 1.9, carbs: 11.1, fats: 49.4 },
  "Cracked wheat porridge (Meetha daliya)": { cal: 81.6, protein: 2.6, carbs: 8.9, fats: 4.1 },
  "Semolina porridge (Suji/Rava daliya)": { cal: 100.9, protein: 3.8, carbs: 12.4, fats: 4.1 },
  "Oatmeal Porridge": { cal: 72.9, protein: 2.6, carbs: 8.8, fats: 3.2 },
  "Cornflakes with milk": { cal: 117.3, protein: 3.6, carbs: 14.9, fats: 5.1 },
  "Rice flakes (Chiwda/Aval)": { cal: 112.4, protein: 3.6, carbs: 15.6, fats: 4.0 },
  "Wheat flakes": { cal: 112.4, protein: 3.6, carbs: 15.6, fats: 4.0 },
  "Murmura (Puffed rice)": { cal: 113.3, protein: 3.6, carbs: 15.7, fats: 4.0 },
  "Puffed wheat (Murmure/Moori)": { cal: 113.3, protein: 3.6, carbs: 15.7, fats: 4.0 },
  "Boiled egg (Ubla anda)": { cal: 45.4, protein: 4.4, carbs: 0.1, fats: 3.0 },
  "Fried Egg": { cal: 223.7, protein: 11.6, carbs: 0.3, fats: 19.6 },
  "Poached egg": { cal: 123.9, protein: 12.0, carbs: 0.4, fats: 8.2 },
  "Scrambled egg (Ande ki bhurji)": { cal: 156.0, protein: 10.3, carbs: 1.4, fats: 12.2 },
  "Baked egg": { cal: 218.8, protein: 11.9, carbs: 15.4, fats: 12.7 },
  "Plain omelette/omlet": { cal: 272.4, protein: 9.7, carbs: 0.6, fats: 25.7 },
  "Stuffed egg omelette/omlet": { cal: 203.5, protein: 8.6, carbs: 2.3, fats: 17.8 },
  "Pancake": { cal: 203.4, protein: 5.7, carbs: 20.5, fats: 10.8 },
  "Keema pancake": { cal: 176.3, protein: 9.0, carbs: 9.6, fats: 11.2 },
  "Vegetable pancake": { cal: 125.2, protein: 3.9, carbs: 12.2, fats: 6.6 },
  "Jam and fruit pancake": { cal: 162.0, protein: 3.8, carbs: 20.7, fats: 7.0 },
  "Khoa and coconut pancake": { cal: 272.0, protein: 7.0, carbs: 27.3, fats: 15.3 },
  "Brown stock": { cal: 21.3, protein: 1.9, carbs: 0.3, fats: 1.4 },
  "Vegetable stock": { cal: 17.6, protein: 0.3, carbs: 1.0, fats: 1.4 },
  "Chicken stock": { cal: 29.9, protein: 3.7, carbs: 0.4, fats: 1.5 },
  "Clear tomato soup (Tamatar ka soup)": { cal: 80.1, protein: 4.8, carbs: 3.5, fats: 12.2 },
  "Lentil soup": { cal: 31.2, protein: 9.7, carbs: 3.9, fats: 11.7 },
  "Chicken consomme (Clear chicken soup)": { cal: 47.9, protein: 11.5, carbs: 1.2, fats: 12.0 },
  "Cream of tomato soup": { cal: 97.8, protein: 4.6, carbs: 3.9, fats: 13.1 },
  "Cream of green peas soup": { cal: 127.8, protein: 7.1, carbs: 6.8, fats: 14.8 },
  "Cream of spinach soup": { cal: 100.5, protein: 5.2, carbs: 3.4, fats: 13.3 },
  "Cream of mixed vegetable soup": { cal: 59.6, protein: 6.8, carbs: 4.9, fats: 9.0 },
  "Cream of mushroom soup": { cal: 117.3, protein: 6.6, carbs: 3.7, fats: 15.5 },
  "Chicken sweet corn soup": { cal: 28.3, protein: 14.5, carbs: 1.6, fats: 12.6 },
  "Minestrone soup": { cal: 42.7, protein: 9.3, carbs: 3.7, fats: 11.1 },
  "Egg drop soup": { cal: 26.6, protein: 12.9, carbs: 1.1, fats: 13.5 },
  "Chinese cabbage and meat ball soup": { cal: 484.3, protein: 5.2, carbs: 1.4, fats: 56.6 },
  "French onion soup": { cal: 55.6, protein: 11.4, carbs: 4.3, fats: 14.4 },
  "Hot and sour soup": { cal: 31.5, protein: 3.1, carbs: 1.8, fats: 1.3 },
  "Talaumein soup": { cal: 35.6, protein: 10.1, carbs: 4.2, fats: 12.8 },
  "Cold cucumber soup (Thanda kheere ka soup)": { cal: 48.0, protein: 3.0, carbs: 4.6, fats: 2.0 },
  "Cold summer garden soup": { cal: 49.2, protein: 8.6, carbs: 2.6, fats: 14.1 },
  "Chapati/Roti": { cal: 202.3, protein: 5.9, carbs: 35.6, fats: 3.6 },
  "Plain parantha/paratha": { cal: 298.3, protein: 5.1, carbs: 30.7, fats: 16.9 },
  "Potato parantha/paratha (Aloo ka parantha/paratha)": { cal: 205.0, protein: 3.7, carbs: 23.9, fats: 10.2 },
  "Radish parantha/paratha (Mooli ka parantha/paratha)": { cal: 183.5, protein: 3.3, carbs: 20.5, fats: 9.5 },
  "Cauliflower parantha/paratha (Phoolgobhi ka parantha/paratha)": { cal: 178.1, protein: 3.7, carbs: 18.8, fats: 9.5 },
  "Dal parantha/paratha": { cal: 268.2, protein: 6.8, carbs: 30.0, fats: 13.1 },
  "Sprouted moong parantha/paratha": { cal: 228.6, protein: 4.3, carbs: 24.3, fats: 12.4 },
  "Pea parantha/paratha (Matar ka parantha/paratha)": { cal: 190.7, protein: 5.6, carbs: 21.5, fats: 8.8 },
  "Keema parantha/paratha": { cal: 238.1, protein: 9.4, carbs: 18.4, fats: 13.9 },
  "Paneer parantha/paratha": { cal: 263.0, protein: 8.0, carbs: 24.3, fats: 14.6 },
  "Besan and spinach parantha/paratha (Besan aur palak ka parantha/paratha)": { cal: 216.5, protein: 5.5, carbs: 21.4, fats: 12.1 },
  "Poori": { cal: 737.6, protein: 1.4, carbs: 8.2, fats: 77.6 },
  "Spinach poori (Palak poori)": { cal: 684.3, protein: 1.4, carbs: 7.8, fats: 71.9 },
  "Methi poori": { cal: 710.0, protein: 1.5, carbs: 8.0, fats: 74.6 },
  "Dal stuffed poori": { cal: 785.2, protein: 2.1, carbs: 10.1, fats: 81.7 },
  "Potato stuffed poori (Aloo ki poori)": { cal: 776.7, protein: 1.5, carbs: 9.4, fats: 81.4 },
  "Tandoori parantha/paratha": { cal: 295.4, protein: 5.1, carbs: 30.7, fats: 16.5 },
  "Boiled rice (Uble chawal)": { cal: 117.2, protein: 2.6, carbs: 25.7, fats: 0.2 },
  "Plain pulao": { cal: 140.2, protein: 2.3, carbs: 21.8, fats: 4.6 },
  "Mixed vegetable pulao": { cal: 113.0, protein: 2.7, carbs: 17.5, fats: 3.3 },
  "Mushroom pulao": { cal: 124.3, protein: 2.5, carbs: 19.0, fats: 4.0 },
  "Sprouted moong pulao": { cal: 113.0, protein: 2.2, carbs: 17.5, fats: 3.6 },
  "Paneer pulao": { cal: 581.9, protein: 2.0, carbs: 8.8, fats: 59.8 },
  "Peanut pulao": { cal: 193.3, protein: 5.3, carbs: 21.2, fats: 9.5 },
  "Navratan pulao": { cal: 261.7, protein: 6.2, carbs: 37.0, fats: 9.5 },
  "Green chickpeas pulao (Choliya pulao/Hare chane ka pulao)": { cal: 173.4, protein: 4.9, carbs: 27.6, fats: 4.8 },
  "Mutton biryani/biriyani": { cal: 190.8, protein: 7.4, carbs: 22.5, fats: 7.7 },
  "Vegetable biryani/biriyani": { cal: 174.6, protein: 3.2, carbs: 18.6, fats: 9.5 },
  "Lemon rice (Pulihora, Elumichai sadam, Chitranna)": { cal: 176.3, protein: 4.3, carbs: 21.6, fats: 7.9 },
  "Sweet rice (Meethe chawal)": { cal: 215.4, protein: 2.1, carbs: 42.6, fats: 4.6 },
  "Curd rice (Dahi bhaat/Dahi chawal/ Perugu annam/Daddojanam/Thayir saadam)": { cal: 195.7, protein: 5.8, carbs: 32.9, fats: 4.3 },
  "Tamarind rice (Chintapandu pulihora/Puliyodharai/Puli sadam/Huli anna)": { cal: 373.0, protein: 7.5, carbs: 65.1, fats: 8.5 },
  "Spanish rice": { cal: 164.2, protein: 4.2, carbs: 31.1, fats: 2.2 },
  "Chinese fried rice": { cal: 120.6, protein: 4.1, carbs: 13.4, fats: 5.4 },
  "Macroni cheese pie": { cal: 170.6, protein: 5.9, carbs: 21.1, fats: 7.5 },
  "Vegetable chowmein": { cal: 129.7, protein: 3.1, carbs: 15.4, fats: 6.4 },
  "Chicken chowmein": { cal: 151.3, protein: 6.3, carbs: 13.3, fats: 8.2 },
  "Cheese noodle ring": { cal: 133.7, protein: 6.2, carbs: 14.0, fats: 6.1 },
  "Spaghetti and cheese balls in tomato sauce": { cal: 508.3, protein: 2.4, carbs: 7.8, fats: 52.1 },
  "Penne platter": { cal: 177.4, protein: 5.0, carbs: 20.9, fats: 8.7 },
  "Pasta hot pot": { cal: 125.2, protein: 5.8, carbs: 11.6, fats: 6.5 },
  "Chicken lasagne": { cal: 187.5, protein: 10.5, carbs: 13.9, fats: 10.4 },
  "Fettuccine with spinach sauce": { cal: 129.2, protein: 3.1, carbs: 12.2, fats: 7.8 },
  "Naan": { cal: 286.4, protein: 8.1, carbs: 51.8, fats: 5.0 },
  "Bhatura": { cal: 793.2, protein: 1.6, carbs: 10.7, fats: 82.6 },
  "Idli": { cal: 137.5, protein: 4.6, carbs: 28.2, fats: 0.3 },
  "Masala dosa": { cal: 164.6, protein: 3.3, carbs: 19.6, fats: 7.8 },
  "Semolina dosa (Suji/Rava dosa)": { cal: 227.1, protein: 7.3, carbs: 32.8, fats: 7.1 },
  "Onion tomato uttapam": { cal: 462.0, protein: 1.9, carbs: 11.3, fats: 45.3 },
  "Paneer kaathi roll": { cal: 285.9, protein: 6.9, carbs: 20.1, fats: 19.6 },
  "Makki ki roti": { cal: 264.0, protein: 3.5, carbs: 24.2, fats: 16.8 },
  "Washed moong dal (Dhuli moong ki dal)": { cal: 50.0, protein: 2.7, carbs: 5.9, fats: 1.7 },
  "Washed urad dal (Dhuli urad ki dal)": { cal: 61.3, protein: 2.5, carbs: 5.8, fats: 3.0 },
  "Split bengal gram with bottle gourd (Channa dal with ghiya/lauki)": { cal: 73.3, protein: 2.8, carbs: 7.1, fats: 3.6 },
  "Dry washed urad": { cal: 124.7, protein: 6.8, carbs: 15.7, fats: 3.5 },
  "Mixed dal": { cal: 61.9, protein: 2.5, carbs: 5.8, fats: 3.1 },
  "Whole moong (Moong ki dal)": { cal: 53.7, protein: 2.2, carbs: 5.2, fats: 2.6 },
  "Whole masoor (Masoor ki dal)": { cal: 54.1, protein: 2.3, carbs: 5.4, fats: 2.5 },
  "Whole moth (Moth ki dal)": { cal: 55.0, protein: 2.0, carbs: 5.7, fats: 2.6 },
  "Whole urad (Urad ki dal)": { cal: 53.8, protein: 2.2, carbs: 5.0, fats: 2.6 },
  "Moti mahal dal (Urad rajmah mix dal)": { cal: 103.1, protein: 3.9, carbs: 8.7, fats: 5.7 },
  "Black channa curry/Bengal gram curry (Kale chane ki curry)": { cal: 140.7, protein: 5.7, carbs: 14.1, fats: 6.6 },
  "Chickpeas curry (Safed channa curry)": { cal: 163.4, protein: 6.1, carbs: 20.0, fats: 6.8 },
  "Lobia curry": { cal: 149.0, protein: 6.1, carbs: 17.9, fats: 5.6 },
  "Soyabean curry": { cal: 163.3, protein: 10.4, carbs: 6.8, fats: 10.2 },
  "Kidney bean curry (Rajmah curry)": { cal: 143.7, protein: 6.0, carbs: 16.4, fats: 5.8 },
  "Sambar": { cal: 96.9, protein: 3.4, carbs: 10.6, fats: 4.4 },
  "Besan kadhi with pakodies": { cal: 403.3, protein: 1.6, carbs: 3.6, fats: 42.6 },
  "Khatta channa": { cal: 202.6, protein: 6.3, carbs: 21.1, fats: 10.6 },
  "Sprouted moong dal chat": { cal: 32.5, protein: 1.3, carbs: 6.0, fats: 0.3 },
  "Potato cauliflower (Aloo gobhi)": { cal: 106.2, protein: 1.9, carbs: 6.0, fats: 8.1 },
  "Potato capsicum (Shimla mirch aloo)": { cal: 125.5, protein: 1.4, carbs: 8.7, fats: 9.3 },
  "Cabbage and peas (Pattagobhi aur matar)": { cal: 63.9, protein: 3.2, carbs: 6.2, fats: 2.6 },
  "Carrot and fenugreek leaves (Gajar methi)": { cal: 61.9, protein: 2.1, carbs: 4.2, fats: 3.8 },
  "Potato fenugreek (Aloo methi)": { cal: 135.1, protein: 2.2, carbs: 8.5, fats: 10.0 },
  "Brinjal bhartha (Baingan ka bhartha)": { cal: 65.1, protein: 1.4, carbs: 4.4, fats: 4.5 },
  "Dry potato (Sookhe aloo)": { cal: 103.1, protein: 1.6, carbs: 14.4, fats: 4.2 },
  "Beans with coconut (Nariyal aur sem/phali; Beans thoran)": { cal: 131.6, protein: 2.6, carbs: 4.4, fats: 11.4 },
  "Cauliflower with coconut (Nariyal ke saath phoolgobhi)": { cal: 132.1, protein: 2.6, carbs: 4.0, fats: 11.6 },
  "Carrot and cabbage with coconut (Nariyal ke saath pattagobhi aur gajar)": { cal: 106.6, protein: 1.8, carbs: 5.0, fats: 8.6 },
  "Raw turnip with coconut": { cal: 132.1, protein: 1.8, carbs: 5.8, fats: 11.5 },
  "Raw papaya with coconut (Papaya thoran)": { cal: 132.8, protein: 1.5, carbs: 5.6, fats: 11.4 },
  "Stuffed okra (Bharwa bhindi)": { cal: 94.3, protein: 2.1, carbs: 3.9, fats: 7.7 },
  "Stuffed round gourd (Bharwa tinde)": { cal: 72.8, protein: 1.1, carbs: 4.0, fats: 5.7 },
  "Stuffed capsicum (Bharwa shimla mirch)": { cal: 90.9, protein: 1.3, carbs: 8.3, fats: 5.7 },
  "Stuffed brinjal (Bharwa baingan)": { cal: 93.0, protein: 1.5, carbs: 4.0, fats: 7.7 },
  "Stuffed tomatoes (Bharwa tamatar)": { cal: 93.3, protein: 3.3, carbs: 6.2, fats: 6.1 },
  "Pea potato curry (Aloo matar)": { cal: 100.9, protein: 3.5, carbs: 9.7, fats: 5.1 },
  "Pea paneer curry (Matar paneer)": { cal: 134.8, protein: 6.6, carbs: 9.3, fats: 7.8 },
  "Pea mushroom curry (Matar mushroom)": { cal: 93.3, protein: 3.9, carbs: 7.4, fats: 5.2 },
  "Pea curry (Matar ki sabzi)": { cal: 103.0, protein: 4.5, carbs: 9.2, fats: 5.1 },
  "Pea vadi curry": { cal: 101.9, protein: 4.6, carbs: 8.9, fats: 5.1 },
  "Paneer curry": { cal: 176.5, protein: 7.8, carbs: 8.4, fats: 12.4 },
  "Lotus stem curry (Kamal kakdi curry)": { cal: 110.3, protein: 1.5, carbs: 9.2, fats: 7.3 },
  "Gravy for kofta": { cal: 125.6, protein: 1.7, carbs: 6.3, fats: 10.3 },
  "Pea kofta curry (Matar kofta curry)": { cal: 595.7, protein: 2.0, carbs: 4.2, fats: 63.4 },
  "Spinach kofta curry (Palak kofta curry)": { cal: 571.8, protein: 1.1, carbs: 3.6, fats: 61.5 },
  "Paneer kofta curry": { cal: 670.9, protein: 2.4, carbs: 3.3, fats: 72.1 },
  "Lotus stem kofta curry (Kamal kakdi kofta curry)": { cal: 633.6, protein: 1.0, carbs: 5.0, fats: 67.8 },
  "Raw banana kofta curry (Kela kofta curry)": { cal: 627.3, protein: 0.6, carbs: 3.4, fats: 68.0 },
  "Cauliflower kofta curry (Phoolgobhi kofta curry)": { cal: 641.1, protein: 1.0, carbs: 2.6, fats: 69.6 },
  "Cabbage kofta curry (Pattagobhi kofta curry)": { cal: 639.8, protein: 1.0, carbs: 2.9, fats: 69.4 },
  "Ghiya/Lauki Kofta Curry": { cal: 638.7, protein: 0.9, carbs: 2.7, fats: 69.4 },
  "Spinach paneer kofta curry (Palak paneer kofta curry)": { cal: 606.0, protein: 1.4, carbs: 2.9, fats: 65.4 },
  "Vegetarian egg kofta curry": { cal: 627.4, protein: 1.3, carbs: 4.3, fats: 67.2 },
  "Baked vegetables": { cal: 89.0, protein: 3.7, carbs: 8.4, fats: 4.4 },
  "Cauliflower musallam (Phoolgobhi musallam)": { cal: 58.8, protein: 1.9, carbs: 4.5, fats: 3.5 },
  "Baked vegetables with spinach": { cal: 77.8, protein: 3.2, carbs: 6.9, fats: 4.0 },
  "Baked potato with skin": { cal: 135.8, protein: 3.4, carbs: 11.1, fats: 8.5 },
  "Shepherd's pie (vegetarian)": { cal: 135.6, protein: 5.0, carbs: 12.0, fats: 7.3 },
  "Baked brinjal in tomato sauce": { cal: 38.6, protein: 1.6, carbs: 4.1, fats: 1.6 },
  "Dum aloo": { cal: 682.3, protein: 0.7, carbs: 3.3, fats: 74.0 },
  "Spinach paneer (Palak paneer)": { cal: 77.7, protein: 4.0, carbs: 4.4, fats: 4.8 },
  "Methi chaman": { cal: 475.6, protein: 1.5, carbs: 2.8, fats: 50.9 },
  "Sarson ka saag": { cal: 87.8, protein: 3.0, carbs: 5.3, fats: 5.9 },
  "Jackfruit sabzi (Kathal ki sabzi)": { cal: 625.4, protein: 0.7, carbs: 3.4, fats: 67.6 },
  "Avial": { cal: 124.6, protein: 2.5, carbs: 8.5, fats: 8.9 },
  "Al yakhani": { cal: 147.5, protein: 2.9, carbs: 4.6, fats: 13.1 },
  "Shahi paneer": { cal: 156.5, protein: 5.1, carbs: 6.6, fats: 12.3 },
  "Paneer in butter sauce": { cal: 145.6, protein: 7.0, carbs: 9.7, fats: 8.8 },
  "Methi malai paneer": { cal: 195.0, protein: 7.3, carbs: 8.2, fats: 14.8 },
  "Chilli paneer": { cal: 777.5, protein: 2.1, carbs: 3.3, fats: 84.0 },
  "Paneer makhana korma": { cal: 775.8, protein: 3.2, carbs: 4.6, fats: 82.8 },
  "Kadhai Paneer": { cal: 108.0, protein: 4.3, carbs: 7.3, fats: 6.8 },
  "Roghan josh": { cal: 139.6, protein: 9.6, carbs: 4.9, fats: 9.0 },
  "Spinach mutton (Palak mutton)": { cal: 80.3, protein: 5.7, carbs: 3.4, fats: 4.7 },
  "Pea keema curry (Matar keema ki sabzi)": { cal: 133.0, protein: 8.4, carbs: 6.2, fats: 8.1 },
  "Keema kofta curry": { cal: 154.5, protein: 9.8, carbs: 5.6, fats: 10.4 },
  "Kashmiri mutton koftas (Gushtaba)": { cal: 97.4, protein: 6.3, carbs: 3.0, fats: 6.8 },
  "Mutton yakhni": { cal: 104.1, protein: 8.3, carbs: 0.8, fats: 7.7 },
  "Chicken yakhni": { cal: 99.0, protein: 10.7, carbs: 0.8, fats: 6.1 },
  "Mutton do piaza": { cal: 183.3, protein: 9.4, carbs: 4.1, fats: 14.4 },
  "Mutton chops": { cal: 663.6, protein: 4.0, carbs: 1.5, fats: 71.3 },
  "Shammi kebab": { cal: 685.7, protein: 4.5, carbs: 3.5, fats: 72.6 },
  "Scotch egg": { cal: 676.9, protein: 4.1, carbs: 1.9, fats: 72.6 },
  "Shepherd's pie (with minced meat)": { cal: 142.8, protein: 7.4, carbs: 8.1, fats: 8.9 },
  "Chicken curry": { cal: 129.2, protein: 11.8, carbs: 3.4, fats: 7.6 },
  "Tandoori chicken": { cal: 145.2, protein: 16.3, carbs: 2.3, fats: 7.9 },
  "Butter chicken": { cal: 137.0, protein: 10.9, carbs: 3.7, fats: 8.7 },
  "Chicken kebab": { cal: 729.4, protein: 3.7, carbs: 1.1, fats: 78.9 },
  "Chilli chicken": { cal: 198.8, protein: 9.6, carbs: 2.9, fats: 16.6 },
  "Fried chicken with tomato sauce (Fried chicken tamatar ki chutney kay saath)": { cal: 125.0, protein: 11.5, carbs: 2.5, fats: 7.6 },
  "Fish curry (Machli curry)": { cal: 111.1, protein: 8.8, carbs: 3.8, fats: 6.7 },
  "Fried fish (Indian style) (Tali hui machli)": { cal: 658.5, protein: 4.3, carbs: 5.4, fats: 68.9 },
  "Fried fish and Chips (English Style) (Tali hui machli aur chips)": { cal: 651.7, protein: 3.4, carbs: 2.8, fats: 69.7 },
  "Tomato fish": { cal: 489.8, protein: 2.4, carbs: 3.2, fats: 51.9 },
  "Baked fish with cheese sauce": { cal: 114.0, protein: 8.6, carbs: 4.1, fats: 7.0 },
  "Fish tikka": { cal: 117.3, protein: 16.0, carbs: 3.9, fats: 4.1 },
  "Tandoori fish": { cal: 96.0, protein: 11.2, carbs: 2.4, fats: 4.6 },
  "Paneer, apple and pineapple salad": { cal: 95.1, protein: 3.9, carbs: 8.3, fats: 5.1 },
  "Russian salad": { cal: 114.8, protein: 4.3, carbs: 6.5, fats: 7.8 },
  "Pasta salad": { cal: 190.4, protein: 4.2, carbs: 12.7, fats: 13.9 },
  "Deviled egg": { cal: 98.6, protein: 5.0, carbs: 2.2, fats: 7.7 },
  "Hawain salad": { cal: 175.2, protein: 4.3, carbs: 14.4, fats: 11.4 },
  "Mixed pulse and vegetable salad": { cal: 83.1, protein: 4.7, carbs: 14.0, fats: 0.8 },
  "Sprouted moong salad": { cal: 37.8, protein: 2.3, carbs: 5.5, fats: 0.7 },
  "Tossed salad": { cal: 63.0, protein: 1.0, carbs: 5.0, fats: 4.2 },
  "Mixed vegetable salad with curd sauce": { cal: 60.3, protein: 4.2, carbs: 7.0, fats: 1.5 },
  "Potato salad (Aloo ka salaad)": { cal: 89.9, protein: 1.4, carbs: 11.2, fats: 4.4 },
  "Waldroff salad": { cal: 141.8, protein: 1.5, carbs: 11.0, fats: 10.1 },
  "Coleslaw": { cal: 76.7, protein: 1.2, carbs: 5.6, fats: 5.3 },
  "Fruit salad (Phalon ka salaad)": { cal: 78.1, protein: 0.9, carbs: 16.0, fats: 1.2 },
  "Tomato onion raita (Tamatar aur pyaaz ka raita)": { cal: 59.0, protein: 3.7, carbs: 7.1, fats: 1.8 },
  "Peanut raita (Mungfali ka raita)": { cal: 150.4, protein: 8.6, carbs: 9.3, fats: 9.0 },
  "Sprouted moong raita": { cal: 60.9, protein: 4.6, carbs: 6.1, fats: 2.2 },
  "Bottle gourd raita (Ghiya/Lauki ka raita)": { cal: 56.3, protein: 4.0, carbs: 5.8, fats: 2.1 },
  "Cucumber raita (Kheere ka raita)": { cal: 59.1, protein: 4.0, carbs: 6.3, fats: 2.1 },
  "Carrot and spinach raita (Gajar aur palak ka raita)": { cal: 56.8, protein: 4.0, carbs: 5.8, fats: 2.0 },
  "Mint raita (Pudinay ka raita)": { cal: 77.6, protein: 5.6, carbs: 7.6, fats: 3.0 },
  "Potato raita (Aloo ka raita)": { cal: 75.4, protein: 4.2, carbs: 10.2, fats: 2.0 },
  "Boondi raita": { cal: 687.7, protein: 2.2, carbs: 4.0, fats: 73.8 },
  "Sweet raita (Meetha raita)": { cal: 99.2, protein: 3.2, carbs: 17.9, fats: 1.8 },
  "Dahi vadas/Dahi bhalla": { cal: 667.7, protein: 3.0, carbs: 5.5, fats: 70.4 },
  "Gunjia": { cal: 667.3, protein: 3.0, carbs: 5.7, fats: 70.3 },
  "Saunth/Sonth chutney with tamarind/imli": { cal: 141.5, protein: 1.0, carbs: 33.6, fats: 0.2 },
  "Rice kheer (Chawal ki kheer)": { cal: 75.0, protein: 2.3, carbs: 10.0, fats: 3.0 },
  "Makhana kheer": { cal: 107.8, protein: 3.3, carbs: 12.9, fats: 5.0 },
  "Vermicelli kheer (Semiya/Seviyan ki kheer)": { cal: 120.1, protein: 3.4, carbs: 15.9, fats: 5.0 },
  "Semolina kheer (Suji/Rava kheer)": { cal: 113.2, protein: 3.4, carbs: 15.9, fats: 4.2 },
  "Paneer kheer": { cal: 105.3, protein: 4.5, carbs: 10.0, fats: 5.4 },
  "Cabbage kheer (Pattagobhi ki kheer)": { cal: 83.5, protein: 2.9, carbs: 9.7, fats: 3.8 },
  "Carrot kheer (Gajar ki kheer)": { cal: 85.3, protein: 2.8, carbs: 10.1, fats: 3.9 },
  "Cauliflower kheer (Phoolgobhi ki kheer)": { cal: 82.0, protein: 3.0, carbs: 8.8, fats: 4.0 },
  "Moong dal kheer": { cal: 77.2, protein: 3.0, carbs: 9.9, fats: 3.0 },
  "Phirni": { cal: 116.1, protein: 3.5, carbs: 16.1, fats: 4.3 },
  "Semolina halwa (Suji ka halwa)": { cal: 225.6, protein: 2.2, carbs: 24.7, fats: 13.4 },
  "Shahi suji halwa": { cal: 382.3, protein: 3.5, carbs: 44.4, fats: 21.7 },
  "Carrot halwa (Gajar ka halwa)": { cal: 172.6, protein: 3.1, carbs: 18.5, fats: 9.7 },
  "Egg halwa (Ande ka halwa)": { cal: 299.7, protein: 7.9, carbs: 39.6, fats: 13.4 },
  "Potato halwa (Aloo ka halwa)": { cal: 151.7, protein: 1.5, carbs: 29.2, fats: 3.5 },
  "Pumpkin halwa (Kaddu ka halwa)": { cal: 190.3, protein: 1.3, carbs: 27.6, fats: 8.8 },
  "Moong dal halwa": { cal: 349.8, protein: 8.4, carbs: 40.2, fats: 17.7 },
  "Caramel custard (steamed)": { cal: 121.6, protein: 5.0, carbs: 15.0, fats: 4.9 },
  "Baked custard": { cal: 106.5, protein: 5.4, carbs: 9.5, fats: 5.3 },
  "Soft Custard (stirred)": { cal: 109.2, protein: 5.0, carbs: 11.2, fats: 5.1 },
  "Chocolate ice cream": { cal: 177.7, protein: 4.5, carbs: 15.4, fats: 11.2 },
  "Mango ice cream": { cal: 125.7, protein: 3.4, carbs: 11.1, fats: 7.6 },
  "Fruit Ice cream (Phalon ka Ice cream)": { cal: 171.5, protein: 4.4, carbs: 16.1, fats: 10.4 },
  "Caramel ice cream": { cal: 173.5, protein: 4.3, carbs: 14.8, fats: 11.2 },
  "Lemon souffle": { cal: 168.5, protein: 6.9, carbs: 13.4, fats: 10.0 },
  "Orange souffle": { cal: 168.3, protein: 6.8, carbs: 14.2, fats: 9.7 },
  "Vanilla souffle": { cal: 187.9, protein: 7.7, carbs: 14.8, fats: 11.2 },
  "Chocolate souffle": { cal: 189.3, protein: 7.9, carbs: 14.7, fats: 11.4 },
  "Pineapple souffle": { cal: 196.1, protein: 8.1, carbs: 15.5, fats: 11.7 },
  "Apple mousse": { cal: 106.9, protein: 4.2, carbs: 12.8, fats: 4.3 },
  "Rich chocolate mousse": { cal: 188.3, protein: 8.0, carbs: 10.8, fats: 12.2 },
  "Mango mousse": { cal: 125.0, protein: 3.2, carbs: 9.1, fats: 8.5 },
  "Orange and pineapple cream": { cal: 101.2, protein: 1.4, carbs: 12.0, fats: 5.4 },
  "Charlotte rousse": { cal: 188.3, protein: 4.0, carbs: 34.1, fats: 4.8 },
  "Triffle pudding": { cal: 117.0, protein: 2.9, carbs: 18.2, fats: 3.9 },
  "Snow flakes pudding": { cal: 95.2, protein: 4.7, carbs: 8.1, fats: 5.0 },
  "Kulfi": { cal: 98.4, protein: 3.2, carbs: 11.3, fats: 4.7 },
  "Steamed orange pudding": { cal: 278.0, protein: 2.3, carbs: 41.5, fats: 12.0 },
  "Meringue and rice pudding": { cal: 112.9, protein: 4.8, carbs: 14.6, fats: 4.1 },
  "Cheese pudding": { cal: 285.0, protein: 11.3, carbs: 19.3, fats: 18.4 },
  "Chocolate pudding": { cal: 212.0, protein: 3.5, carbs: 29.6, fats: 9.5 },
  "Bread and butter pudding": { cal: 167.9, protein: 5.6, carbs: 19.6, fats: 7.9 },
  "Queen of pudding": { cal: 132.9, protein: 5.5, carbs: 16.3, fats: 5.4 },
  "Pineapple upside down pudding": { cal: 257.7, protein: 3.1, carbs: 35.7, fats: 11.9 },
  "Date and nut pie": { cal: 322.4, protein: 3.9, carbs: 46.9, fats: 13.3 },
  "Stewed apple with custard": { cal: 92.9, protein: 1.3, carbs: 18.4, fats: 1.8 },
  "Apple snowballs": { cal: 101.5, protein: 0.9, carbs: 24.6, fats: 0.3 },
  "Hot orange souffle": { cal: 180.0, protein: 6.9, carbs: 18.8, fats: 8.9 },
  "Hot chocolate souffle": { cal: 226.1, protein: 6.7, carbs: 26.2, fats: 11.1 },
  "Hot vanilla souffle": { cal: 192.9, protein: 6.9, carbs: 21.8, fats: 9.1 },
  "Plain burfi (Burfi)": { cal: 408.3, protein: 9.8, carbs: 30.9, fats: 28.0 },
  "Coconut burfi (Nariyal ki burfi)": { cal: 467.6, protein: 8.8, carbs: 32.2, fats: 34.6 },
  "Bottle gourd burfi (Ghiya/Lauki burfi)": { cal: 276.0, protein: 5.9, carbs: 24.5, fats: 17.7 },
  "Chocolate burfi": { cal: 339.3, protein: 13.0, carbs: 33.2, fats: 17.9 },
  "Cashewnut burfi (Kaju burfi/Kaju katli)": { cal: 421.7, protein: 5.5, carbs: 37.9, fats: 28.5 },
  "Gram flour burfi (Besan burfi)": { cal: 421.8, protein: 11.2, carbs: 46.6, fats: 22.4 },
  "Semolina ladoo with khoya (Suji/Rava aur khoye ke ladoo )": { cal: 428.7, protein: 6.7, carbs: 52.9, fats: 21.9 },
  "Semolina ladoo with coconut (Suji/Rava aur nariyal ke ladoo )": { cal: 464.4, protein: 5.7, carbs: 50.9, fats: 27.0 },
  "Gram flour ladoo (Besan ladoo)": { cal: 476.9, protein: 8.9, carbs: 62.6, fats: 22.8 },
  "Sesame ladoo (Til ke ladoo)": { cal: 397.0, protein: 10.7, carbs: 43.5, fats: 19.6 },
  "Chenna murki": { cal: 252.7, protein: 10.5, carbs: 36.0, fats: 8.2 },
  "Milk cake": { cal: 127.4, protein: 3.0, carbs: 9.1, fats: 8.9 },
  "Ghujia/Lavang latika": { cal: 769.0, protein: 1.9, carbs: 13.0, fats: 78.9 },
  "Gulab Jamun with khoya": { cal: 586.1, protein: 2.0, carbs: 26.1, fats: 53.2 },
  "Mal pua": { cal: 566.7, protein: 1.7, carbs: 17.6, fats: 54.6 },
  "Shahi tukre": { cal: 189.8, protein: 2.8, carbs: 41.5, fats: 2.5 },
  "Potato pakora/pakoda (Aloo pakoda)": { cal: 677.2, protein: 1.9, carbs: 6.0, fats: 71.8 },
  "Onion pakora/pakoda (Pyaaz ke pakode)": { cal: 674.6, protein: 1.9, carbs: 5.4, fats: 71.8 },
  "Cauliflower pakora/pakoda (Phoolgobhi ke pakode)": { cal: 671.6, protein: 2.0, carbs: 4.5, fats: 71.9 },
  "Mixed vegetable pakora/pakoda": { cal: 673.8, protein: 1.9, carbs: 5.1, fats: 71.9 },
  "Spinach pakora/pakoda (Palak pakoda)": { cal: 712.6, protein: 2.0, carbs: 4.7, fats: 76.4 },
  "Methi pakora/pakoda (Methi ke pakode)": { cal: 713.3, protein: 2.1, carbs: 4.7, fats: 76.4 },
  "Egg pakora/pakoda (Ande ke pakode)": { cal: 710.5, protein: 2.8, carbs: 4.5, fats: 75.9 },
  "Bread pakora/pakoda": { cal: 711.0, protein: 2.6, carbs: 8.9, fats: 74.2 },
  "Paneer pakora/pakoda": { cal: 718.1, protein: 3.3, carbs: 5.5, fats: 76.1 },
  "Potato bonda (Aloo bonda)": { cal: 632.8, protein: 1.1, carbs: 4.5, fats: 67.8 },
  "Potato samosa (Aloo ka samosa)": { cal: 577.4, protein: 1.7, carbs: 9.2, fats: 59.2 },
  "Minced meat samosa (Keema ka samosa)": { cal: 621.0, protein: 4.4, carbs: 6.1, fats: 64.3 },
  "Paneer and pea samosa (Paneer matar ka samosa)": { cal: 623.8, protein: 4.0, carbs: 8.5, fats: 63.6 },
  "Mathri": { cal: 805.1, protein: 1.7, carbs: 12.3, fats: 83.1 },
  "Khasta kachori": { cal: 712.7, protein: 2.5, carbs: 12.8, fats: 72.3 },
  "Vegetable cutlet": { cal: 665.5, protein: 1.2, carbs: 4.7, fats: 71.3 },
  "Flattened rice cutlet (Chirwa cutlet/Chivda cutlet/Poha cutlet)": { cal: 701.7, protein: 1.8, carbs: 7.4, fats: 73.9 },
  "Peanut cutlet (Mungfali ke cutlet)": { cal: 698.8, protein: 2.6, carbs: 5.7, fats: 74.0 },
  "Fish cutlet (Machli ka cutlet)": { cal: 654.6, protein: 2.8, carbs: 3.1, fats: 70.1 },
  "Paneer potato cutlet (Paneer aloo cutlet)": { cal: 672.9, protein: 2.5, carbs: 5.2, fats: 71.4 },
  "Spinach chickpeas cutlet (Palak channa dal cutlet)": { cal: 688.0, protein: 1.4, carbs: 4.9, fats: 73.6 },
  "Cheese toast": { cal: 785.4, protein: 2.0, carbs: 5.5, fats: 84.1 },
  "Vegetable burger": { cal: 519.9, protein: 3.3, carbs: 13.7, fats: 50.6 },
  "Cheese pizza": { cal: 249.5, protein: 5.8, carbs: 30.6, fats: 12.4 },
  "Vegetable seekh kebab": { cal: 690.7, protein: 1.6, carbs: 5.3, fats: 73.7 },
  "Masala vada": { cal: 826.0, protein: 1.7, carbs: 4.1, fats: 89.2 },
  "Peanut sago vada (Sabudana mungfali vada)": { cal: 749.9, protein: 1.0, carbs: 7.1, fats: 79.8 },
  "Vegeterian scotch egg": { cal: 681.7, protein: 2.2, carbs: 4.6, fats: 72.8 },
  "Paneer shaslik/tikka": { cal: 93.8, protein: 5.1, carbs: 8.0, fats: 4.5 },
  "Peanut brittle (Moongfali ki chikki)": { cal: 320.5, protein: 6.9, carbs: 47.5, fats: 11.1 },
  "Spring roll": { cal: 623.9, protein: 1.8, carbs: 8.6, fats: 64.6 },
  "Dry mango chutney (Sookhe aam ki chutney)": { cal: 298.1, protein: 2.4, carbs: 69.2, fats: 0.7 },
  "Peanut chutney (Mungfali ki chutney)": { cal: 258.4, protein: 11.8, carbs: 9.9, fats: 19.1 },
  "Coconut chutney (Nariyal ki chutney)": { cal: 265.9, protein: 3.6, carbs: 8.3, fats: 25.0 },
  "Mint and coriander chutney (Pudinay aur dhaniye ki chutney)": { cal: 102.6, protein: 2.8, carbs: 21.2, fats: 0.5 },
  "Custard tart": { cal: 225.6, protein: 3.7, carbs: 28.7, fats: 10.7 },
  "Lemon tart": { cal: 303.4, protein: 6.1, carbs: 30.7, fats: 17.4 },
  "Jam tart": { cal: 360.7, protein: 4.4, carbs: 46.2, fats: 17.4 },
  "Orange cream tart": { cal: 197.2, protein: 2.6, carbs: 27.4, fats: 8.7 },
  "Pineapple tart": { cal: 195.4, protein: 2.3, carbs: 28.6, fats: 8.2 },
  "Cheese and mushroom tart": { cal: 246.1, protein: 5.5, carbs: 21.4, fats: 15.3 },
  "Cottage cheese pie": { cal: 239.0, protein: 7.4, carbs: 20.7, fats: 13.8 },
  "Minced meat pie": { cal: 221.6, protein: 7.4, carbs: 18.1, fats: 13.0 },
  "Apple cinnamon pie": { cal: 258.7, protein: 3.4, carbs: 33.7, fats: 12.2 },
  "Lemon meringue pie": { cal: 224.4, protein: 3.9, carbs: 35.1, fats: 8.2 },
  "Chocolate meringue pie": { cal: 214.8, protein: 5.0, carbs: 28.8, fats: 9.2 },
  "Cream puffs": { cal: 221.3, protein: 4.7, carbs: 16.0, fats: 15.5 },
  "Chocolate eclairs": { cal: 239.4, protein: 4.2, carbs: 26.2, fats: 13.5 },
  "Cheese balls": { cal: 681.3, protein: 2.2, carbs: 4.8, fats: 72.6 },
  "Minced meat patties": { cal: 265.7, protein: 6.9, carbs: 15.3, fats: 19.6 },
  "Cheese patties": { cal: 324.0, protein: 7.4, carbs: 22.2, fats: 22.7 },
  "Hot cheese souffle": { cal: 177.1, protein: 9.2, carbs: 5.4, fats: 13.2 },
  "Hot potato souffle": { cal: 125.6, protein: 5.5, carbs: 8.6, fats: 7.6 },
  "Hot fish souffle": { cal: 142.9, protein: 11.2, carbs: 3.7, fats: 9.2 },
  "Hot spinach souffle": { cal: 104.2, protein: 5.4, carbs: 4.2, fats: 7.2 },
  "Plain cream cake": { cal: 353.9, protein: 6.2, carbs: 47.2, fats: 16.2 },
  "Apple cake (Seb ka cake)": { cal: 290.1, protein: 4.9, carbs: 39.5, fats: 12.9 },
  "Marble cake": { cal: 354.1, protein: 6.3, carbs: 46.9, fats: 16.3 },
  "Chocolate cake": { cal: 335.6, protein: 6.0, carbs: 45.1, fats: 15.2 },
  "Orange cake": { cal: 357.6, protein: 6.1, carbs: 48.3, fats: 16.2 },
  "Fruit Loaf": { cal: 324.2, protein: 5.4, carbs: 46.5, fats: 13.3 },
  "Banana cake (Kele ka cake)": { cal: 389.5, protein: 5.8, carbs: 40.0, fats: 23.3 },
  "Chocolate chiffon cake": { cal: 311.7, protein: 5.8, carbs: 37.9, fats: 15.8 },
  "Christmas cake": { cal: 372.9, protein: 5.5, carbs: 48.3, fats: 16.9 },
  "Strawberry and vanilla cake with butter icing": { cal: 370.5, protein: 3.9, carbs: 44.3, fats: 20.4 },
  "Eggless cake": { cal: 318.1, protein: 8.1, carbs: 46.1, fats: 11.8 },
  "Swiss roll": { cal: 251.9, protein: 7.3, carbs: 48.3, fats: 3.8 },
  "Pineapple pastry": { cal: 208.2, protein: 6.1, carbs: 29.0, fats: 7.9 },
  "Black forest pastry": { cal: 233.5, protein: 6.1, carbs: 34.5, fats: 8.5 },
  "Coconut finger": { cal: 274.9, protein: 7.1, carbs: 42.6, fats: 8.9 },
  "Pineapple cake": { cal: 195.6, protein: 5.0, carbs: 23.5, fats: 9.3 },
  "Chocolate walnut cookies (Chocolate aur akhrot ke cookies)": { cal: 424.8, protein: 6.6, carbs: 47.1, fats: 23.6 },
  "Chocolate chip cookies": { cal: 425.3, protein: 5.8, carbs: 58.0, fats: 19.4 },
  "Sweet plain biscuit": { cal: 380.8, protein: 5.9, carbs: 50.3, fats: 17.7 },
  "Chocolate biscuit": { cal: 379.8, protein: 5.9, carbs: 51.6, fats: 17.1 },
  "Coconut biscuit (Nariyal ke biscuit)": { cal: 435.0, protein: 5.8, carbs: 42.9, fats: 27.2 },
  "Sweet and salty biscuit (Meethay aur namkeen biscuit)": { cal: 408.0, protein: 6.2, carbs: 45.1, fats: 22.4 },
  "Peanut biscuit": { cal: 401.0, protein: 8.5, carbs: 46.7, fats: 20.4 },
  "Pin wheel biscuit": { cal: 404.6, protein: 5.4, carbs: 54.6, fats: 18.7 },
  "Saffron biscuit (Kesar biscuit)": { cal: 458.6, protein: 6.0, carbs: 59.7, fats: 22.0 },
  "Masala biscuit": { cal: 393.6, protein: 6.1, carbs: 45.2, fats: 20.8 },
  "Ice box cookies": { cal: 374.2, protein: 5.7, carbs: 56.1, fats: 14.4 },
  "Ginger bread man": { cal: 365.0, protein: 6.6, carbs: 60.3, fats: 11.0 },
  "Danish cookies": { cal: 475.3, protein: 5.3, carbs: 58.0, fats: 24.9 },
  "Short bread cookies": { cal: 443.1, protein: 6.0, carbs: 64.8, fats: 18.0 },
  "Coffee biscuit": { cal: 416.6, protein: 6.9, carbs: 46.6, fats: 23.0 },
  "Melting moments": { cal: 437.9, protein: 5.7, carbs: 55.8, fats: 21.8 },
  "Ginger biscuit (Adarak ke biscuit)": { cal: 417.9, protein: 6.0, carbs: 58.4, fats: 18.3 },
  "Soyabean muthias": { cal: 839.3, protein: 2.5, carbs: 3.7, fats: 90.4 },
  "Soyabean tikki": { cal: 698.2, protein: 3.5, carbs: 4.4, fats: 74.0 },
  "Soyabean namak paras": { cal: 838.5, protein: 2.7, carbs: 4.7, fats: 89.8 },
  "Peanut burfi (Moongfali ki burfi)": { cal: 551.0, protein: 9.3, carbs: 48.1, fats: 36.8 },
  "Spinach peanut namak paras (Palak moongfali namak paras)": { cal: 740.2, protein: 1.7, carbs: 6.6, fats: 78.5 },
  "Gram flour and semolina chilla/cheela/savory pancake (Besan suji chilla/cheela)": { cal: 758.9, protein: 2.1, carbs: 7.6, fats: 80.0 },
  "Rice moong dal cheela (Chawal aur moong dal ka cheela)": { cal: 798.3, protein: 2.7, carbs: 11.1, fats: 82.4 },
  "Split bengal gram sweet rice (Channa dal sweet rice)": { cal: 190.2, protein: 4.2, carbs: 41.1, fats: 0.6 },
  "Sweet poori (Meethi poori)": { cal: 782.7, protein: 2.1, carbs: 14.3, fats: 79.6 },
  "Wheat flour and moong dal burfi (Atta aur moong dal ki burfi)": { cal: 441.1, protein: 9.8, carbs: 60.0, fats: 18.4 },
  "Spinach burfi (Palak burfi)": { cal: 121.2, protein: 2.7, carbs: 12.8, fats: 6.8 },
  "Sweet split chickpea roti (Sweet channa dal roti/Puranpoli)": { cal: 366.6, protein: 9.5, carbs: 62.7, fats: 7.9 },
  "Sprouted moong daliya": { cal: 111.6, protein: 2.8, carbs: 14.8, fats: 4.7 },
  "Sprouted moong poha": { cal: 192.6, protein: 5.6, carbs: 26.6, fats: 6.9 },
  "Pearl millet ladoo (Bajra ladoo)": { cal: 319.7, protein: 9.6, carbs: 51.0, fats: 8.1 },
  "Paushtik ladoo": { cal: 485.9, protein: 7.7, carbs: 60.3, fats: 25.0 },
  "Paushtik roti": { cal: 149.3, protein: 7.2, carbs: 26.6, fats: 1.5 },
  "Semolina carrot vada (Suji gajar vada)": { cal: 699.5, protein: 1.6, carbs: 6.5, fats: 74.1 },
  "Dhokla": { cal: 216.5, protein: 13.4, carbs: 30.7, fats: 5.3 },
  "Kashmiri tea (Kehwa)": { cal: 24.9, protein: 0.2, carbs: 5.2, fats: 0.5 },
  "Steeped hot coffee": { cal: 15.9, protein: 0.4, carbs: 3.0, fats: 0.3 },
  "Hot chocolate": { cal: 90.0, protein: 3.4, carbs: 9.0, fats: 4.6 },
  "Cold coffee (with cream)": { cal: 82.8, protein: 1.9, carbs: 12.0, fats: 3.3 },
  "Banana milkshake with ice cream (Kele ka milkshake ice cream ke saath)": { cal: 76.4, protein: 2.0, carbs: 11.2, fats: 2.8 },
  "Flavoured milkshake": { cal: 66.8, protein: 2.1, carbs: 8.6, fats: 2.8 },
  "Jal jeera": { cal: 30.2, protein: 0.4, carbs: 6.7, fats: 0.3 },
  "Gingo": { cal: 48.0, protein: 0.1, carbs: 12.4, fats: 0.1 },
  "Mintade": { cal: 40.3, protein: 0.0, carbs: 10.6, fats: 0.0 },
  "Canjee": { cal: 6.6, protein: 0.2, carbs: 0.4, fats: 0.4 },
  "Cauliflower canjee (Phoolgobhi ki canjee)": { cal: 6.9, protein: 0.4, carbs: 0.3, fats: 0.4 },
  "Potato canjee (Aloo canjee)": { cal: 16.3, protein: 0.4, carbs: 2.7, fats: 0.4 },
  "Vermicelli porridge (Semiya/Seviyan porridge)": { cal: 78.4, protein: 2.5, carbs: 10.6, fats: 3.0 },
  "Semolina upma (Suji/Rava upma)": { cal: 147.9, protein: 3.3, carbs: 16.3, fats: 7.5 },
  "Vermicelli upma (Semiya/Seviyan upma)": { cal: 149.1, protein: 3.1, carbs: 16.9, fats: 7.4 },
  "Rice upma": { cal: 151.3, protein: 2.6, carbs: 18.0, fats: 7.5 },
  "Bread upma": { cal: 129.5, protein: 2.8, carbs: 12.6, fats: 7.7 },
  "Vegetable upma": { cal: 146.5, protein: 4.7, carbs: 16.5, fats: 6.6 },
  "Poha": { cal: 294.5, protein: 6.1, carbs: 35.0, fats: 14.1 },
  "Vegetable poha": { cal: 180.5, protein: 4.9, carbs: 21.5, fats: 8.1 },
  "Moong dal stuffed cheela/chilla (Moong dal ka cheela/chilla)": { cal: 154.9, protein: 7.0, carbs: 19.4, fats: 5.1 },
  "Paneer stuffed cheela/chilla": { cal: 205.2, protein: 11.4, carbs: 19.2, fats: 8.9 },
  "Indian style egg bhujia (Anda bhujia (Indian style))": { cal: 102.8, protein: 6.1, carbs: 3.8, fats: 7.0 },
  "French omelette/omlet": { cal: 211.0, protein: 10.0, carbs: 0.4, fats: 18.9 },
  "Puffy omelette/omlet": { cal: 188.1, protein: 8.8, carbs: 0.1, fats: 16.8 },
  "Orange omelette/omlet": { cal: 194.7, protein: 8.9, carbs: 1.7, fats: 16.8 },
  "Cheese and mushroom omelette/omlet": { cal: 205.6, protein: 9.7, carbs: 1.7, fats: 17.8 },
  "Spanish omelette/omlet": { cal: 157.4, protein: 8.3, carbs: 5.1, fats: 11.4 },
  "Mixed stock": { cal: 25.2, protein: 2.1, carbs: 0.3, fats: 1.7 },
  "Meat stock": { cal: 24.5, protein: 2.1, carbs: 0.0, fats: 1.8 },
  "White stock": { cal: 7.0, protein: 0.1, carbs: 0.4, fats: 0.6 },
  "Meat consomme (with mutton)": { cal: 29.8, protein: 14.9, carbs: 0.5, fats: 13.7 },
  "Consomme au julienne": { cal: 27.8, protein: 12.5, carbs: 1.5, fats: 10.7 },
  "Consomme au vermicelli": { cal: 29.9, protein: 15.2, carbs: 1.3, fats: 13.0 },
  "Green pea soup (Matar ka soup)": { cal: 39.8, protein: 11.1, carbs: 3.6, fats: 12.9 },
  "Spinach soup (Palak ka soup)": { cal: 32.6, protein: 10.5, carbs: 3.0, fats: 14.3 },
  "Mixed vegetable soup": { cal: 35.7, protein: 8.2, carbs: 2.9, fats: 11.7 },
  "Cheese soup": { cal: 41.1, protein: 12.4, carbs: 1.9, fats: 17.1 },
  "Mulligatawny soup": { cal: 54.4, protein: 11.3, carbs: 8.2, fats: 13.3 },
  "Cream of carrot soup": { cal: 59.8, protein: 8.3, carbs: 5.7, fats: 12.4 },
  "Cream of broccoli soup": { cal: 56.1, protein: 9.0, carbs: 3.7, fats: 12.7 },
  "Cream of potato soup": { cal: 60.2, protein: 8.1, carbs: 6.1, fats: 12.0 },
  "Almond soup (Badam ka soup)": { cal: 78.7, protein: 10.1, carbs: 3.7, fats: 13.8 },
  "Cold cucumber cream soup": { cal: 11.9, protein: 0.3, carbs: 1.8, fats: 0.3 },
  "Cold tomato soup": { cal: 16.9, protein: 0.1, carbs: 0.6, fats: 1.6 },
  "Chicken stew": { cal: 127.5, protein: 7.2, carbs: 4.4, fats: 8.9 },
  "Veg paneer stew": { cal: 145.5, protein: 7.0, carbs: 10.2, fats: 8.4 },
  "Onion-green chilli parantha/paratha (Pyaaz aur hari mirch ka parantha/paratha)": { cal: 191.3, protein: 4.4, carbs: 26.4, fats: 7.3 },
  "Methi parantha/paratha": { cal: 148.4, protein: 4.3, carbs: 22.2, fats: 4.3 },
  "Bathua poori": { cal: 598.8, protein: 2.4, carbs: 13.9, fats: 59.1 },
  "Gram flour poori (Besan poori)": { cal: 697.7, protein: 2.6, carbs: 10.9, fats: 71.5 },
  "Beetroot poori (Chukandar ki poori)": { cal: 527.7, protein: 1.9, carbs: 12.3, fats: 52.2 },
  "Peas poori (Matar ki poori)": { cal: 592.8, protein: 3.0, carbs: 14.9, fats: 57.7 },
  "Peas kachori (Matar kachori)": { cal: 584.7, protein: 3.2, carbs: 13.2, fats: 57.5 },
  "Pizza": { cal: 146.8, protein: 6.8, carbs: 9.9, fats: 8.7 },
  "Bacon and mushroom pancake": { cal: 157.7, protein: 6.8, carbs: 8.5, fats: 10.6 },
  "Cheese and tomato pancake": { cal: 147.4, protein: 5.1, carbs: 10.7, fats: 9.3 },
  "Minced meat pancake (with chicken)": { cal: 116.0, protein: 12.0, carbs: 8.2, fats: 10.5 },
  "Eggplant/Brinjal rice (Vangi bhat)": { cal: 184.8, protein: 5.3, carbs: 31.7, fats: 3.7 },
  "Kashmiri 'tahar'": { cal: 98.2, protein: 2.0, carbs: 19.1, fats: 1.4 },
  "Cumin pulao (Jeera/Zeera pulao)": { cal: 135.2, protein: 2.5, carbs: 23.6, fats: 3.2 },
  "Peas pulao (Matar pulao)": { cal: 108.9, protein: 3.9, carbs: 18.4, fats: 1.9 },
  "Split bengal gram dal and vegetable pulao (Channa dal and vegetable pulao)": { cal: 116.5, protein: 3.6, carbs: 19.7, fats: 2.3 },
  "Black channa pulao/ Bengal gram pulao (Kale chane ka pulao)": { cal: 125.5, protein: 3.4, carbs: 21.6, fats: 2.6 },
  "Mutton pulao": { cal: 130.8, protein: 6.5, carbs: 11.3, fats: 10.8 },
  "Chicken pulao": { cal: 108.2, protein: 6.1, carbs: 11.2, fats: 8.5 },
  "Mexican rice": { cal: 120.6, protein: 4.6, carbs: 14.2, fats: 4.9 },
  "Plain khitchdi (Plain khichri/khichdi)": { cal: 57.0, protein: 1.7, carbs: 10.0, fats: 1.0 },
  "Instant idli (with semolina)": { cal: 247.3, protein: 9.2, carbs: 43.4, fats: 3.6 },
  "Plain dosa": { cal: 380.9, protein: 10.3, carbs: 64.1, fats: 8.4 },
  "Masala dosa mixed vegetable fillings": { cal: 144.5, protein: 4.8, carbs: 23.0, fats: 3.3 },
  "Masala dosa paneer fillings": { cal: 243.1, protein: 10.3, carbs: 29.8, fats: 8.8 },
  "Uttapam": { cal: 255.9, protein: 6.2, carbs: 36.3, fats: 9.0 },
  "Appam": { cal: 267.7, protein: 3.1, carbs: 13.3, fats: 22.6 },
  "Beans and macaroni": { cal: 136.1, protein: 4.6, carbs: 14.2, fats: 7.0 },
  "Spaghetti bolognese": { cal: 97.4, protein: 9.4, carbs: 10.0, fats: 9.5 },
  "Meat and macaroni casserole": { cal: 161.5, protein: 9.1, carbs: 16.1, fats: 10.2 },
  "Spaghetti with meat balls and tomato sauce": { cal: 158.1, protein: 5.6, carbs: 10.5, fats: 10.6 },
  "Spaghetti with paneer balls and tomato sauce": { cal: 158.5, protein: 4.0, carbs: 12.7, fats: 10.4 },
  "Lasagne with meat sauce": { cal: 63.4, protein: 2.9, carbs: 5.4, fats: 3.4 },
  "Lasagne with vegetables": { cal: 49.2, protein: 1.7, carbs: 5.9, fats: 2.2 },
  "Home made egg noodles": { cal: 240.8, protein: 6.5, carbs: 42.9, fats: 4.4 },
  "Sour lentils (Khatti dal)": { cal: 34.8, protein: 2.2, carbs: 6.0, fats: 0.1 },
  "Urad special dehusked": { cal: 69.4, protein: 3.1, carbs: 8.9, fats: 2.2 },
  "Arhar with spinach (Arhar dal aur palak)": { cal: 52.8, protein: 2.1, carbs: 4.8, fats: 2.8 },
  "Moong dal with vadi": { cal: 24.1, protein: 0.4, carbs: 1.0, fats: 2.0 },
  "Rasam with tamarind (Puli rasam/ Chintapandu rasam/ Charu/Saaru)": { cal: 26.7, protein: 1.1, carbs: 3.4, fats: 0.9 },
  "Rasam with lemon (Nimmakaya rasam/Nimmakaya charu/Elumichai rasam/Nimbe hannina saaru)": { cal: 24.4, protein: 1.1, carbs: 2.8, fats: 0.9 },
  "Green gram whole with baghar (Sabut moong dal with tadka)": { cal: 63.4, protein: 3.2, carbs: 6.8, fats: 2.5 },
  "Urad sabut special": { cal: 79.4, protein: 2.3, carbs: 5.0, fats: 5.5 },
  "Kabuli channa curry": { cal: 68.6, protein: 2.9, carbs: 7.6, fats: 3.1 },
  "Besan gatte curry": { cal: 189.4, protein: 7.8, carbs: 16.3, fats: 10.7 },
  "Dry masala chops": { cal: 135.1, protein: 9.1, carbs: 3.3, fats: 9.5 },
  "Mutton korma": { cal: 115.6, protein: 7.1, carbs: 2.5, fats: 8.5 },
  "Shahi keema kofta curry": { cal: 418.1, protein: 4.1, carbs: 1.7, fats: 43.8 },
  "Minced meat ball curry": { cal: 109.8, protein: 6.8, carbs: 2.9, fats: 7.8 },
  "Boti kebab": { cal: 132.9, protein: 9.2, carbs: 3.1, fats: 9.3 },
  "Mutton seekh kebab": { cal: 133.9, protein: 11.3, carbs: 3.1, fats: 8.4 },
  "Indian lamb and egg curry (Nargisi kofta)": { cal: 335.8, protein: 3.8, carbs: 2.1, fats: 34.7 },
  "Soya chunks sweet and sour (Nutrinugget sweet and sour)": { cal: 500.9, protein: 2.9, carbs: 3.3, fats: 56.0 },
  "Soya chunks korma (Nutrinugget korma)": { cal: 131.4, protein: 3.9, carbs: 7.7, fats: 9.5 },
  "Mushroom matar": { cal: 70.8, protein: 2.8, carbs: 5.3, fats: 4.1 },
  "Soya chunks and peas (Nutrinugget matar)": { cal: 82.6, protein: 3.0, carbs: 5.8, fats: 5.1 },
  "Vegetable yakhni": { cal: 406.1, protein: 1.2, carbs: 1.9, fats: 43.8 },
  "Spinach mushroom (Palak mushroom)": { cal: 47.6, protein: 1.9, carbs: 3.0, fats: 3.0 },
  "Vegetarian nargisi kofta curry": { cal: 332.2, protein: 2.3, carbs: 6.6, fats: 32.9 },
  "Roast chicken": { cal: 199.9, protein: 20.5, carbs: 0.1, fats: 13.1 },
  "Shahi chicken masala": { cal: 163.7, protein: 9.8, carbs: 4.1, fats: 12.0 },
  "Tomato chicken": { cal: 111.7, protein: 10.6, carbs: 2.1, fats: 6.7 },
  "Creamy chicken": { cal: 152.9, protein: 13.5, carbs: 3.1, fats: 9.6 },
  "Broccoli chicken ala king": { cal: 119.6, protein: 8.0, carbs: 5.3, fats: 7.6 },
  "Ginger chicken": { cal: 129.2, protein: 8.2, carbs: 5.6, fats: 8.2 },
  "Chicken sweet and sour": { cal: 445.1, protein: 6.9, carbs: 2.7, fats: 47.6 },
  "Chicken korma": { cal: 148.0, protein: 9.8, carbs: 5.4, fats: 9.7 },
  "Bengal fish curry (Bengali machli curry)": { cal: 109.4, protein: 7.3, carbs: 4.4, fats: 7.0 },
  "Fish finger": { cal: 542.9, protein: 5.7, carbs: 4.5, fats: 55.8 },
  "Fish in coconut milk (Nariyal ke doodh ke saath machli)": { cal: 86.2, protein: 8.7, carbs: 2.7, fats: 4.4 },
  "Prawn curry (with coconut) (Jhinga curry)": { cal: 109.5, protein: 8.5, carbs: 3.1, fats: 6.9 },
  "Baked stuffed fish": { cal: 122.0, protein: 16.1, carbs: 2.1, fats: 5.4 },
  "Fish pie": { cal: 120.9, protein: 9.3, carbs: 7.7, fats: 5.8 },
  "Crispy baked fish": { cal: 138.4, protein: 11.0, carbs: 9.6, fats: 6.4 },
  "Fish souffle": { cal: 139.7, protein: 10.5, carbs: 5.1, fats: 8.5 },
  "Potato curry (Aloo ki sabzi)": { cal: 89.6, protein: 1.5, carbs: 10.4, fats: 4.5 },
  "Egg curry (Anda curry)": { cal: 117.5, protein: 5.4, carbs: 4.0, fats: 8.8 },
  "Vegetable curry with coconut": { cal: 83.1, protein: 2.8, carbs: 7.2, fats: 4.7 },
  "Curd with potatoes (Dahi aloo)": { cal: 59.9, protein: 1.6, carbs: 7.1, fats: 2.7 },
  "Potato kofta curry (Aloo kofta curry)": { cal: 455.4, protein: 0.6, carbs: 2.8, fats: 49.1 },
  "Yam kofta curry (Zimikand/Suran kofta curry)": { cal: 322.9, protein: 0.7, carbs: 3.7, fats: 33.8 },
  "Jackfruit kofta curry (Kathal ka kofta curry)": { cal: 321.1, protein: 0.8, carbs: 3.2, fats: 33.8 },
  "Spinach and potato (Palak aloo)": { cal: 57.2, protein: 1.6, carbs: 5.9, fats: 2.8 },
  "Mooli bhujia": { cal: 91.2, protein: 1.7, carbs: 4.7, fats: 7.3 },
  "Bathua bhujia": { cal: 90.9, protein: 2.3, carbs: 3.6, fats: 7.3 },
  "Cabbage rolls (dry) ((Pattagobhi rolls) (dry))": { cal: 142.5, protein: 8.2, carbs: 6.1, fats: 9.4 },
  "Cabbage rolls (curry) ((Pattagobhi rolls)(curry))": { cal: 124.6, protein: 5.8, carbs: 7.0, fats: 8.2 },
  "Dry arbi (Sookhi arbi)": { cal: 134.9, protein: 2.1, carbs: 11.1, fats: 9.0 },
  "Masala arbi": { cal: 185.4, protein: 3.0, carbs: 16.2, fats: 11.9 },
  "Peas brinjal bhartha (Matar baingan bhartha)": { cal: 84.5, protein: 2.1, carbs: 5.0, fats: 6.1 },
  "Okra/Lady's fingers fry (Bhindi sabzi/sabji/subji)": { cal: 110.8, protein: 1.8, carbs: 4.5, fats: 9.3 },
  "Crispy okra/Crispy lady's fingers (Karare bhindi)": { cal: 657.8, protein: 1.9, carbs: 4.3, fats: 70.4 },
  "Beans foogath": { cal: 105.1, protein: 2.0, carbs: 3.3, fats: 9.2 },
  "Stuffed bittergourd (wet) (Bharwa karele)": { cal: 162.4, protein: 1.4, carbs: 4.7, fats: 15.2 },
  "Jackfruit/Kathal (dry)": { cal: 489.0, protein: 0.9, carbs: 4.6, fats: 51.8 },
  "Yam fried (Zimikand/Suran fried)": { cal: 491.8, protein: 0.8, carbs: 5.5, fats: 51.8 },
  "Cauliflower, pea and potato bhujia (Phoolgobhi, matar aur aloo bhujia)": { cal: 95.7, protein: 2.8, carbs: 8.2, fats: 5.5 },
  "Vegetable jalfrezi": { cal: 68.5, protein: 1.4, carbs: 5.4, fats: 4.4 },
  "Vegetables stir fry": { cal: 30.8, protein: 1.0, carbs: 3.2, fats: 1.5 },
  "Broccoli delight": { cal: 40.7, protein: 2.5, carbs: 2.3, fats: 2.5 },
  "Dhansak (vegetarian)": { cal: 82.8, protein: 3.3, carbs: 7.3, fats: 4.2 },
  "Cauliflower basket": { cal: 90.9, protein: 5.2, carbs: 4.0, fats: 5.9 },
  "Stuffed bottle gourd (Stuffed ghiya/lauki)": { cal: 93.2, protein: 5.8, carbs: 4.4, fats: 5.8 },
  "Ducheese potato": { cal: 140.5, protein: 3.6, carbs: 10.9, fats: 9.0 },
  "Roast potatoes": { cal: 87.3, protein: 1.5, carbs: 14.5, fats: 2.4 },
  "Stuffed baked potatoes": { cal: 100.2, protein: 3.8, carbs: 11.0, fats: 4.4 },
  "Potato nests": { cal: 111.6, protein: 5.7, carbs: 11.0, fats: 4.8 },
  "Parsley potato": { cal: 119.5, protein: 1.5, carbs: 13.8, fats: 6.3 },
  "Creamed spinach and mushroom": { cal: 419.6, protein: 2.3, carbs: 3.2, fats: 44.1 },
  "Fricassee of Mushroom": { cal: 106.7, protein: 3.7, carbs: 8.1, fats: 6.6 },
  "Cauliflower au gratin": { cal: 145.9, protein: 4.5, carbs: 9.1, fats: 10.2 },
  "Vegetable and cheese pie": { cal: 126.9, protein: 4.0, carbs: 8.8, fats: 8.3 },
  "Spinach souffle": { cal: 150.2, protein: 7.4, carbs: 6.3, fats: 10.5 },
  "Beetroot and egg salad (Chukandar aur ande ka salad)": { cal: 84.9, protein: 3.4, carbs: 3.4, fats: 6.5 },
  "Sour cream potato salad": { cal: 121.9, protein: 2.9, carbs: 9.1, fats: 8.1 },
  "Tossed green salad": { cal: 49.9, protein: 1.3, carbs: 3.8, fats: 3.2 },
  "Spring basket salad": { cal: 160.5, protein: 3.4, carbs: 11.6, fats: 11.3 },
  "Cucumber and yogurt salad (Kheere aur dahi ka salad)": { cal: 36.1, protein: 2.1, carbs: 4.7, fats: 0.9 },
  "Chicken and tomato towers": { cal: 100.6, protein: 6.9, carbs: 2.4, fats: 7.0 },
  "Jellied sunshine fruit salad": { cal: 48.9, protein: 5.9, carbs: 4.2, fats: 0.8 },
  "Tomato aspic": { cal: 50.4, protein: 6.9, carbs: 5.0, fats: 0.3 },
  "Frozen frosty fruit salad (Phalon ka salaad)": { cal: 103.5, protein: 1.7, carbs: 15.6, fats: 4.2 },
  "French dressing": { cal: 733.8, protein: 0.3, carbs: 3.7, fats: 79.6 },
  "Mayonnaise without eggs": { cal: 329.1, protein: 2.1, carbs: 4.0, fats: 33.8 },
  "Curd dressing": { cal: 78.8, protein: 5.6, carbs: 8.0, fats: 2.9 },
  "Carrot raita (Gajar ka raita)": { cal: 64.8, protein: 4.1, carbs: 7.2, fats: 2.2 },
  "Pumpkin raita (Kaddu ka raita)": { cal: 55.6, protein: 3.7, carbs: 6.0, fats: 1.9 },
  "Mint and peanut raita (Pudinay aur moongfali ka raita)": { cal: 112.0, protein: 7.0, carbs: 7.3, fats: 6.2 },
  "Spinach raita (Palak ka raita)": { cal: 52.8, protein: 3.9, carbs: 5.1, fats: 1.9 },
  "Bathua raita": { cal: 54.4, protein: 4.1, carbs: 5.3, fats: 1.8 },
  "Pineapple raita (Ananas ka raita)": { cal: 67.7, protein: 3.9, carbs: 8.6, fats: 2.0 },
  "Banana raita (Kele ka raita)": { cal: 89.0, protein: 4.1, carbs: 13.5, fats: 2.1 },
  "Mango raita (Aam ka raita)": { cal: 67.4, protein: 3.9, carbs: 8.2, fats: 2.1 },
  "Guava raita (Amarood ka raita)": { cal: 64.4, protein: 4.2, carbs: 7.3, fats: 2.1 },
  "Grapes raita (Angoor ka raita)": { cal: 72.6, protein: 4.0, carbs: 9.7, fats: 2.1 },
  "Bottle gourd kheer (Ghiya/Lauki kheer)": { cal: 84.1, protein: 2.7, carbs: 10.0, fats: 3.9 },
  "Pumpkin kheer (Kaddu ki kheer)": { cal: 86.4, protein: 2.8, carbs: 10.4, fats: 3.9 },
  "Apple kheer (Seb ki kheer)": { cal: 81.3, protein: 2.1, carbs: 11.3, fats: 3.2 },
  "Caramel custard (baked)": { cal: 122.7, protein: 5.1, carbs: 15.0, fats: 5.0 },
  "Vanilla ice cream without egg": { cal: 228.7, protein: 2.7, carbs: 14.2, fats: 18.1 },
  "Vanilla ice cream with egg": { cal: 214.9, protein: 4.2, carbs: 11.7, fats: 17.0 },
  "Strawberry ice cream": { cal: 215.6, protein: 4.2, carbs: 12.3, fats: 17.0 },
  "Chocochip ice cream": { cal: 241.4, protein: 4.2, carbs: 16.8, fats: 17.9 },
  "Choconut ice cream": { cal: 274.0, protein: 5.0, carbs: 23.1, fats: 18.5 },
  "Pear chocholate sunday": { cal: 183.5, protein: 2.1, carbs: 15.0, fats: 13.1 },
  "Chocolate sauce": { cal: 263.2, protein: 1.9, carbs: 43.2, fats: 10.4 },
  "Coffee ice cream": { cal: 150.6, protein: 3.1, carbs: 14.1, fats: 9.4 },
  "Coffee pear alaska": { cal: 204.0, protein: 2.9, carbs: 19.4, fats: 13.2 },
  "Crunchy butterscotch": { cal: 277.3, protein: 3.1, carbs: 19.9, fats: 21.0 },
  "Peach melba ice cream": { cal: 200.8, protein: 2.1, carbs: 16.3, fats: 14.5 },
  "Vanilla ice cream with apples in hot cherry sauce": { cal: 196.3, protein: 1.7, carbs: 22.8, fats: 11.5 },
  "Grape and orange whip": { cal: 57.4, protein: 1.4, carbs: 6.7, fats: 2.6 },
  "Honey banana cream": { cal: 125.5, protein: 2.8, carbs: 13.6, fats: 6.7 },
  "Raspberry bavarian cream": { cal: 150.1, protein: 3.3, carbs: 17.8, fats: 7.9 },
  "Fruit delight": { cal: 107.1, protein: 2.1, carbs: 9.1, fats: 7.1 },
  "Creamy chocolate mousse": { cal: 230.5, protein: 6.9, carbs: 9.5, fats: 18.2 },
  "Cold lemon souffle": { cal: 169.9, protein: 5.9, carbs: 15.6, fats: 9.8 },
  "Cold orange souffle": { cal: 173.2, protein: 5.9, carbs: 16.3, fats: 9.8 },
  "Cold pineapple souffle": { cal: 181.2, protein: 6.2, carbs: 16.8, fats: 10.4 },
  "Cold vanilla souffle": { cal: 179.5, protein: 6.2, carbs: 16.3, fats: 10.3 },
  "Cold chocolate souffle": { cal: 187.5, protein: 6.4, carbs: 17.2, fats: 10.9 },
  "Stewed fruit (with pear)": { cal: 74.3, protein: 0.3, carbs: 18.2, fats: 0.3 },
  "Apricot fool": { cal: 240.8, protein: 1.5, carbs: 33.6, fats: 11.3 },
  "Pavlova": { cal: 200.6, protein: 1.8, carbs: 21.8, fats: 12.3 },
  "Apple crumb pudding": { cal: 220.9, protein: 1.5, carbs: 35.2, fats: 8.9 },
  "Steamed cake with chocolate sauce": { cal: 301.9, protein: 4.5, carbs: 29.1, fats: 19.0 },
  "Hot lemon souffle": { cal: 155.3, protein: 5.3, carbs: 16.3, fats: 7.9 },
  "Gulab jamun with milk powder": { cal: 471.2, protein: 0.9, carbs: 28.2, fats: 40.2 },
  "Chum chum": { cal: 130.1, protein: 1.5, carbs: 28.3, fats: 1.9 },
  "Dil bahar": { cal: 130.1, protein: 1.5, carbs: 28.3, fats: 1.9 },
  "Rasbhari": { cal: 130.1, protein: 1.5, carbs: 28.3, fats: 1.9 },
  "Rajbogh": { cal: 133.7, protein: 1.7, carbs: 28.2, fats: 2.3 },
  "Rasgulla": { cal: 118.6, protein: 1.4, carbs: 25.8, fats: 1.7 },
  "Rasmalai": { cal: 135.5, protein: 1.6, carbs: 29.2, fats: 2.1 },
  "Khoa coconut burfi": { cal: 411.5, protein: 10.0, carbs: 36.5, fats: 26.0 },
  "Danedar burfi": { cal: 102.7, protein: 3.2, carbs: 12.3, fats: 4.7 },
  "Semolina burfi (Suji/Rava burfi)": { cal: 348.7, protein: 3.5, carbs: 47.1, fats: 16.9 },
  "Pumpkin coconut burfi (Kaddu aur nariyal ki burfi)": { cal: 186.2, protein: 1.8, carbs: 17.0, fats: 12.7 },
  "Khoa ladoo": { cal: 396.0, protein: 12.2, carbs: 34.4, fats: 24.1 },
  "Wheat and gram flour ladoo (Atta besan ladoo)": { cal: 501.7, protein: 9.4, carbs: 50.5, fats: 29.9 },
  "Semolina ladoo with nuts (Suji/Rava ladoo with nuts)": { cal: 441.8, protein: 5.4, carbs: 48.0, fats: 25.5 },
  "Sesame chickpeas brittle (Til aur channe ki chikki)": { cal: 282.7, protein: 8.5, carbs: 50.5, fats: 4.7 },
  "Murmura chikki": { cal: 253.8, protein: 2.1, carbs: 59.6, fats: 0.3 },
  "Masala onion pakora/pakoda (Pyaaz ke pakode)": { cal: 551.6, protein: 2.0, carbs: 6.5, fats: 57.6 },
  "Masala green chilli pakora/pakoda (Hari mirch kay pakode)": { cal: 668.8, protein: 2.2, carbs: 5.5, fats: 71.0 },
  "Chicken pakora/pakoda": { cal: 590.1, protein: 6.0, carbs: 4.6, fats: 61.0 },
  "Fish pakora/pakoda": { cal: 577.0, protein: 6.0, carbs: 4.6, fats: 59.5 },
  "Paneer cutlet": { cal: 672.2, protein: 4.6, carbs: 7.6, fats: 69.4 },
  "Sago cutlet/vadas (Sabudana cutlet/vadas)": { cal: 558.8, protein: 0.6, carbs: 11.2, fats: 57.0 },
  "Poshtik cutlet": { cal: 496.4, protein: 2.0, carbs: 7.4, fats: 50.9 },
  "Egg cutlet (Anda cutlet)": { cal: 575.0, protein: 2.4, carbs: 5.8, fats: 60.2 },
  "Minced meat cutlet": { cal: 531.9, protein: 5.1, carbs: 5.6, fats: 54.5 },
  "Vegetable samosa": { cal: 443.1, protein: 2.2, carbs: 13.2, fats: 42.2 },
  "Plain urad dal vada (Uzunne vada/Minapa garelu/Ulundu vadai/Medu vada)": { cal: 745.5, protein: 4.4, carbs: 9.7, fats: 76.3 },
  "Masala urad dal vada": { cal: 703.8, protein: 4.3, carbs: 9.9, fats: 71.6 },
  "Khaman (dhokla)": { cal: 54.7, protein: 1.9, carbs: 5.4, fats: 2.8 },
  "Instant dhokla": { cal: 207.1, protein: 7.7, carbs: 24.1, fats: 9.4 },
  "Tomato ginger chutney (Tamatar adarak ki chutney)": { cal: 44.7, protein: 1.0, carbs: 9.1, fats: 0.3 },
  "Mint tomato chutney (Pudinay aur tamatar ki chutney)": { cal: 43.7, protein: 1.5, carbs: 8.2, fats: 0.4 },
  "Coriander chutney (Hare dhaniye ki chutney)": { cal: 42.9, protein: 1.4, carbs: 8.2, fats: 0.4 },
  "Gooseberry chutney (Amla chutney)": { cal: 43.0, protein: 1.4, carbs: 8.8, fats: 0.6 },
  "Walnut chutney (Akhrot ki chutney)": { cal: 370.4, protein: 9.4, carbs: 8.9, fats: 33.5 },
  "Saunth/Sonth chutney with ginger": { cal: 84.2, protein: 0.3, carbs: 20.6, fats: 0.1 },
  "Gun powder chutney": { cal: 312.3, protein: 21.6, carbs: 47.6, fats: 2.7 },
  "Dessicated coconut chutney (Sookhe kase nariyal ki chutney)": { cal: 346.4, protein: 12.9, carbs: 36.7, fats: 15.9 },
  "Curd mint dip": { cal: 76.1, protein: 4.8, carbs: 9.1, fats: 2.4 },
  "Curd vegetable dip": { cal: 56.2, protein: 3.9, carbs: 6.0, fats: 1.9 },
  "Mayonnaise vegetable dip": { cal: 241.3, protein: 3.0, carbs: 4.8, fats: 23.4 },
  "Tomato and cucumber sandwich (Tamatar aur kheere ka sandwich)": { cal: 150.7, protein: 4.0, carbs: 20.5, fats: 6.3 },
  "Tomato sandwich (grilled)": { cal: 189.9, protein: 6.3, carbs: 21.3, fats: 9.4 },
  "French sandwich (toasted)": { cal: 186.7, protein: 6.8, carbs: 14.8, fats: 11.5 },
  "Peanut butter cucumber sandwich": { cal: 243.3, protein: 9.0, carbs: 29.8, fats: 10.6 },
  "Mint and peanut sandwich": { cal: 273.6, protein: 7.2, carbs: 31.8, fats: 13.9 },
  "Spicy chutney sandwich": { cal: 249.6, protein: 8.7, carbs: 34.0, fats: 9.6 },
  "Chicken walnut sandwich (Chicken aur akhrot ke sandwich)": { cal: 285.8, protein: 12.6, carbs: 22.6, fats: 16.8 },
  "Rolled sandwich": { cal: 293.1, protein: 6.5, carbs: 34.7, fats: 15.3 },
  "Ribbon sandwich": { cal: 239.3, protein: 6.3, carbs: 24.8, fats: 13.4 },
  "Checker board sandwich": { cal: 348.4, protein: 7.4, carbs: 25.9, fats: 24.7 },
  "Submarine sandwich": { cal: 216.9, protein: 6.1, carbs: 13.6, fats: 15.3 },
  "Cheese open sandwich": { cal: 274.1, protein: 9.8, carbs: 28.4, fats: 14.2 },
  "Sunset and sunrise open sandwich": { cal: 241.3, protein: 8.6, carbs: 18.9, fats: 15.1 },
  "Danish luncheon sandwich": { cal: 193.8, protein: 9.0, carbs: 17.8, fats: 10.1 },
  "Chicken and corn open sandwich": { cal: 188.2, protein: 8.6, carbs: 19.2, fats: 8.8 },
  "Chocolate sponge cake": { cal: 239.9, protein: 9.1, carbs: 39.5, fats: 5.5 },
  "Chocolate swiss roll": { cal: 306.1, protein: 6.0, carbs: 27.0, fats: 19.8 },
  "Lemon curd filling": { cal: 225.6, protein: 3.4, carbs: 26.4, fats: 12.6 },
  "Jam filling": { cal: 184.6, protein: 0.0, carbs: 46.2, fats: 0.0 },
  "Chocolate pastry": { cal: 243.4, protein: 7.1, carbs: 32.2, fats: 10.1 },
  "Assorted pastry": { cal: 230.7, protein: 6.8, carbs: 32.0, fats: 8.9 },
  "Orange gateau": { cal: 178.0, protein: 4.8, carbs: 27.0, fats: 6.0 },
  "Black forest gateau": { cal: 217.8, protein: 5.9, carbs: 30.6, fats: 8.6 },
  "Lemon cake": { cal: 373.9, protein: 5.3, carbs: 43.1, fats: 20.6 },
  "Dundee cake": { cal: 396.6, protein: 7.8, carbs: 41.4, fats: 22.7 },
  "Victorian sandwich cake": { cal: 373.1, protein: 5.2, carbs: 44.7, fats: 19.8 },
  "Chocolate eggless cake": { cal: 312.0, protein: 6.7, carbs: 43.4, fats: 13.2 },
  "Orange eggless cake": { cal: 355.6, protein: 7.2, carbs: 52.6, fats: 13.8 },
  "Chocolate glace icing": { cal: 436.3, protein: 3.2, carbs: 62.4, fats: 20.8 },
  "Butter icing": { cal: 500.7, protein: 0.2, carbs: 71.6, fats: 25.4 },
  "Chocolate butter icing": { cal: 469.6, protein: 3.2, carbs: 61.7, fats: 24.8 },
  "Almond biscuit (Badam ke biscuit)": { cal: 407.7, protein: 6.2, carbs: 52.1, fats: 19.7 },
  "Orange biscuit": { cal: 354.8, protein: 3.6, carbs: 62.1, fats: 11.0 },
  "Gingerman biscuit": { cal: 357.4, protein: 6.3, carbs: 55.2, fats: 12.7 },
  "Coffee drops": { cal: 443.1, protein: 7.6, carbs: 43.1, fats: 27.2 },
  "Christmas biscuit": { cal: 406.1, protein: 5.7, carbs: 61.0, fats: 15.9 },
  "Christmas wreath biscuit": { cal: 386.0, protein: 5.4, carbs: 58.1, fats: 15.0 },
  "Christmas bell biscuit": { cal: 404.8, protein: 5.7, carbs: 60.8, fats: 15.8 },
  "Christmas star biscuit": { cal: 392.0, protein: 3.5, carbs: 74.5, fats: 10.0 },
  "Christmas tree biscuit": { cal: 385.6, protein: 5.4, carbs: 58.4, fats: 15.0 },
  "Chocolate cream shells": { cal: 427.2, protein: 5.1, carbs: 59.3, fats: 19.3 },
  "Jelly biscuit": { cal: 404.6, protein: 4.2, carbs: 55.2, fats: 19.3 },
  "Cherry and walnut cookies": { cal: 422.6, protein: 5.6, carbs: 59.4, fats: 18.8 },
  "Cheese straws": { cal: 382.0, protein: 9.8, carbs: 30.6, fats: 24.3 },
  "Butterfly biscuit": { cal: 341.4, protein: 10.0, carbs: 25.3, fats: 22.1 },
  "Flan pastry": { cal: 445.8, protein: 6.7, carbs: 47.8, fats: 25.0 },
  "Fruit flan": { cal: 261.4, protein: 3.3, carbs: 34.7, fats: 12.5 },
  "Orange cream flan": { cal: 280.3, protein: 4.7, carbs: 36.2, fats: 13.6 },
  "Fruit puree tart": { cal: 286.5, protein: 3.3, carbs: 30.4, fats: 16.8 },
  "Apple banana pie": { cal: 244.0, protein: 3.1, carbs: 32.1, fats: 11.4 },
  "Lemon chiffon pie": { cal: 259.3, protein: 4.9, carbs: 27.6, fats: 14.5 },
  "Orange chiffon pie": { cal: 207.6, protein: 3.9, carbs: 23.1, fats: 11.2 },
  "Cream buns": { cal: 215.7, protein: 4.5, carbs: 14.2, fats: 15.8 },
  "Savoury puffs": { cal: 190.8, protein: 9.5, carbs: 10.8, fats: 15.2 },
  "Choux swans": { cal: 216.3, protein: 4.4, carbs: 14.9, fats: 15.6 },
  "Potato aigrettes": { cal: 530.0, protein: 2.4, carbs: 8.0, fats: 54.2 },
  "Cream horns": { cal: 408.2, protein: 3.4, carbs: 23.1, fats: 33.6 },
  "Savoury cheese horns": { cal: 295.1, protein: 5.7, carbs: 21.4, fats: 20.7 },
  "Paneer patties": { cal: 338.6, protein: 7.6, carbs: 22.8, fats: 24.0 },
  "Vegetable patties": { cal: 261.9, protein: 4.0, carbs: 21.0, fats: 17.7 },
  "Pearl millet infant food (Bajra shishu aahaar)": { cal: 362.4, protein: 12.0, carbs: 62.1, fats: 6.6 },
  "Sajina": { cal: 345.3, protein: 10.8, carbs: 66.9, fats: 3.0 },
  "Cereal mix": { cal: 120.8, protein: 3.3, carbs: 21.8, fats: 2.0 },
  "Pulse mix": { cal: 83.3, protein: 3.2, carbs: 16.0, fats: 0.5 },
  "Shishu ahar": { cal: 93.4, protein: 2.6, carbs: 17.4, fats: 1.4 },
  "Cereal pulse mix with amylase rice flour": { cal: 151.6, protein: 4.3, carbs: 27.8, fats: 2.7 },
  "Banana groundnut paste/puree": { cal: 213.2, protein: 4.3, carbs: 36.2, fats: 5.5 },
  "Rice dal porridge (Chawal dal ki khichdi/khichri)": { cal: 383.3, protein: 10.8, carbs: 65.0, fats: 8.3 },
  "Lentils and semolina porridge (Dal suji porridge/daliya)": { cal: 117.3, protein: 3.3, carbs: 23.2, fats: 1.1 },
  "Spinach khichri (Palak khichri/khichdi)": { cal: 102.2, protein: 3.4, carbs: 17.4, fats: 1.9 },
  "Vegetable mix": { cal: 174.2, protein: 4.7, carbs: 36.0, fats: 0.9 },
  "Lentils and wheat porridge (Dal wheat porridge/daliya )": { cal: 52.5, protein: 2.7, carbs: 8.4, fats: 0.9 },
  "Maize porridge": { cal: 89.6, protein: 2.1, carbs: 15.6, fats: 1.9 },
  "Spinach peanut burfi (Palak aur mungfali ki burfi)": { cal: 105.4, protein: 3.4, carbs: 13.6, fats: 4.4 },
  "Split bengal gram burfi/fudge (Channa dal burfi)": { cal: 287.4, protein: 4.6, carbs: 54.6, fats: 7.1 },
  "Chickpea flour cookies (Sweet besan rounds/cookies)": { cal: 207.0, protein: 4.3, carbs: 39.6, fats: 3.4 },
  "Pearl millet mathri (Bajra mathri)": { cal: 785.1, protein: 1.8, carbs: 7.4, fats: 83.1 },
  "Sesame biscuit (Til ke biscuit)": { cal: 424.0, protein: 8.3, carbs: 53.6, fats: 19.3 },
  "Fermented bengal gram vada (Khameerikrit/Ufna hua channa dal ka vada)": { cal: 657.6, protein: 4.1, carbs: 8.7, fats: 67.2 },
  "Poshtik namak paras": { cal: 613.4, protein: 6.5, carbs: 19.5, fats: 56.6 },
  "Soya chikki": { cal: 423.7, protein: 7.2, carbs: 62.9, fats: 15.5 },
  "Besan bathua chilla/cheela": { cal: 373.8, protein: 11.5, carbs: 40.6, fats: 18.6 },
  "Wheat flour and nuts ladoos (Atta nuts ladoos)": { cal: 391.9, protein: 9.5, carbs: 44.3, fats: 19.2 },
  "Gram flour and semolina dhokla (Besan suji dhokla)": { cal: 198.9, protein: 8.5, carbs: 25.9, fats: 7.1 },
  "Atta dal burfi": { cal: 298.8, protein: 6.7, carbs: 40.6, fats: 12.5 },
  "Soya roti": { cal: 284.0, protein: 9.2, carbs: 40.0, fats: 9.2 },
  "Poshtik khichdi/khichri": { cal: 93.4, protein: 3.0, carbs: 15.6, fats: 1.9 },
  "Namkeen daliya": { cal: 295.1, protein: 8.3, carbs: 49.3, fats: 8.0 },
  "Sprouts upma": { cal: 316.2, protein: 9.5, carbs: 45.0, fats: 10.4 },
  "Semolina idli (Suji/Rava idli)": { cal: 206.4, protein: 9.3, carbs: 33.7, fats: 3.5 },
  "Poshtik chilla/cheela": { cal: 159.5, protein: 4.8, carbs: 27.5, fats: 3.0 },
  "Stuffed bittergourd (dry) (Bharwa karela)": { cal: 217.6, protein: 1.3, carbs: 2.5, fats: 22.4 },
  "Cauliflower potato canjee": { cal: 16.8, protein: 0.6, carbs: 2.6, fats: 0.4 },
  "Creamed spinach": { cal: 96.9, protein: 5.2, carbs: 4.4, fats: 6.4 },
  "Mango milkshake with ice cream (Aam milkshake ice cream ke saath)": { cal: 68.4, protein: 1.9, carbs: 9.2, fats: 2.8 },
  "Pineapple milkshake with ice cream (Ananas milkshake ice cream ke saath)": { cal: 68.5, protein: 1.9, carbs: 9.3, fats: 2.8 },
  "Orange milkshake with ice cream (Narangi milkshake ice cream ke saath)": { cal: 67.8, protein: 1.9, carbs: 9.1, fats: 2.7 },
  "Woodapple juice (Bel ka sharbat)": { cal: 34.2, protein: 0.6, carbs: 6.5, fats: 0.7 },
  "Sattu drink": { cal: 23.4, protein: 0.6, carbs: 5.2, fats: 0.1 },
  "Apple and honey sorbet (Seb aur shehad ka sharbat)": { cal: 121.3, protein: 0.2, carbs: 30.7, fats: 0.3 },
  "Thandai": { cal: 101.2, protein: 3.6, carbs: 9.1, fats: 5.9 },
  "Cucumber sharbat (Kheere ka sharbat)": { cal: 27.3, protein: 0.3, carbs: 6.6, fats: 0.1 },
  "Apple oats chia seed smoothie": { cal: 85.6, protein: 3.5, carbs: 13.1, fats: 2.5 },
  "Nannari sharbat": { cal: 88.8, protein: 0.0, carbs: 23.6, fats: 0.0 },
  "Semolina milk drink (Thari kanji)": { cal: 44.2, protein: 1.0, carbs: 6.9, fats: 1.4 },
  "Saffron milk (Kesariya doodh)": { cal: 102.2, protein: 3.2, carbs: 12.6, fats: 4.6 },
  "Black rice kheer (Chak-hao kheer)": { cal: 147.9, protein: 4.4, carbs: 22.9, fats: 4.9 },
  "Coconut kheer (Nariyal ki kheer)": { cal: 162.6, protein: 3.4, carbs: 14.4, fats: 10.5 },
  "Apple sago payasam (Seb aur sabudana ki kheer)": { cal: 136.5, protein: 3.1, carbs: 14.4, fats: 7.7 },
  "Kesari bath": { cal: 244.6, protein: 2.4, carbs: 31.4, fats: 12.6 },
  "Putharekulu": { cal: 318.3, protein: 3.7, carbs: 59.6, fats: 7.6 },
  "Mango malpua": { cal: 334.6, protein: 1.6, carbs: 12.8, fats: 30.7 },
  "Mango vanilla custard": { cal: 147.6, protein: 3.4, carbs: 18.4, fats: 7.0 },
  "Kiwi granola pudding": { cal: 281.0, protein: 5.6, carbs: 32.3, fats: 15.4 },
  "Oats burfi": { cal: 425.2, protein: 8.9, carbs: 62.5, fats: 17.3 },
  "Lotus seed halwa (Kamal gattay ka halwa)": { cal: 370.5, protein: 7.8, carbs: 39.6, fats: 20.7 },
  "Amaranth ladoo (Rajgira ladoo)": { cal: 454.1, protein: 10.1, carbs: 51.3, fats: 22.7 },
  "Chhena poda": { cal: 344.6, protein: 13.7, carbs: 33.6, fats: 17.9 },
  "Sweet couscous dessert": { cal: 196.2, protein: 3.8, carbs: 29.7, fats: 7.7 },
  "Sweetened yogurt (Shrikhand)": { cal: 107.2, protein: 5.3, carbs: 16.0, fats: 2.9 },
  "Thickened sweetened milk (Rabri)": { cal: 102.8, protein: 3.5, carbs: 10.5, fats: 5.3 },
  "Gram flour halwa (Besan halwa)": { cal: 276.8, protein: 5.9, carbs: 25.8, fats: 17.3 },
  "Prawn sandwich": { cal: 169.6, protein: 10.4, carbs: 11.9, fats: 9.3 },
  "Watercress sandwich": { cal: 229.4, protein: 5.2, carbs: 28.0, fats: 11.5 },
  "Fish sandwich": { cal: 150.2, protein: 4.7, carbs: 10.1, fats: 10.4 },
  "Kidney bean sandwich with cottage cheese": { cal: 176.6, protein: 9.8, carbs: 18.9, fats: 6.8 },
  "Finger millet biscuit (Ragi biscuit)": { cal: 458.6, protein: 4.0, carbs: 52.7, fats: 25.8 },
  "Buttermilk biscuit": { cal: 322.5, protein: 5.8, carbs: 34.9, fats: 17.5 },
  "Lemon cookies": { cal: 394.5, protein: 5.6, carbs: 42.2, fats: 23.0 },
  "Sweet potato biscuit (Shakarkand ke biscuit)": { cal: 296.4, protein: 5.1, carbs: 38.1, fats: 13.3 },
  "Raspberry shortbread cookies": { cal: 441.1, protein: 3.0, carbs: 61.2, fats: 21.3 },
  "Pumpkin cookies": { cal: 218.4, protein: 2.5, carbs: 44.7, fats: 3.9 },
  "Greenpea cookies": { cal: 159.4, protein: 6.5, carbs: 23.1, fats: 4.2 },
  "Sunflower cookies": { cal: 520.6, protein: 9.5, carbs: 40.1, fats: 36.3 },
  "Cardamom cookies (Elaichi cookies)": { cal: 400.5, protein: 5.1, carbs: 54.0, fats: 19.1 },
  "Hazelnut cookies": { cal: 493.3, protein: 6.2, carbs: 39.4, fats: 35.0 },
  "Milk cookies": { cal: 459.4, protein: 10.5, carbs: 48.4, fats: 25.0 },
  "Cranberry cookies": { cal: 272.5, protein: 3.9, carbs: 36.4, fats: 12.7 },
  "Olive biscuit": { cal: 438.3, protein: 3.2, carbs: 55.0, fats: 23.7 },
  "Tutti fruitti biscuit": { cal: 420.8, protein: 5.2, carbs: 53.1, fats: 17.9 },
  "Peach blueberry preserves": { cal: 177.4, protein: 0.5, carbs: 45.8, fats: 0.2 },
  "Pear preserves (Naashpati ka murabba)": { cal: 101.2, protein: 0.3, carbs: 25.7, fats: 0.2 },
  "Starfruit preserves": { cal: 128.9, protein: 0.2, carbs: 33.6, fats: 0.1 },
  "Gooseberry pickle (Amla ka achaar)": { cal: 278.6, protein: 1.5, carbs: 7.6, fats: 27.6 },
  "Lotus stem pickle (Kamal kakdi ka achar)": { cal: 102.7, protein: 1.4, carbs: 20.1, fats: 1.6 },
  "Date pickle (Khajoor ka achaar)": { cal: 182.3, protein: 1.7, carbs: 34.7, fats: 4.2 },
  "Garlic pickle (Lahasun ka achar)": { cal: 413.6, protein: 3.7, carbs: 9.8, fats: 39.9 },
  "Fermented bamboo shoot pickle (Mesu pickle)": { cal: 59.8, protein: 1.6, carbs: 1.7, fats: 5.6 },
  "Sweet peach pickle (Aadoo ka achaar)": { cal: 144.6, protein: 0.5, carbs: 37.0, fats: 0.2 },
  "Pickled mustard greens": { cal: 13.1, protein: 1.5, carbs: 1.1, fats: 0.2 },
  "Small onion pickle": { cal: 16.9, protein: 1.6, carbs: 2.8, fats: 0.6 },
  "Green tomato pickle (Haray tamatar ka achaar)": { cal: 193.3, protein: 1.2, carbs: 2.9, fats: 19.7 },
  "Pickled cabbage": { cal: 13.7, protein: 0.4, carbs: 2.6, fats: 0.1 },
  "Coconut pickle (Nariyal ka aachar)": { cal: 517.3, protein: 3.0, carbs: 11.5, fats: 51.7 },
  "Potato pickle (Aloo ka achaar)": { cal: 369.1, protein: 2.1, carbs: 7.9, fats: 36.5 },
  "Mango murabba candy": { cal: 293.3, protein: 0.3, carbs: 77.3, fats: 0.1 },
  "Afghani chicken": { cal: 151.5, protein: 15.7, carbs: 1.9, fats: 9.1 },
  "Fish orly": { cal: 563.7, protein: 5.9, carbs: 4.3, fats: 58.2 },
  "Hariyali Fish Tikka": { cal: 150.2, protein: 14.0, carbs: 2.2, fats: 9.4 },
  "Chicken manchurian": { cal: 142.3, protein: 9.5, carbs: 6.1, fats: 12.0 },
  "Handi chicken": { cal: 166.0, protein: 12.3, carbs: 1.5, fats: 12.5 },
  "Lemon chicken": { cal: 169.8, protein: 20.2, carbs: 0.6, fats: 9.7 },
  "Lemon butter fish": { cal: 160.2, protein: 16.4, carbs: 0.8, fats: 10.3 },
  "Baked eggs in tomato sauce": { cal: 80.0, protein: 4.9, carbs: 3.8, fats: 5.2 },
  "Egg in a pepper": { cal: 128.8, protein: 12.6, carbs: 0.2, fats: 8.7 },
  "Spinach mushroom scrambled egg (Palak mushroom bhurji)": { cal: 158.8, protein: 13.3, carbs: 0.6, fats: 11.5 },
  "Corn omelette/omlet": { cal: 166.9, protein: 11.4, carbs: 1.6, fats: 12.9 },
  "Cajun chicken": { cal: 184.9, protein: 12.7, carbs: 1.9, fats: 14.0 },
  "Paaner do pyaza": { cal: 127.7, protein: 4.2, carbs: 3.4, fats: 10.9 },
  "Cabbage manchurian (Pattagobhi manchurian)": { cal: 224.3, protein: 0.6, carbs: 4.8, fats: 22.5 },
  "Gobi 65": { cal: 278.3, protein: 0.6, carbs: 3.6, fats: 29.1 },
  "Paneer lababdar": { cal: 105.5, protein: 4.0, carbs: 3.4, fats: 8.5 },
  "Roasted cauliflower steak": { cal: 78.7, protein: 2.0, carbs: 2.0, fats: 6.7 },
  "Sauteed radishes with green beans": { cal: 94.3, protein: 2.4, carbs: 6.0, fats: 6.6 },
  "Garlic chutney/Poondu chutney (Lahasun ki chutney)": { cal: 255.5, protein: 3.3, carbs: 20.4, fats: 17.6 },
  "Schezwan chutney": { cal: 205.2, protein: 3.3, carbs: 10.8, fats: 17.7 },
  "Onion chutney (Pyaaz ki chutney/Vengaya chutney)": { cal: 143.9, protein: 3.0, carbs: 13.5, fats: 8.4 },
  "Dates chutney (Khajoor ki chutney)": { cal: 103.6, protein: 1.1, carbs: 21.7, fats: 1.1 },
  "Chicken salad": { cal: 338.2, protein: 15.3, carbs: 1.3, fats: 30.3 },
  "Macaroni salad": { cal: 262.2, protein: 5.0, carbs: 21.6, fats: 17.8 },
  "Cabbage raita (Pattagobhi raita)": { cal: 84.8, protein: 3.2, carbs: 5.2, fats: 5.8 },
  "Pomegranate raita (Anaar ka raita)": { cal: 72.6, protein: 4.0, carbs: 7.2, fats: 3.2 },
  "Onion raita (Pyaaz ka raita)": { cal: 71.6, protein: 4.9, carbs: 7.9, fats: 2.4 },
  "Green chilli raita (Hari mirch ka raita)": { cal: 77.1, protein: 5.6, carbs: 7.7, fats: 2.9 },
  "Kale salad": { cal: 177.7, protein: 4.9, carbs: 5.0, fats: 15.3 },
  "Spinach and paneer souffle": { cal: 186.2, protein: 7.6, carbs: 9.6, fats: 13.5 },
  "Masala souffle": { cal: 123.5, protein: 6.4, carbs: 8.0, fats: 7.4 },
  "Chicken and cheese souffle": { cal: 182.4, protein: 9.1, carbs: 3.5, fats: 14.7 },
  "Tamarind chutney (Chintapandu pachadi/Puli chutney)": { cal: 109.1, protein: 0.9, carbs: 25.1, fats: 0.5 },
  "Pav bhaji masala": { cal: 230.5, protein: 9.1, carbs: 29.1, fats: 11.0 },
  "Green chutney": { cal: 79.4, protein: 5.4, carbs: 10.0, fats: 1.6 },
  "Sago khitchdi/khichri (Sabudana khitchdi/khichri)": { cal: 187.2, protein: 2.7, carbs: 22.4, fats: 10.1 },
  "Gram flour chilla/cheela (Besan chilla/cheela)": { cal: 135.9, protein: 7.8, carbs: 21.0, fats: 2.9 },
  "Vegetable namkeen jave": { cal: 112.2, protein: 2.9, carbs: 19.0, fats: 2.5 },
  "Khakhra": { cal: 178.5, protein: 4.8, carbs: 27.7, fats: 5.3 },
  "Moong bean dosa (Pesarattu)": { cal: 286.0, protein: 12.3, carbs: 31.9, fats: 11.7 },
  "Methi thepla": { cal: 346.2, protein: 9.0, carbs: 41.3, fats: 15.9 },
  "Rice puttu (Ari puttu)": { cal: 82.0, protein: 1.3, carbs: 11.8, fats: 3.1 },
  "Buckwheat pancake (Khura)": { cal: 263.3, protein: 2.9, carbs: 27.3, fats: 16.4 },
  "Quinoa khichdi/khichri": { cal: 64.0, protein: 3.2, carbs: 8.8, fats: 1.6 },
  "Khakhra chaat": { cal: 358.7, protein: 4.5, carbs: 16.6, fats: 30.6 },
  "Banana appam": { cal: 469.8, protein: 1.2, carbs: 20.1, fats: 42.5 },
  "Veg manchurian": { cal: 585.6, protein: 0.9, carbs: 6.8, fats: 61.7 },
  "Pav bhaji": { cal: 96.5, protein: 2.7, carbs: 12.0, fats: 4.3 },
  "Rice murukku": { cal: 594.0, protein: 5.4, carbs: 33.3, fats: 48.2 },
  "Bhel puri": { cal: 509.9, protein: 3.5, carbs: 16.5, fats: 47.9 },
  "Semolina dhokla (Suji/Rava dhokla)": { cal: 194.9, protein: 5.4, carbs: 30.9, fats: 5.2 },
  "Spicy corn chaat": { cal: 479.8, protein: 4.6, carbs: 11.4, fats: 46.6 },
  "Jackfruit fritters (Ponsa mulik/Kathal ka pakora)": { cal: 597.8, protein: 2.3, carbs: 24.0, fats: 54.4 },
  "Banana chips (Kele ke chips)": { cal: 665.7, protein: 0.4, carbs: 7.3, fats: 70.5 },
  "Wheat cake": { cal: 314.6, protein: 4.8, carbs: 41.1, fats: 15.0 },
  "Mango cheesecake": { cal: 152.5, protein: 2.4, carbs: 20.1, fats: 7.3 },
  "Carrot cake (Gajar ka cake)": { cal: 255.6, protein: 5.6, carbs: 36.0, fats: 10.3 },
  "Semolina cake (Suji/Rava cake)": { cal: 374.1, protein: 6.6, carbs: 31.3, fats: 25.2 },
  "Finger millet cake (Ragi cake)": { cal: 279.5, protein: 4.0, carbs: 38.9, fats: 12.3 },
  "Honey cake": { cal: 333.6, protein: 3.1, carbs: 49.0, fats: 14.7 },
  "Almond cardamom cake (Badam elaichi cake)": { cal: 356.3, protein: 7.2, carbs: 34.5, fats: 21.4 },
  "Tutti frutti cake": { cal: 347.7, protein: 4.5, carbs: 52.9, fats: 12.7 },
  "Ham and Bean soup": { cal: 96.0, protein: 10.6, carbs: 4.2, fats: 4.2 },
  "Whey soup": { cal: 68.9, protein: 3.5, carbs: 6.3, fats: 3.3 },
  "Bottle gourd soup (Ghiya/Lauki soup)": { cal: 23.0, protein: 0.5, carbs: 1.2, fats: 1.8 },
  "Baked potato soup": { cal: 147.1, protein: 5.7, carbs: 5.9, fats: 11.2 },
  "Pumpkin soup": { cal: 40.0, protein: 0.5, carbs: 2.1, fats: 3.2 },
  "Sweet corn soup": { cal: 32.2, protein: 1.0, carbs: 3.6, fats: 1.6 },
  "Paneer soup": { cal: 47.9, protein: 3.2, carbs: 2.4, fats: 2.8 },
  "Curried Cauliflower soup": { cal: 37.3, protein: 6.7, carbs: 3.1, fats: 9.8 },
  "Millet soup": { cal: 56.0, protein: 11.3, carbs: 8.2, fats: 12.6 },
  "Lemon coriander soup": { cal: 108.1, protein: 2.3, carbs: 10.3, fats: 6.3 },
  "Garlic soup": { cal: 194.9, protein: 2.4, carbs: 7.0, fats: 17.6 },
  "Dal makhani": { cal: 74.0, protein: 3.3, carbs: 8.0, fats: 3.1 },
  "Dalma": { cal: 118.9, protein: 4.9, carbs: 15.0, fats: 4.6 },
  "Split bengal gram dal (Channa dal)": { cal: 99.7, protein: 4.2, carbs: 10.0, fats: 4.6 },
  "Horsegram dal (Kulthi dal)": { cal: 55.6, protein: 2.9, carbs: 8.2, fats: 1.1 },
  "Panchmel dal": { cal: 111.2, protein: 4.6, carbs: 10.7, fats: 5.4 },
  "Dal dhokli": { cal: 68.7, protein: 3.0, carbs: 8.5, fats: 2.5 },
  "Gujarati handvo": { cal: 207.1, protein: 8.2, carbs: 31.9, fats: 4.8 },
  "Sev (Omapodi/Karapusa)": { cal: 609.1, protein: 5.1, carbs: 12.9, fats: 60.1 },
  "Papdi": { cal: 709.0, protein: 1.8, carbs: 12.9, fats: 72.1 },
  "Jowar dosa": { cal: 294.3, protein: 8.5, carbs: 40.5, fats: 10.3 },
  "Bread roll": { cal: 435.5, protein: 2.9, carbs: 16.1, fats: 40.2 },
  "Soya seekh kebab": { cal: 115.0, protein: 5.4, carbs: 10.0, fats: 5.9 },
  "Classic seasoned black beans": { cal: 28.8, protein: 8.0, carbs: 7.7, fats: 8.3 },
  "Maa chaane ki dal": { cal: 344.7, protein: 19.8, carbs: 43.1, fats: 9.5 },
  "Garlic chickpea soup (Lahasun aur chane ka shoraba)": { cal: 89.5, protein: 4.4, carbs: 13.9, fats: 2.0 },
  "White sauce (thin)": { cal: 115.2, protein: 3.3, carbs: 6.6, fats: 8.4 },
  "White sauce (medium)": { cal: 151.3, protein: 3.4, carbs: 8.0, fats: 11.8 },
  "White sauce (thick)": { cal: 209.7, protein: 3.4, carbs: 10.2, fats: 17.2 },
  "Cheese sauce": { cal: 194.8, protein: 7.7, carbs: 7.1, fats: 15.1 },
  "Egg sauce": { cal: 146.9, protein: 6.0, carbs: 5.9, fats: 11.1 },
  "Mushroom sauce": { cal: 137.6, protein: 3.4, carbs: 7.3, fats: 10.5 },
  "Mustard sauce": { cal: 158.6, protein: 4.0, carbs: 8.3, fats: 12.2 },
  "Brown sauce": { cal: 109.2, protein: 11.9, carbs: 5.4, fats: 23.7 },
  "Classic italian pasta": { cal: 42.1, protein: 0.6, carbs: 4.4, fats: 2.5 },
  "Pasta spinach sauce": { cal: 85.5, protein: 1.8, carbs: 1.8, fats: 7.9 },
  "Pasta cheese sauce": { cal: 149.3, protein: 4.3, carbs: 9.0, fats: 10.8 },
  "Mayonnaise": { cal: 774.9, protein: 1.9, carbs: 1.6, fats: 84.5 },
  "Low calorie quick mayonnaise": { cal: 242.9, protein: 1.4, carbs: 4.7, fats: 24.4 },
  "Thousand island dressing": { cal: 407.9, protein: 1.4, carbs: 4.5, fats: 42.9 },
  "Curd dip": { cal: 80.0, protein: 5.0, carbs: 7.9, fats: 3.4 },
  "Short crust pastry": { cal: 422.1, protein: 6.1, carbs: 44.7, fats: 24.0 },
  "Choux pastry": { cal: 222.4, protein: 5.6, carbs: 16.2, fats: 15.0 },
  "Flaky pastry": { cal: 443.9, protein: 4.7, carbs: 33.6, fats: 32.0 },
  "Sponge cake": { cal: 253.8, protein: 9.2, carbs: 44.6, fats: 4.7 },
  "Glace icing": { cal: 323.5, protein: 0.0, carbs: 86.3, fats: 0.0 },
  "Royal icing": { cal: 332.6, protein: 1.7, carbs: 86.5, fats: 0.0 },
  "American frosting": { cal: 257.6, protein: 1.1, carbs: 67.5, fats: 0.0 },
  "Gum icing": { cal: 223.1, protein: 5.9, carbs: 53.2, fats: 0.0 },
  "Channa murmura premix": { cal: 339.1, protein: 10.6, carbs: 72.6, fats: 3.3 },
  "Cracked wheat and green gram dal premix (Dalia moong dal premix)": { cal: 362.2, protein: 15.9, carbs: 64.7, fats: 5.1 },
  "Rice flakes and roasted channa": { cal: 333.4, protein: 10.6, carbs: 71.9, fats: 2.9 },
  "Spinach soup in milk": { cal: 56.7, protein: 2.9, carbs: 4.0, fats: 3.2 },
  "Vegetable soup": { cal: 55.2, protein: 2.2, carbs: 7.6, fats: 1.6 },
  "Mashed banana with milk": { cal: 95.4, protein: 2.5, carbs: 14.6, fats: 3.0 },
  "Poha with curd (Poha aur dahi)": { cal: 173.3, protein: 6.0, carbs: 26.7, fats: 4.7 },
  "Potato with curd": { cal: 73.2, protein: 3.2, carbs: 12.0, fats: 1.3 },
  "Sweet wheat porridge (Sweet dalia)": { cal: 140.7, protein: 5.1, carbs: 23.8, fats: 2.8 },
  "Vegetable khichdi/khichri": { cal: 143.2, protein: 5.6, carbs: 19.6, fats: 4.5 },
  "Moong dal mixture": { cal: 158.8, protein: 4.6, carbs: 33.9, fats: 1.0 },
  "Cracked wheat khichri/khichdi (Dalia khichri/khichdi)": { cal: 167.5, protein: 7.6, carbs: 22.3, fats: 5.5 },
  "Stewed apple": { cal: 91.9, protein: 0.2, carbs: 22.5, fats: 0.4 },
  "Lemon squash (Nimbu ka squash)": { cal: 184.6, protein: 0.2, carbs: 48.9, fats: 0.1 },
  "Orange squash (Santre ka squash)": { cal: 193.3, protein: 0.2, carbs: 50.9, fats: 0.0 },
  "Lichi squash": { cal: 198.3, protein: 0.3, carbs: 52.0, fats: 0.1 },
  "Mango squash (Aam ka squash)": { cal: 194.7, protein: 0.2, carbs: 51.0, fats: 0.2 },
  "Pineapple squash (Ananas ka squash)": { cal: 195.0, protein: 0.2, carbs: 51.3, fats: 0.0 },
  "Lemon and ginger squash (Nimbu aur adrak ka squash)": { cal: 170.3, protein: 0.5, carbs: 44.1, fats: 0.2 },
  "Apple jam (Seb ka murabba)": { cal: 188.8, protein: 0.1, carbs: 48.6, fats: 0.3 },
  "Plum jam (Aloo bukhara jam)": { cal: 178.9, protein: 0.3, carbs: 46.2, fats: 0.2 },
  "Pineapple jam": { cal: 149.2, protein: 0.3, carbs: 38.3, fats: 0.2 },
  "Guava jelly (Amrood ki jelly)": { cal: 115.7, protein: 1.1, carbs: 28.2, fats: 0.2 },
  "Orange marmalade (Santray ka murabba)": { cal: 104.2, protein: 0.7, carbs: 25.9, fats: 0.1 },
  "Carrot murabba (Gajar ka murabba)": { cal: 175.2, protein: 0.3, carbs: 45.6, fats: 0.2 },
  "Gooseberry marmalade (Amla murabba)": { cal: 123.2, protein: 0.1, carbs: 32.3, fats: 0.0 },
  "Ginger candy (Adrak ki candy)": { cal: 195.7, protein: 0.7, carbs: 50.4, fats: 0.3 },
  "Mango pickle (Aam ka achaar)": { cal: 192.1, protein: 1.6, carbs: 8.1, fats: 17.9 },
  "Mixed vegetable pickle (Sabziyoon ka achaar)": { cal: 211.2, protein: 1.9, carbs: 7.5, fats: 19.7 },
  "Sweet lemon pickle (Neembu ka meetha achaar)": { cal: 69.5, protein: 1.2, carbs: 16.9, fats: 0.2 },
  "Plum chutney (Aloo bukhara ki chutney)": { cal: 177.1, protein: 0.5, carbs: 45.0, fats: 0.3 },
  "Raw mango chutney (Kachhe aam/Kairi ki chutney)": { cal: 193.1, protein: 0.5, carbs: 49.9, fats: 0.2 },
  "Tomato sauce": { cal: 34.3, protein: 0.8, carbs: 7.2, fats: 0.3 },
  "Tomato puree": { cal: 20.6, protein: 0.8, carbs: 3.7, fats: 0.2 },
  "Garam masala": { cal: 254.2, protein: 9.9, carbs: 26.2, fats: 11.0 },
  "Chat masala": { cal: 222.6, protein: 8.2, carbs: 23.9, fats: 9.9 },
  "Kashmiri masala": { cal: 389.0, protein: 8.3, carbs: 23.2, fats: 31.0 },
  "Rasam powder (Rasam masala)": { cal: 268.0, protein: 12.0, carbs: 25.2, fats: 11.8 },
  "Sambar powder (Sambar masala)": { cal: 297.5, protein: 12.5, carbs: 23.4, fats: 15.6 },
  "Tartare sauce": { cal: 610.9, protein: 1.4, carbs: 3.0, fats: 66.1 },
  "Barbeque sauce": { cal: 121.9, protein: 1.0, carbs: 20.5, fats: 4.5 },
  "Bread sauce": { cal: 111.0, protein: 3.5, carbs: 8.7, fats: 7.1 },
  "Green chilli sauce": { cal: 46.1, protein: 1.2, carbs: 7.4, fats: 0.3 },
  "Home made plain noodles": { cal: 238.8, protein: 6.2, carbs: 44.5, fats: 3.6 },
  "Dal moong": { cal: 43.7, protein: 2.2, carbs: 4.9, fats: 1.6 },
  "Cumin seeds baghar (Jeera baghar/tadka)": { cal: 736.8, protein: 3.3, carbs: 5.2, fats: 78.8 },
  "Onion tomato baghar (Pyaaz tamatar ka tadka)": { cal: 137.5, protein: 1.3, carbs: 6.2, fats: 12.0 },
  "Mustard seeds baghar (Mustard seed tadka)": { cal: 552.6, protein: 4.7, carbs: 10.4, fats: 54.3 },
  "Hot cherry sauce": { cal: 252.7, protein: 0.1, carbs: 67.9, fats: 0.1 },
  "Apple jelly (Seb ki jelly)": { cal: 152.1, protein: 0.1, carbs: 39.4, fats: 0.2 },
  "Marmalade (Murabba)": { cal: 143.8, protein: 0.2, carbs: 37.6, fats: 0.0 },
  "Plum squash (Aloo bukhara squash)": { cal: 211.2, protein: 0.2, carbs: 55.5, fats: 0.1 },
  "Lemon green chilli pickle (Nimboo aur hari mirch ka achaar)": { cal: 14.1, protein: 0.9, carbs: 2.1, fats: 0.2 },
  "Brinjal pickle (Baingan ka achaar)": { cal: 139.0, protein: 2.2, carbs: 4.2, fats: 13.0 },
  "Sweet and sour tomato pickle (Khatta meetha tamatar ka achaar)": { cal: 60.9, protein: 1.3, carbs: 6.6, fats: 3.2 },
  "Jhatpat achar with carrot (Jhatpat achaar gajar ke saath)": { cal: 91.2, protein: 2.0, carbs: 6.3, fats: 6.5 },
  "Tomato chutney (Tamatar ki chutney)": { cal: 176.1, protein: 1.0, carbs: 31.8, fats: 6.0 },
  "Tomato ketchup": { cal: 33.1, protein: 0.9, carbs: 6.5, fats: 0.3 },
  "Bengal 5 Spice Blend (Panch Phoran)": { cal: 289.8, protein: 18.3, carbs: 20.0, fats: 22.2 },
};

const SUGGESTIONS = {
  protein: [
    { name: "Chicken Breast", note: "31g protein/100g" },
    { name: "Eggs",           note: "13g protein/100g" },
    { name: "Paneer",         note: "18g protein/100g" },
    { name: "Greek Yogurt",   note: "10g protein/100g" },
    { name: "Whey Protein",   note: "75g protein/100g" },
  ],
  carbs: [
    { name: "White Rice (cooked)", note: "28g carbs/100g" },
    { name: "Banana",              note: "23g carbs/100g" },
    { name: "Oats",                note: "66g carbs/100g" },
    { name: "Sweet Potato",        note: "20g carbs/100g" },
  ],
  fats: [
    { name: "Almonds",       note: "50g fats/100g" },
    { name: "Peanut Butter", note: "50g fats/100g" },
    { name: "Avocado",       note: "15g fats/100g" },
    { name: "Walnuts",       note: "65g fats/100g" },
  ],
};

// ── STATE ──
let state = {
  date: today(),
  goal: null,
  meals: [],
  totals: { calories: 0, protein: 0, carbs: 0, fats: 0 },
};

let editingIndex = null;

function today() {
  return new Date().toISOString().slice(0, 10);
}

// ── STORAGE ──
function loadState() {
  try {
    const raw = localStorage.getItem('nutritrack_v2');
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.date !== today()) {
      state.goal  = saved.goal;
      state.date  = today();
      state.meals  = [];
      state.totals = { calories: 0, protein: 0, carbs: 0, fats: 0 };
      saveState();
    } else {
      state = saved;
    }
  } catch(e) { /* corrupted storage — start fresh */ }
}

function saveState() {
  try { localStorage.setItem('nutritrack_v2', JSON.stringify(state)); } catch(e) {}
}

// ── INIT ──
function init() {
  loadState();

  document.getElementById('dateBadge').textContent =
    new Date().toLocaleDateString('en-US', { weekday:'short', month:'short', day:'numeric' });

  const dl = document.getElementById('foodSuggestions');
  Object.keys(FOODS).sort().forEach(name => {
    const opt = document.createElement('option');
    opt.value = name;
    dl.appendChild(opt);
  });

  render();
}

// ── GOAL ──
function saveGoal() {
  const cal  = parseFloat(document.getElementById('goalCal').value);
  const prot = parseFloat(document.getElementById('goalProtein').value) || 0;
  const carb = parseFloat(document.getElementById('goalCarbs').value)   || 0;
  const fat  = parseFloat(document.getElementById('goalFats').value)    || 0;

  if (!cal || cal <= 0) { showToast('Please enter a valid calorie goal'); return; }

  state.goal = { calories: cal, protein: prot, carbs: carb, fats: fat };
  saveState();
  render();
}

function editGoal() {
  if (!state.goal) return;
  document.getElementById('goalCal').value     = state.goal.calories;
  document.getElementById('goalProtein').value = state.goal.protein;
  document.getElementById('goalCarbs').value   = state.goal.carbs;
  document.getElementById('goalFats').value    = state.goal.fats;
  document.getElementById('goal-setup').classList.remove('hidden');
  document.getElementById('dashboard').classList.add('hidden');
}

// ── ADD MEAL ──
function onFoodInput() {
  const name  = document.getElementById('foodInput').value.trim();
  const qty   = parseFloat(document.getElementById('qtyInput').value) || 100;
  const food  = FOODS[name];
  const prev  = document.getElementById('foodPreview');
  if (!food) { prev.classList.remove('active'); return; }
  const f = qty / 100;
  document.getElementById('prevCal').textContent     = Math.round(food.cal * f);
  document.getElementById('prevProtein').textContent = (food.protein * f).toFixed(1);
  document.getElementById('prevCarbs').textContent   = (food.carbs * f).toFixed(1);
  document.getElementById('prevFats').textContent    = (food.fats * f).toFixed(1);
  prev.classList.add('active');
}

function addMeal() {
  if (!state.goal) { showToast('Set your daily goal first!'); return; }

  const name = document.getElementById('foodInput').value.trim();
  const qty  = parseFloat(document.getElementById('qtyInput').value);

  if (!name)        { showToast('Please enter a food name'); return; }
  if (!qty || qty <= 0) { showToast('Please enter a valid quantity'); return; }

  let cal, protein, carbs, fats;
  const food = FOODS[name];

  if (food) {
    const f = qty / 100;
    cal     = Math.round(food.cal * f);
    protein = parseFloat((food.protein * f).toFixed(1));
    carbs   = parseFloat((food.carbs * f).toFixed(1));
    fats    = parseFloat((food.fats * f).toFixed(1));
  } else {
    cal = protein = carbs = fats = 0;
    showToast('"' + name + '" not in DB — macros set to 0');
  }

  state.meals.push({ foodName: name, quantity: qty, calories: cal, protein, carbs, fats });
  recalcTotals();
  saveState();
  render();

  document.getElementById('foodInput').value = '';
  document.getElementById('qtyInput').value  = '';
  document.getElementById('foodPreview').classList.remove('active');
  if (food) showToast('Added ' + name + ' (' + qty + 'g)');

  // Record time of meal for meal-reminder scheduling
  recordMealTime();
  // Reschedule notifications (goal proximity may have changed)
  scheduleNotifications();
}

function recalcTotals() {
  state.totals = state.meals.reduce((acc, m) => {
    acc.calories += m.calories;
    acc.protein  += m.protein;
    acc.carbs    += m.carbs;
    acc.fats     += m.fats;
    return acc;
  }, { calories: 0, protein: 0, carbs: 0, fats: 0 });
}

// ── DELETE / EDIT ──
function deleteMeal(i) {
  state.meals.splice(i, 1);
  recalcTotals();
  saveState();
  render();
  showToast('Meal removed');
}

function openEdit(i) {
  editingIndex = i;
  const m = state.meals[i];
  document.getElementById('editFoodName').value = m.foodName;
  document.getElementById('editQty').value      = m.quantity;
  document.getElementById('editModal').classList.remove('hidden');
}

function saveEdit() {
  const qty = parseFloat(document.getElementById('editQty').value);
  if (!qty || qty <= 0) { showToast('Invalid quantity'); return; }
  const m    = state.meals[editingIndex];
  const food = FOODS[m.foodName];
  m.quantity = qty;
  if (food) {
    const f    = qty / 100;
    m.calories = Math.round(food.cal * f);
    m.protein  = parseFloat((food.protein * f).toFixed(1));
    m.carbs    = parseFloat((food.carbs * f).toFixed(1));
    m.fats     = parseFloat((food.fats * f).toFixed(1));
  }
  recalcTotals();
  saveState();
  render();
  closeModal();
  showToast('Meal updated');
}

function closeModal() {
  document.getElementById('editModal').classList.add('hidden');
  editingIndex = null;
}

// ── RESET ──
function confirmReset() { document.getElementById('resetModal').classList.remove('hidden'); }
function closeResetModal() { document.getElementById('resetModal').classList.add('hidden'); }

function resetDay() {
  state.meals  = [];
  state.totals = { calories: 0, protein: 0, carbs: 0, fats: 0 };
  saveState();
  render();
  closeResetModal();
  showToast('Fresh start — day reset!');
}

// ── RENDER ──
function render() {
  if (!state.goal) {
    document.getElementById('goal-setup').classList.remove('hidden');
    document.getElementById('dashboard').classList.add('hidden');
  } else {
    document.getElementById('goal-setup').classList.add('hidden');
    document.getElementById('dashboard').classList.remove('hidden');
    renderDashboard();
  }
  renderMeals();
}

function renderDashboard() {
  const g = state.goal;
  const t = state.totals;

  const calLeft = g.calories - t.calories;
  const calPct  = g.calories > 0 ? Math.min((t.calories / g.calories) * 100, 100) : 0;

  document.getElementById('calConsumed').textContent = Math.round(t.calories);
  document.getElementById('calGoalText').textContent = g.calories;
  document.getElementById('calProgress').style.width = calPct + '%';

  const badge = document.getElementById('calBadge');
  const bar   = document.getElementById('calProgress');

  if (calLeft < 0) {
    badge.textContent  = Math.abs(Math.round(calLeft)) + ' kcal over';
    badge.className    = 'cal-remaining-badge over';
    bar.className      = 'progress-fill over';
  } else {
    badge.textContent  = Math.round(calLeft) + ' kcal left';
    badge.className    = 'cal-remaining-badge under';
    bar.className      = 'progress-fill';
  }

  renderMacro('protein', t.protein, g.protein);
  renderMacro('carbs',   t.carbs,   g.carbs);
  renderMacro('fats',    t.fats,    g.fats);

  document.getElementById('legendProtein').textContent = t.protein.toFixed(1) + 'g';
  document.getElementById('legendCarbs').textContent   = t.carbs.toFixed(1)   + 'g';
  document.getElementById('legendFats').textContent    = t.fats.toFixed(1)    + 'g';

  drawChart(t.protein, t.carbs, t.fats);
  renderSuggestions(t, g);
}

function renderMacro(name, consumed, goal) {
  const pct = goal > 0 ? Math.min((consumed / goal) * 100, 100) : 0;
  document.getElementById(name + 'Consumed').innerHTML =
    Math.round(consumed) + '<span style="font-size:14px">g</span>';
  document.getElementById(name + 'GoalText').textContent = goal;
  document.getElementById(name + 'Progress').style.width = pct + '%';
}

function renderMeals() {
  const list = document.getElementById('meals-list');
  if (!state.meals.length) {
    list.innerHTML = `<div class="empty-state"><span class="empty-icon">🥗</span>No meals logged yet. Add your first meal above!</div>`;
    return;
  }
  list.innerHTML = state.meals.map((m, i) => `
    <div class="meal-item">
      <div>
        <div class="meal-name">${m.foodName} <span style="color:var(--muted);font-weight:400;font-size:12px">${m.quantity}g</span></div>
        <div class="meal-macros">
          <span class="m-cal">⚡ ${m.calories} kcal</span>
          <span class="m-p">P: ${m.protein}g</span>
          <span class="m-c">C: ${m.carbs}g</span>
          <span class="m-f">F: ${m.fats}g</span>
        </div>
      </div>
      <div class="meal-actions">
        <button class="btn btn-edit" onclick="openEdit(${i})">Edit</button>
        <button class="btn btn-danger" onclick="deleteMeal(${i})">✕</button>
      </div>
    </div>`).join('');
}

function renderSuggestions(t, g) {
  const el = document.getElementById('suggestionList');

  if (!state.meals.length) {
    el.innerHTML = '<div style="color:var(--muted);font-size:12px;margin-top:12px;">Log meals to get personalized food suggestions.</div>';
    return;
  }

  const gaps = [];
  if (g.protein > 0 && t.protein < g.protein * 0.7) gaps.push('protein');
  if (g.carbs   > 0 && t.carbs   < g.carbs   * 0.7) gaps.push('carbs');
  if (g.fats    > 0 && t.fats    < g.fats    * 0.7) gaps.push('fats');

  if (!gaps.length) {
    el.innerHTML = '<div style="color:var(--accent);font-size:12px;margin-top:12px;">✓ Great job! You\'re on track with all your macros.</div>';
    return;
  }

  const colors = { protein: 'var(--protein-c)', carbs: 'var(--carbs-c)', fats: 'var(--fats-c)' };
  let html = '';
  gaps.forEach(macro => {
    const rem = Math.round(g[macro] - t[macro]);
    html += `<div style="font-size:10px;color:${colors[macro]};letter-spacing:1px;text-transform:uppercase;margin:8px 0 4px">${macro} — ${rem}g remaining</div>`;
    SUGGESTIONS[macro].slice(0, 2).forEach(s => {
      html += `<div class="suggest-item" onclick="quickAdd('${s.name}')"><span>${s.name}</span><span class="suggest-macro">${s.note}</span></div>`;
    });
  });
  el.innerHTML = html;
}

function quickAdd(name) {
  document.getElementById('foodInput').value = name;
  document.getElementById('qtyInput').value  = 100;
  onFoodInput();
  document.getElementById('add-meal-section').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── PIE CHART ──
function drawChart(protein, carbs, fats) {
  const canvas = document.getElementById('macroChart');
  const ctx    = canvas.getContext('2d');
  const total  = protein + carbs + fats;
  const cx = canvas.width / 2, cy = canvas.height / 2;
  const r = 72, ir = 46;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  if (total === 0) {
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = '#1e2126';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, ir, 0, Math.PI * 2);
    ctx.fillStyle = '#16181c';
    ctx.fill();
    ctx.fillStyle = '#6b7280';
    ctx.font = '11px DM Mono, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('No data', cx, cy);
    return;
  }

  const slices = [
    { value: protein, color: '#5af0c8' },
    { value: carbs,   color: '#f0b85a' },
    { value: fats,    color: '#f05a8a' },
  ];

  let startAngle = -Math.PI / 2;
  const gap = 0.04;

  slices.forEach(s => {
    if (s.value === 0) return;
    const angle = (s.value / total) * Math.PI * 2 - gap;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, startAngle, startAngle + angle);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    startAngle += angle + gap;
  });

  // Donut hole
  ctx.beginPath();
  ctx.arc(cx, cy, ir, 0, Math.PI * 2);
  ctx.fillStyle = '#16181c';
  ctx.fill();

  // Center label
  ctx.fillStyle = '#f0f0ee';
  ctx.font = 'bold 13px Syne, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(Math.round(total) + 'g', cx, cy);
}

// ── TOAST ──
let toastTimer;
function showToast(msg) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2800);
}


// ═══════════════════════════════════════════════════════════
// PWA: SERVICE WORKER REGISTRATION
// ═══════════════════════════════════════════════════════════

// We register the SW as soon as the page loads.
// After registration, the SW installs and caches files.
// On subsequent loads, the SW serves from cache = offline works.
let swRegistration = null; // We'll store the SW registration here

async function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) {
    console.warn('Service Workers not supported in this browser');
    return;
  }

  try {
    // Register sw.js — path is relative to index.html
    swRegistration = await navigator.serviceWorker.register('./sw.js', {
      scope: './'
    });
    console.log('[App] SW registered:', swRegistration.scope);

    // Listen for SW updates (new version deployed)
    swRegistration.addEventListener('updatefound', () => {
      console.log('[App] New SW version found');
    });

  } catch (err) {
    console.error('[App] SW registration failed:', err);
  }
}

// ═══════════════════════════════════════════════════════════
// NOTIFICATIONS: PERMISSION + SCHEDULING
// ═══════════════════════════════════════════════════════════

// HOW IT WORKS:
// 1. We ask the user for notification permission (one-time prompt).
// 2. We save their preferences (meal reminder, goal alert, etc.) to localStorage.
// 3. Every time a meal is added OR the app loads, we call scheduleNotifications().
// 4. scheduleNotifications() sends messages to the SW with { delayMs, title, body }.
// 5. The SW sets setTimeout and fires showNotification() when the time comes.
// 6. Because the SW runs in the background, notifications fire even if the tab is closed.

function getNotifSettings() {
  const raw = localStorage.getItem('nutritrack_notif');
  return raw ? JSON.parse(raw) : {
    mealReminder: false,
    mealReminderHrs: 4,
    goalAlert: false,
    dailySummary: false,
    dailySummaryTime: '21:00',
    water: false,
    waterIntervalHrs: 2,
    waterStart: '08:00',
    waterEnd: '22:00',
  };
}

function saveNotifSettings() {
  const settings = {
    mealReminder:       document.getElementById('toggleMealReminder').checked,
    mealReminderHrs:    parseInt(document.getElementById('mealReminderHrs').value) || 4,
    goalAlert:          document.getElementById('toggleGoalAlert').checked,
    dailySummary:       document.getElementById('toggleDailySummary').checked,
    dailySummaryTime:   document.getElementById('dailySummaryTime').value,
    water:              document.getElementById('toggleWater').checked,
    waterIntervalHrs:   parseFloat(document.getElementById('waterIntervalHrs').value) || 2,
    waterStart:         document.getElementById('waterStart').value,
    waterEnd:           document.getElementById('waterEnd').value,
  };
  localStorage.setItem('nutritrack_notif', JSON.stringify(settings));

  // Show/hide sub-options
  document.getElementById('mealReminderHrsWrap').style.display =
    settings.mealReminder ? 'flex' : 'none';
  document.getElementById('dailySummaryTimeWrap').style.display =
    settings.dailySummary ? 'flex' : 'none';
  document.getElementById('waterOptionsWrap').style.display =
    settings.water ? 'flex' : 'none';

  // Update slots preview
  if (settings.water) updateWaterPreview(settings);

  // Reschedule with new settings
  scheduleNotifications();
  scheduleWaterReminders(settings);
}

async function requestNotifPermission() {
  // Notification.requestPermission() shows the browser prompt.
  // It can only be called in response to a user gesture (button click).
  // Returns: 'granted' | 'denied' | 'default'
  const result = await Notification.requestPermission();
  updateNotifUI();
  if (result === 'granted') {
    showToast('Notifications enabled!');
    scheduleNotifications();
  } else {
    showToast('Notifications blocked. Enable in browser settings.');
  }
}

function updateNotifUI() {
  if (!('Notification' in window)) {
    document.getElementById('notifPermStatus').textContent =
      'Notifications not supported in this browser.';
    document.getElementById('notifControls').style.opacity = '0.4';
    document.getElementById('notifControls').style.pointerEvents = 'none';
    return;
  }

  const perm = Notification.permission;
  const statusEl  = document.getElementById('notifPermStatus');
  const requestBtn = document.getElementById('notifRequestBtn');

  if (perm === 'granted') {
    statusEl.textContent = '✓ Notifications are enabled';
    statusEl.style.color = 'var(--accent)';
    requestBtn.style.display = 'none';
    document.getElementById('notifControls').style.opacity = '1';
    document.getElementById('notifControls').style.pointerEvents = 'auto';
  } else if (perm === 'denied') {
    statusEl.textContent = '✕ Blocked — go to browser Settings → Site Settings → Notifications to allow';
    statusEl.style.color = 'var(--accent3)';
    requestBtn.style.display = 'none';
    document.getElementById('notifControls').style.opacity = '0.4';
    document.getElementById('notifControls').style.pointerEvents = 'none';
  } else {
    // 'default' — not asked yet
    statusEl.textContent = 'Permission not granted yet. Click below to enable.';
    statusEl.style.color = 'var(--muted)';
    requestBtn.style.display = 'inline-block';
    document.getElementById('notifControls').style.opacity = '0.4';
    document.getElementById('notifControls').style.pointerEvents = 'none';
  }
}

// ── WATER REMINDER SCHEDULING ──────────────────────────────

// Compute all reminder slots between start and end time at the given interval.
// Returns array of { label: "8:00 AM", delayMs: 3600000 } objects
// Generates the full daily schedule as "HH:MM" strings (stored permanently)
// Only called when user explicitly saves settings — NOT on every page load
function generateWaterSchedule(settings) {
  const [startH, startM] = settings.waterStart.split(':').map(Number);
  const [endH,   endM]   = settings.waterEnd.split(':').map(Number);
  const intervalMs = settings.waterIntervalHrs * 60 * 60 * 1000;

  const startDate = new Date(); startDate.setHours(startH, startM, 0, 0);
  const endDate   = new Date(); endDate.setHours(endH,   endM,   0, 0);

  const slots = [];
  let cursor = new Date(startDate);
  while (cursor <= endDate) {
    const hh = String(cursor.getHours()).padStart(2, '0');
    const mm = String(cursor.getMinutes()).padStart(2, '0');
    slots.push(`${hh}:${mm}`);
    cursor = new Date(cursor.getTime() + intervalMs);
  }
  return slots; // e.g. ["08:00", "10:00", "12:00", "14:00", "16:00", "18:00", "20:00", "22:00"]
}

// Reads stored HH:MM slots and sends only future ones to the SW
// Called on every page load — uses stored schedule, never regenerates
function scheduleWaterReminders() {
  if (!swRegistration || Notification.permission !== 'granted') return;
  const sw = swRegistration.active;
  if (!sw) return;

  const s = getNotifSettings();
  if (!s.water || !s.waterSlots || !s.waterSlots.length) {
    sw.postMessage({ type: 'CANCEL_WATER' });
    return;
  }

  const now = Date.now();
  const futureDelays = [];

  s.waterSlots.forEach(timeStr => {
    const [hh, mm] = timeStr.split(':').map(Number);
    const fireAt = new Date(); fireAt.setHours(hh, mm, 0, 0);
    const delayMs = fireAt - now;
    if (delayMs > 0) futureDelays.push(delayMs);
  });

  sw.postMessage({
    type: 'SCHEDULE_WATER',
    payload: { slots: futureDelays }
  });
}

function saveNotifSettings() {
  const existing = getNotifSettings(); // load previous settings first

  const waterEnabled  = document.getElementById('toggleWater').checked;
  const waterInterval = parseFloat(document.getElementById('waterIntervalHrs').value) || 2;
  const waterStart    = document.getElementById('waterStart').value;
  const waterEnd      = document.getElementById('waterEnd').value;

  // Only regenerate the water schedule if the user actually changed water settings
  // We detect a change by comparing against what was previously stored
  const waterSettingsChanged =
    waterEnabled !== existing.water ||
    waterInterval !== existing.waterIntervalHrs ||
    waterStart !== existing.waterStart ||
    waterEnd !== existing.waterEnd;

  const newWaterSlots = waterEnabled && waterSettingsChanged
    ? generateWaterSchedule({ waterStart, waterEnd, waterIntervalHrs: waterInterval })
    : existing.waterSlots || [];  // keep the old schedule untouched

  const settings = {
    mealReminder:     document.getElementById('toggleMealReminder').checked,
    mealReminderHrs:  parseInt(document.getElementById('mealReminderHrs').value) || 4,
    goalAlert:        document.getElementById('toggleGoalAlert').checked,
    dailySummary:     document.getElementById('toggleDailySummary').checked,
    dailySummaryTime: document.getElementById('dailySummaryTime').value,
    water:            waterEnabled,
    waterIntervalHrs: waterInterval,
    waterStart,
    waterEnd,
    waterSlots:       newWaterSlots,  // persisted HH:MM list, user-owned
  };

  localStorage.setItem('nutritrack_notif', JSON.stringify(settings));

  // Show/hide sub-options
  document.getElementById('mealReminderHrsWrap').style.display =
    settings.mealReminder ? 'flex' : 'none';
  document.getElementById('dailySummaryTimeWrap').style.display =
    settings.dailySummary ? 'flex' : 'none';
  document.getElementById('waterOptionsWrap').style.display =
    settings.water ? 'flex' : 'none';

  if (settings.water) updateWaterPreview(settings);

  scheduleNotifications();
  scheduleWaterReminders(); // uses stored slots, not recomputed
}

function updateWaterPreview(settings) {
  const el    = document.getElementById('waterSlotsPreview');
  const slots = settings.waterSlots || [];

  if (!slots.length) {
    el.textContent = 'No schedule saved yet.';
    return;
  }

  const now = new Date();
  const formatted = slots.map(timeStr => {
    const [hh, mm] = timeStr.split(':').map(Number);
    const t = new Date(); t.setHours(hh, mm, 0, 0);
    const isPast = t < now;
    const label  = t.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    return isPast
      ? `<span style="color:var(--muted);text-decoration:line-through">${label}</span>`
      : `<span style="color:var(--accent2)">${label}</span>`;
  });

  el.innerHTML = '⏰ Today\'s schedule: ' + formatted.join(' · ');
}

function openNotifPanel() {
  const s = getNotifSettings();
  document.getElementById('toggleMealReminder').checked  = s.mealReminder;
  document.getElementById('mealReminderHrs').value       = s.mealReminderHrs;
  document.getElementById('toggleGoalAlert').checked     = s.goalAlert;
  document.getElementById('toggleDailySummary').checked  = s.dailySummary;
  document.getElementById('dailySummaryTime').value      = s.dailySummaryTime;
  document.getElementById('toggleWater').checked         = s.water;
  document.getElementById('waterIntervalHrs').value      = s.waterIntervalHrs;
  document.getElementById('waterStart').value            = s.waterStart;
  document.getElementById('waterEnd').value              = s.waterEnd;

  document.getElementById('mealReminderHrsWrap').style.display =
    s.mealReminder ? 'flex' : 'none';
  document.getElementById('dailySummaryTimeWrap').style.display =
    s.dailySummary ? 'flex' : 'none';
  document.getElementById('waterOptionsWrap').style.display =
    s.water ? 'flex' : 'none';

  if (s.water) updateWaterPreview(s);
  renderCustomReminderList();

  updateNotifUI();
  document.getElementById('notifModal').classList.remove('hidden');
}

function closeNotifModal() {
  document.getElementById('notifModal').classList.add('hidden');
}
// ── CUSTOM REMINDERS ──────────────────────────────────────
// Stored in localStorage as an array of { id, title, body, time }
// "time" is "HH:MM" string (today). Once fired or past, they're deleted on next load.

function getCustomReminders() {
  const raw = localStorage.getItem('nutritrack_custom_reminders');
  return raw ? JSON.parse(raw) : [];
}

function saveCustomReminders(list) {
  localStorage.setItem('nutritrack_custom_reminders', JSON.stringify(list));
}

function addCustomReminder() {
  if (Notification.permission !== 'granted') {
    showToast('Enable notifications first');
    return;
  }

  const title = document.getElementById('customTitle').value.trim();
  const time  = document.getElementById('customTime').value;
  const body  = document.getElementById('customBody').value.trim();

  if (!title) { showToast('Please enter a reminder title'); return; }
  if (!time)  { showToast('Please pick a time'); return; }

  // Check the time is in the future
  const [hh, mm] = time.split(':').map(Number);
  const fireAt = new Date(); fireAt.setHours(hh, mm, 0, 0);
  if (fireAt <= new Date()) { showToast('Pick a future time'); return; }

  const reminder = {
    id:    Date.now().toString(),   // unique ID
    title,
    body:  body || title,
    time,                           // "HH:MM"
  };

  const list = getCustomReminders();
  list.push(reminder);
  saveCustomReminders(list);

  scheduleCustomReminder(reminder);
  renderCustomReminderList();

  // Clear inputs
  document.getElementById('customTitle').value = '';
  document.getElementById('customTime').value  = '';
  document.getElementById('customBody').value  = '';

  showToast('Reminder set for ' + fireAt.toLocaleTimeString('en-US', { hour:'numeric', minute:'2-digit' }));
}

function scheduleCustomReminder(reminder) {
  if (!swRegistration || Notification.permission !== 'granted') return;
  const sw = swRegistration.active;
  if (!sw) return;

  const [hh, mm] = reminder.time.split(':').map(Number);
  const fireAt = new Date(); fireAt.setHours(hh, mm, 0, 0);
  const delayMs = fireAt - Date.now();
  if (delayMs <= 0) return;  // already past

  sw.postMessage({
    type: 'SCHEDULE_CUSTOM',
    payload: { id: reminder.id, delayMs, title: reminder.title, body: reminder.body }
  });
}

function deleteCustomReminder(id) {
  // Cancel in SW
  if (swRegistration && swRegistration.active) {
    swRegistration.active.postMessage({ type: 'CANCEL_CUSTOM', payload: { id } });
  }
  // Remove from storage
  const list = getCustomReminders().filter(r => r.id !== id);
  saveCustomReminders(list);
  renderCustomReminderList();
  showToast('Reminder removed');
}

function renderCustomReminderList() {
  const el   = document.getElementById('customReminderList');
  const list = getCustomReminders();

  // Clean up past reminders
  const now     = new Date();
  const current = list.filter(r => {
    const [hh, mm] = r.time.split(':').map(Number);
    const t = new Date(); t.setHours(hh, mm, 0, 0);
    return t > now;
  });
  if (current.length !== list.length) saveCustomReminders(current);

  if (!current.length) {
    el.innerHTML = '<div style="font-size:11px;color:var(--muted)">No custom reminders set.</div>';
    return;
  }

  el.innerHTML = current.map(r => {
    const [hh, mm] = r.time.split(':').map(Number);
    const t = new Date(); t.setHours(hh, mm, 0, 0);
    const label = t.toLocaleTimeString('en-US', { hour:'numeric', minute:'2-digit' });
    return `
      <div style="display:flex;justify-content:space-between;align-items:center;
                  background:var(--bg);border:1px solid var(--border);
                  border-radius:var(--radius-sm);padding:8px 12px;font-size:12px">
        <div>
          <span style="color:var(--text)">${r.title}</span>
          <span style="color:var(--muted);margin-left:8px">@ ${label}</span>
        </div>
        <button class="btn btn-danger" onclick="deleteCustomReminder('${r.id}')">✕</button>
      </div>`;
  }).join('');
}

// Call this on app load to reschedule any reminders that were set before
function restoreCustomReminders() {
  getCustomReminders().forEach(scheduleCustomReminder);
}
// ── CORE: sends schedule messages to the service worker ───
function scheduleNotifications() {
  // Can't schedule if no SW or no permission
  if (!swRegistration || Notification.permission !== 'granted') return;

  const sw = swRegistration.active;
  if (!sw) return;

  // Cancel all existing scheduled notifications first
  sw.postMessage({ type: 'CANCEL_ALL' });

  const s = getNotifSettings();
  const now = new Date();

  // ── 1. MEAL REMINDER ────────────────────────────────────
  // Fire if no meal logged in the last N hours
  if (s.mealReminder) {
    const lastMealTime = parseInt(localStorage.getItem('nutritrack_lastMealTime') || '0');
    const msSinceLastMeal = Date.now() - lastMealTime;
    const reminderMs = s.mealReminderHrs * 60 * 60 * 1000;

    // How long until the reminder should fire?
    const delayMs = Math.max(0, reminderMs - msSinceLastMeal);

    sw.postMessage({
      type: 'SCHEDULE_REMINDER',
      payload: {
        delayMs,
        tag: 'meal-reminder',
        title: "Time to eat! 🍽️",
        body: `You haven't logged a meal in ${s.mealReminderHrs} hours. Keep tracking!`,
      }
    });
  }

  // ── 2. GOAL PROXIMITY ALERT ─────────────────────────────
  // Fire once when user is within 200 kcal of goal
  if (s.goalAlert && state.goal) {
    const remaining = state.goal.calories - state.totals.calories;
    if (remaining > 0 && remaining <= 200) {
      // Fire almost immediately (5 seconds delay)
      sw.postMessage({
        type: 'SCHEDULE_REMINDER',
        payload: {
          delayMs: 5000,
          tag: 'goal-alert',
          title: "Almost at your goal! 🎯",
          body: `Only ${Math.round(remaining)} kcal left. Choose your next meal wisely.`,
        }
      });
    }
  }

  // ── 3. DAILY SUMMARY ────────────────────────────────────
  // Fire at the user-specified time (e.g. 9:00 PM)
  if (s.dailySummary && state.goal) {
    const [hh, mm] = s.dailySummaryTime.split(':').map(Number);
    const fireAt = new Date();
    fireAt.setHours(hh, mm, 0, 0);

    // If that time has already passed today, skip (will fire tomorrow on next reload)
    if (fireAt > now) {
      const delayMs = fireAt - now;
      const consumed = Math.round(state.totals.calories);
      const goal     = state.goal.calories;
      const pct      = Math.round((consumed / goal) * 100);

      sw.postMessage({
        type: 'SCHEDULE_REMINDER',
        payload: {
          delayMs,
          tag: 'daily-summary',
          title: `Daily Summary 📊`,
          body: `${consumed} / ${goal} kcal consumed (${pct}%). ${pct >= 80 ? 'Great job today!' : 'Room for more — log remaining meals!'}`,
        }
      });
    }
  }
}

// ── Track last meal time for the meal reminder ─────────────
// We hook into addMeal() — call this after a meal is added
function recordMealTime() {
  localStorage.setItem('nutritrack_lastMealTime', Date.now().toString());
}

// ═══════════════════════════════════════════════════════════
// PATCH: hook scheduleNotifications into existing addMeal()
// ═══════════════════════════════════════════════════════════

// We wrap the original addMeal to also record meal time + reschedule
const _originalAddMeal = addMeal;
// Override addMeal defined above — after it runs, we call our extras
// (We do this by patching after the script runs via a flag in init)

// ═══════════════════════════════════════════════════════════
// BOOT
// ═══════════════════════════════════════════════════════════

async function initPWA() {
  await registerServiceWorker();
  setTimeout(() => {
    scheduleNotifications();
    scheduleWaterReminders();
    restoreCustomReminders();
  }, 1500);
}
// Run on page load
init();
initPWA();
