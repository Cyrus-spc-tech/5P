// THIS IS THE FILE YOU EDIT. Dish format: Name=Full/Half  (or Name=Price), separated by ;
const SHOP={
  whatsapp:"919086182391", phone:"9086182391",
  address:"Digiana Dashmesh Nagar, Pillar No. 49, Jammu",
  social:"Instagram: 5P_FRESH_HUB. Also on Swiggy and Zomato.",
  veg:{name:"5P Fresh Hub",tagline:"From freshness to health and happiness. Separate veg kitchen.",logo:"images/logo-veg.jpg",
    picks:[["Paneer Tikka Pizza",190,"images/pizza.jpg"],["Hakka Noodles",110,"images/noodles.jpg"],["Veg Club Sandwich",100,"images/sandwich.jpg"]]},
  nonveg:{name:"Chicken Shawarma King’s",tagline:"The royal taste of Jammu. We serve jhatka only.",logo:"images/logo-nonveg.jpg",
    picks:[["Tandoori Chicken",410,"images/tandoori.jpg"],["Butter Chicken",480,"images/curry.jpg"],["Chilly Chicken Boneless",450,"images/chilli.jpg"]]}
};
const VEG={
"Momos":"Veg Steam=70/40;Veg Fried=70/40;Veg Kurkure=130/70;Veg Chilly=140/80;Veg Jhol=130/80;Veg Malai=150/80;Veg Tandoori=120/70;Butter Veg=150/80;Paneer Steam=100/60;Paneer Fried=100/60;Paneer Kurkure=150/80;Paneer Chilly=170/90;Paneer Jhol=180/100;Paneer Malai=180/100;Paneer Tandoori=140/80;Butter Paneer=180/90",
"Snacks":"Spring Roll=80/50;Crispy Spring Roll=100/60;Crispy Paneer=150/80;Crispy Champ=110/60;Crispy Mushroom=120/70;Crispy Corn=100/60;Crispy Kaladi (5P Special)=140/70;Crispy Chilly Kaladi (5P Special)=160/80;French Fries=80/50;Golden Fry Mushroom (5P Special)=200;Chilly Crispy Lotus Stem (5P Special)=150/80;Chilly Champ=130/80;Chilly Mushroom=150/80;Chilly Paneer=200/110;Chilly Potato=100/60;Honey Chilly Potato=120/70;Garlic Mushroom=180/100;Garlic Chilly Paneer=220/110;Veg Manchurian=130/80;Veg Manchurian=150/100;Masala Papad=60;Kaladi Kulcha=60",
"Tandoori":"Malai Champ=130;Afghani Champ=110;Mugali Champ=90;Haryali Champ=80;Achari Champ=100;Stuffed Champ=130;Paneer Tikka=160;Paneer Achari Tikka=140;Paneer Afghani Tikka=180",
"Main course":"Soya Tikka Masala=160/90;Paneer Tikka Butter Masala=200/110;Paneer Butter Masala=220/120;Kadai Paneer=200/110;Shahi Paneer=220/120;Mushroom Do Pyaza=170/100;Soya Button Champ=180/100;Dal Makhani=190;Paneer Bhurji=250/150;Mushroom Butter Masala=220/120;Paneer Do Pyaza=200/110",
"Noodles & rice":"Veg Noodles=80/50;Hakka Noodles=110/60;Veg Garlic Noodles=120/70;Paneer Noodles=140/80;Paneer Garlic Noodles=160/90;Chilly Garlic Noodles=130/70;Paneer Chilly Garlic Noodles=160/90;Veg Fried Rice=100/60;Veg Garlic Rice=130/70;Paneer Fried Rice=130/70;Paneer Garlic Rice=150/80;Veg Biryani=200",
"Kathi rolls":"Chilly Paneer Roll=100;Chilly Champ Roll=80;Crispy Paneer Roll=100;Crispy Champ Roll=80;Crispy Mushroom Roll=80;Chilly Mushroom Roll=100;Mix Veg Roll=80;Chilly Potato Roll=70;Veg Chilly Garlic Noodles=80;Crispy Kaladi Roll=100",
"Pizza & burger":"Cheese Pizza=110;Margherita Pizza=130;Capsicum & Onion Pizza=140;All Veg Pizza=160;Italian Pizza=170;Paneer Tikka Pizza=190;Chilly Paneer Pizza=200;Mushroom Olive Pizza=180;Veg Burger=60;Veg Cheese Burger=90;Paneer Spicy Burger=100",
"Pasta":"White Sauce Pasta=160;Red Sauce Pasta=180;Spaghetti Pasta=180",
"Sandwich & salad":"Veg Sandwich=80;Veg Cheese Sandwich=90;Veg Club Sandwich=100;Paneer Tikka Sandwich=130;Veg Smooky Sandwich=150;Veg Smooky Salad=120;Protein Salad=150",
"Soup":"Mix Veg Soup=70;Manchow Soup=90;Hot N Sour Soup=90;Lemon Coriander Soup=100;Veg Thupka=150",
"Naan & rice":"Plain Naan=30;Butter Naan=40;Rumali Roti=40;Plain Rice=80;Jeera Rice=100",
"Drinks":"Masala Chai=40;Coffee=60;Kashmiri Kahwa=60;Badam Milk=60;Kesar Milk=80;Green Tea=50;Blue Tea=60;Cold Coffee with Ice Cream=100;Mojito=80",
"Shakes":"Banana=60;Strawberry=80;Butter Scotch=80;Date Khajoor=100;Biscoff=90;Pineapple=80;Kiwi=80;Healthy=120;Oreo=80;Mango=80;Blueberry=90",
"Juices":"Mix Juice=60;Apple Juice=70;Mosami Juice=80;Pineapple Juice=80;5P Special Juice (Sarbloh Bata)=120;5P Special in Glass=100",
"Combo & dessert":"French Fries + Mojito=120;Kaju Pista Gulab Jamun (2 pcs)=70"};
const NONVEG={
"Momos":"Chicken Steam=110/60;Chicken Fried=120/70;Chicken Kurkure=160/90;Chicken Chilly=170/90;Butter Chicken=200/110;Chicken Tandoori=160/90;Chicken Afghani=190/100;Chicken Maha=190/100;Chicken Jhol=180/100;Rara Chicken=200/100;Chicken Manchurian=160/80",
"Shawarma":"Chicken Shawarma=200",
"Snacks":"Jeera Chicken=400/220;Chicken KFC=400/220;Chicken Pakora=380/200;Chicken Lollipop (6 pcs)=200;KFC Chicken Lollipop (6 pcs)=240;Crispy Chicken Wings (8 pcs)=150;Chilly Chicken Boneless=450/230;Chilly Chicken with Bone=400/220;Chicken Chat=230;Garlic Chicken=450/250;Chicken Manchurian=220/130;Lemon Chicken (snack)=380/200;Honey Chilly Chicken=350/180;Steam Chicken=380/200;Pota Kaleji=200",
"Tandoori":"Chicken Tikka=220;Chicken Malai Tikka=240;Chicken Lemon Tikka=190;Lasoni Chicken Tikka=230;Tandoori Chicken=410/220;Afghani Chicken=450/230;Chicken Seekh Kabab=200",
"Main course":"Rara Chicken=500/260;Butter Chicken=480/250;Kadai Chicken=450/230;Chicken Masala=450/230;Lemon Chicken=500/250;Chicken Curry=450/230;Tawa Chicken=440/230;Murgh Tikka Masala=500/260;Chicken Thali (rice, 2 roti, salad, 2 pc curry)=250",
"Noodles & rice":"Chicken Fried Rice=180/100;Chicken Garlic Rice=190/110;Double Egg Rice=130/80;Chicken Biryani=220;Chicken Noodles=160/90;Egg Noodles=110/70",
"Burgers & rolls":"Chicken Burger=140;Double Chicken Burger=170;Chicken Tikka Burger=150;Chicken Cheese Burger=150;Egg Roll=80;Double Egg Roll=90;Chilly Chicken Roll=130;Chicken Malai Roll=150;Chicken Tikka Roll=140;Butter Chicken Roll=160;Chicken Roll=110;Crispy Chicken Roll=130",
"Pizza":"Chicken Pizza=180;Chilly Chicken Pizza=200;Chicken Malai Tikka Pizza=220;Chicken Tikka Pizza=210;All Non Veg Pizza=250",
"Sandwich & salad":"Chicken Sandwich=130;Chicken Cheese Sandwich=150;Chicken Tikka Sandwich=180;Chicken Smooky Sandwich=210;Grilled Chicken Salad=230;Smooky Chicken Salad=250",
"Soup":"Chicken Soup=100;Chicken Thupka=200",
"Naan & rice":VEG["Naan & rice"],
"Drinks & dessert":"Mojito (all flavours)=80;Kaju Pista Gulab Jamun (2 pcs)=70"};
