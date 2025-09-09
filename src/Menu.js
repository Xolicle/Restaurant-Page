const Menu = () => {
  const content = document.querySelector("#content");
  const menuPage = document.createElement("div");
  menuPage.className = "menuPage";
  content.appendChild(menuPage);
  const menuTitle = document.createElement("h1");
  menuTitle.id = "menuTitle";
  menuTitle.textContent = "Menus:";
  menuPage.appendChild(menuTitle);
  //   Pizza Menu
  const pizzaMenu = document.createElement("div");
  pizzaMenu.className = "pizzaMenu";
  menuPage.appendChild(pizzaMenu);
  const pizzas = document.createElement("div");
  pizzas.className = "pizzas";
  pizzaMenu.appendChild(pizzas);
  const pizzaSlice = document.createElement("div");
  pizzaSlice.className = "pizza-slice";
  pizzas.appendChild(pizzaSlice);
  const pizzasTitle = document.createElement("h1");
  pizzasTitle.textContent = "Pizza Menu";
  pizzas.appendChild(pizzasTitle);
  const toppings = document.createElement("div");
  toppings.className = "toppings";
  pizzas.appendChild(toppings);
  const toppingSize = 10;
  for (let i = 1; i <= toppingSize + 2; i++) {
    let pepperoni = document.createElement("span");
    pepperoni.className = "pepperoni pepperoni_" + i;
    toppings.appendChild(pepperoni);
  }
  for (let i = 1; i <= toppingSize; i++) {
    let mushrooms = document.createElement("span");
    mushrooms.className = "mushrooms mushroom_" + i;
    toppings.appendChild(mushrooms);
  }
  for (let i = 1; i <= toppingSize; i++) {
    let olives = document.createElement("span");
    olives.className = "olives olive_" + i;
    toppings.appendChild(olives);
  }

  const frontpage = document.createElement("div");
  frontpage.id = "frontpage";
  pizzaMenu.appendChild(frontpage);
  const page = document.createElement("div");
  page.id = "page";
  pizzaMenu.appendChild(page);
  const pizzaDetails = document.createElement("div");
  pizzaMenu.appendChild(pizzaDetails);
  const pizzasList = document.createElement("ul");
  pizzaDetails.appendChild(pizzasList);
  const margherita = document.createElement("li");
  pizzasList.appendChild(margherita);
  const margheritaSpan = document.createElement("span");
  const margheritaText = document.createTextNode("Margherita....R75 ");
  const margheritaSpanText = document.createTextNode(
    "Napoletana and mozzarella"
  );
  margherita.appendChild(margheritaText);
  margheritaSpan.appendChild(margheritaSpanText);
  margherita.appendChild(margheritaSpan);

  const classicCheese = document.createElement("li");
  pizzasList.appendChild(classicCheese);
  const classicCheeseSpan = document.createElement("span");
  const classicCheeseText = document.createTextNode("Classic Cheese...R80 ");
  const classicCheeseSpanText = document.createTextNode(
    "Three-cheese blend with a zesty red sauce"
  );
  classicCheese.appendChild(classicCheeseText);
  classicCheeseSpan.appendChild(classicCheeseSpanText);
  classicCheese.appendChild(classicCheeseSpan);

  const ranch = document.createElement("li");
  pizzasList.appendChild(ranch);
  const ranchSpan = document.createElement("span");
  const ranchText = document.createTextNode("Ranch....R90 ");
  const ranchSpanText = document.createTextNode(
    "Topped with chicken, bacon, tomatoes and mushrooms"
  );
  ranch.appendChild(ranchText);
  ranchSpan.appendChild(ranchSpanText);
  ranch.appendChild(ranchSpan);

  const bbqPizza = document.createElement("li");
  pizzasList.appendChild(bbqPizza);
  const bbqPizzaSpan = document.createElement("span");
  const bbqPizzaText = document.createTextNode("BBQ Pizza....R95 ");
  const bbqPizzaSpanText = document.createTextNode(
    "Choice of steak, chicken or ham"
  );
  bbqPizza.appendChild(bbqPizzaText);
  bbqPizzaSpan.appendChild(bbqPizzaSpanText);
  bbqPizza.appendChild(bbqPizzaSpan);

  const pepperoniPizza = document.createElement("li");
  pizzasList.appendChild(pepperoniPizza);
  const pepperoniPizzaSpan = document.createElement("span");
  const pepperoniPizzaText = document.createTextNode("Pepperoni....R90 ");
  const pepperoniPizzaSpanText = document.createTextNode(
    "Topped with tomato sauce, mozzarella and pepperoni"
  );
  pepperoniPizza.appendChild(pepperoniPizzaText);
  pepperoniPizzaSpan.appendChild(pepperoniPizzaSpanText);
  pepperoniPizza.appendChild(pepperoniPizzaSpan);

  //   Pasta Menu
  const pastaMenu = document.createElement("div");
  pastaMenu.className = "pastaMenu";
  menuPage.appendChild(pastaMenu);
  const pastaDetails = document.createElement("div");
  pastaDetails.className = "pastaDetails";
  pastaMenu.appendChild(pastaDetails);
  const pastaMenuTitle = document.createElement("h3");
  pastaMenuTitle.textContent = "Pasta Menu:";
  pastaDetails.appendChild(pastaMenuTitle);
  const carbonaraPara = document.createElement("p");
  pastaDetails.appendChild(carbonaraPara);
  const carbonaraSpan = document.createElement("span");
  carbonaraSpan.className = "pasta-details";
  const carbonaraText = document.createTextNode("Carbonara....R130");
  const carbonaraSpanText = document.createTextNode(
    "Bacon with shallots in a parmesan cream sauce over your prefered pasta"
  );
  carbonaraPara.appendChild(carbonaraText);
  carbonaraSpan.appendChild(carbonaraSpanText);
  carbonaraPara.appendChild(carbonaraSpan);

  const bolognesePara = document.createElement("p");
  pastaDetails.appendChild(bolognesePara);
  const bologneseSpan = document.createElement("span");
  bologneseSpan.className = "pasta-details";
  const bologneseText = document.createTextNode("Classic Bolognese....R125");
  const bologneseSpanText = document.createTextNode(
    "Rich and Savory meat sauce with tomatoes, onions, carrots and aromatic herbs"
  );
  bolognesePara.appendChild(bologneseText);
  bologneseSpan.appendChild(bologneseSpanText);
  bolognesePara.appendChild(bologneseSpan);

  const alfredoPara = document.createElement("p");
  pastaDetails.appendChild(alfredoPara);
  const alfredoSpan = document.createElement("span");
  alfredoSpan.className = "pasta-details";
  const alfredoText = document.createTextNode("Fettuccine Alfredo....R145");
  const alfredoSpanText = document.createTextNode(
    "Fettucine tossed with tender roast chicken in a rich cream sauce"
  );
  alfredoPara.appendChild(alfredoText);
  alfredoSpan.appendChild(alfredoSpanText);
  alfredoPara.appendChild(alfredoSpan);

  const seafoodPara = document.createElement("p");
  pastaDetails.appendChild(seafoodPara);
  const seafoodSpan = document.createElement("span");
  seafoodSpan.className = "pasta-details";
  const seafoodText = document.createTextNode("Seafood Pasta....R165");
  const seafoodSpanText = document.createTextNode(
    "A mix of shrimps, mussels and calamari with a spicy arrabbiata sauce"
  );
  seafoodPara.appendChild(seafoodText);
  seafoodSpan.appendChild(seafoodSpanText);
  seafoodPara.appendChild(seafoodSpan);

  const raguPara = document.createElement("p");
  pastaDetails.appendChild(raguPara);
  const raguSpan = document.createElement("span");
  raguSpan.className = "pasta-details";
  const raguText = document.createTextNode("Seafood Pasta....R165");
  const raguSpanText = document.createTextNode(
    "A mix of shrimps, mussels and calamari with a spicy arrabbiata sauce"
  );
  raguPara.appendChild(raguText);
  raguSpan.appendChild(raguSpanText);
  raguPara.appendChild(raguSpan);
  const pastaBowl = document.createElement("div");
  pastaBowl.className = "pastaBowl";
  pastaMenu.appendChild(pastaBowl);

  // Burger Menu
  const burgerMenu = document.createElement("div");
  burgerMenu.className = "burgerMenu";
  menuPage.appendChild(burgerMenu);
  const burgerMenuTitle = document.createElement("h3");
  burgerMenuTitle.textContent = "Burgers Menu:";
  burgerMenu.appendChild(burgerMenuTitle);
  const burger = document.createElement("div");
  burger.className = "burger";
  burgerMenu.appendChild(burger);
  const bunTop = document.createElement("div");
  bunTop.classList = "bun top";
  burger.appendChild(bunTop);
  const bunSeeds = document.createElement("ul");
  bunTop.appendChild(bunSeeds);
  const seeds = 8;
  for (let i = 0; i < seeds; i++) {
    let li = document.createElement("li");
    bunSeeds.appendChild(li);
  }
  const burgerPrices = document.createElement("div");
  burgerPrices.className = "BurgerPrices";
  burger.appendChild(burgerPrices);
  const burgerPriceList = document.createElement("ul");
  burgerPrices.appendChild(burgerPriceList);
  const classicBurger = document.createElement("li");
  burgerPriceList.appendChild(classicBurger);
  const classicBurgerSpan = document.createElement("span");
  classicBurgerSpan.className = "burger-details";
  const classicBurgerText = document.createTextNode("Classic Burger....R80");
  const classicBurgerSpanText = document.createTextNode(
    "Our not-so-basic burger topped with lettuce, tomato, red onion and gherkins"
  );
  classicBurgerSpan.appendChild(classicBurgerSpanText);
  classicBurger.appendChild(classicBurgerText);
  classicBurger.appendChild(classicBurgerSpan);

  const clubBurger = document.createElement("li");
  burgerPriceList.appendChild(clubBurger);
  const clubBurgerSpan = document.createElement("span");
  clubBurgerSpan.className = "burger-details";
  const clubBurgerText = document.createTextNode("Chicken Club Burger....R95");
  const clubBurgerSpanText = document.createTextNode(
    "Grilled boneless chicken breast, bacon, red onion, tomato and cheese"
  );
  clubBurgerSpan.appendChild(clubBurgerSpanText);
  clubBurger.appendChild(clubBurgerText);
  clubBurger.appendChild(clubBurgerSpan);

  const beefBurger = document.createElement("li");
  burgerPriceList.appendChild(beefBurger);
  const beefBurgerSpan = document.createElement("span");
  beefBurgerSpan.className = "burger-details";
  const beefBurgerText = document.createTextNode("Beef Burger....R105");
  const beefBurgerSpanText = document.createTextNode(
    "Fresh ground beef, topped with provolone cheese, caramelized onions and tomato on a home-baked roll"
  );
  beefBurgerSpan.appendChild(beefBurgerSpanText);
  beefBurger.appendChild(beefBurgerText);
  beefBurger.appendChild(beefBurgerSpan);

  const chilliCheeseBurger = document.createElement("li");
  burgerPriceList.appendChild(chilliCheeseBurger);
  const chilliCheeseBurgerSpan = document.createElement("span");
  chilliCheeseBurgerSpan.className = "burger-details";
  const chilliCheeseBurgerText = document.createTextNode(
    "Chilli Cheese Burger....R99"
  );
  const chilliCheeseBurgerSpanText = document.createTextNode(
    "Fresh ground beef, red chilli, melted cheddar"
  );
  chilliCheeseBurgerSpan.appendChild(chilliCheeseBurgerSpanText);
  chilliCheeseBurger.appendChild(chilliCheeseBurgerText);
  chilliCheeseBurger.appendChild(chilliCheeseBurgerSpan);

  const doubleBurger = document.createElement("li");
  burgerPriceList.appendChild(doubleBurger);
  const doubleBurgerSpan = document.createElement("span");
  doubleBurgerSpan.className = "burger-details";
  const doubleBurgerText = document.createTextNode("Double Burger....R125");
  const doubleBurgerSpanText = document.createTextNode(
    "Double patty with baconaise, lashings of crispy bacon, cheese, red onion and our signature sauce"
  );
  doubleBurgerSpan.appendChild(doubleBurgerSpanText);
  doubleBurger.appendChild(doubleBurgerText);
  doubleBurger.appendChild(doubleBurgerSpan);

  const lettuceFill = document.createElement("div");
  lettuceFill.className = "lettuce-fill";
  burger.appendChild(lettuceFill);
  const lettuceFillList = document.createElement("ul");
  lettuceFill.appendChild(lettuceFillList);
  const lettuces = 8;
  for (let i = 0; i < lettuces; i++) {
    let li = document.createElement("li");
    lettuceFillList.appendChild(li);
  }

  const tomatoFill = document.createElement("div");
  tomatoFill.className = "tomato-fill";
  burger.appendChild(tomatoFill);
  const tomato1 = document.createElement("span");
  tomato1.classList = "tomato tomato_1";
  tomatoFill.appendChild(tomato1);
  const tomato2 = document.createElement("span");
  tomato2.classList = "tomato tomato_2";
  tomatoFill.appendChild(tomato2);

  const cheeseFill = document.createElement("div");
  cheeseFill.className = "cheese-fill";
  burger.appendChild(cheeseFill);

  const burgerFill = document.createElement("div");
  burgerFill.className = "burger-fill";
  burger.appendChild(burgerFill);
  const burgerFillList = document.createElement("ul");
  burgerFill.appendChild(burgerFillList);
  const burgerPores = 8;
  for (let i = 0; i < burgerPores; i++) {
    let li = document.createElement("li");
    burgerFillList.appendChild(li);
  }

  const bunBottom = document.createElement("div");
  bunBottom.classList = "bun bottom";
  burger.appendChild(bunBottom);

  //   Beverages Menu
  const beverages = document.createElement("div");
  beverages.className = "beverages";
  menuPage.appendChild(beverages);
  const beveragesTitle = document.createElement("h3");
  beveragesTitle.textContent = "Beverages Menu:";
  beverages.appendChild(beveragesTitle);

  //   Milkshakes
  const tallGlass = document.createElement("div");
  tallGlass.className = "tall-glass";
  beverages.appendChild(tallGlass);
  const scoops = document.createElement("div");
  scoops.className = "scoops";
  tallGlass.appendChild(scoops);
  const scoop1 = document.createElement("div");
  scoop1.classList = "scoop scoop_1";
  scoops.appendChild(scoop1);
  const scoop2 = document.createElement("div");
  scoop2.classList = "scoop scoop_2";
  scoops.appendChild(scoop2);
  const scoop3 = document.createElement("div");
  scoop3.classList = "scoop scoop_3";
  scoops.appendChild(scoop3);

  const sprinkles = document.createElement("div");
  sprinkles.className = "sprinkles";
  tallGlass.appendChild(sprinkles);
  const numSprinkles = 5;

  for (let i = 1; i <= numSprinkles; i++) {
    let redSprinkle = document.createElement("span");
    redSprinkle.className = "sprinkle red  red_" + i;
    sprinkles.appendChild(redSprinkle);
  }
  for (let i = 1; i <= numSprinkles; i++) {
    let greenSprinkle = document.createElement("span");
    greenSprinkle.className = "sprinkle green green_" + i;
    sprinkles.appendChild(greenSprinkle);
  }
  for (let i = 1; i <= numSprinkles; i++) {
    let blueSprinkle = document.createElement("span");
    blueSprinkle.className = "sprinkle blue blue_" + i;
    sprinkles.appendChild(blueSprinkle);
  }
  for (let i = 1; i <= numSprinkles; i++) {
    let palevioletSprinkle = document.createElement("span");
    palevioletSprinkle.className = "sprinkle paleviolet paleviolet_" + i;
    sprinkles.appendChild(palevioletSprinkle);
  }

  //   I need to do code for different colors sprinkles <span>

  const straw = document.createElement("div");
  straw.className = "straw";
  tallGlass.appendChild(straw);

  const glass = document.createElement("div");
  glass.className = "glass";
  tallGlass.appendChild(glass);
  const glassBody = document.createElement("div");
  glassBody.className = "glass-body";
  glass.appendChild(glassBody);
  const glassBodyTitle = document.createElement("h4");
  glassBodyTitle.textContent = "Milkshakes";
  glassBody.appendChild(glassBodyTitle);
  const milkshakeList = document.createElement("ul");
  glassBody.appendChild(milkshakeList);
  const deluxeShake = document.createElement("li");
  deluxeShake.textContent = "Deluxe Shake....R55";
  milkshakeList.appendChild(deluxeShake);
  const chocomania = document.createElement("li");
  chocomania.textContent = "Chocomania....R55";
  milkshakeList.appendChild(chocomania);
  const bubblegum = document.createElement("li");
  bubblegum.textContent = "Bubblegum....R40";
  milkshakeList.appendChild(bubblegum);
  const strawberry = document.createElement("li");
  strawberry.textContent = "Strawberry....R40";
  milkshakeList.appendChild(strawberry);
  const vanilla = document.createElement("li");
  vanilla.textContent = "Vanilla....R40";
  milkshakeList.appendChild(vanilla);
  const glassBottom = document.createElement("div");
  glassBottom.className = "glass-bottom";
  glass.appendChild(glassBottom);

  //   Hot Drinks
  const hotDrinks = document.createElement("div");
  hotDrinks.className = "hot-drinks";
  beverages.appendChild(hotDrinks);
  const cup = document.createElement("div");
  cup.className = "cup";
  hotDrinks.appendChild(cup);
  const cupBody = document.createElement("div");
  cupBody.className = "cup-body";
  cup.appendChild(cupBody);
  const caffeList = document.createElement("ul");
  caffeList.id = "caffe";
  cupBody.appendChild(caffeList);
  const tea = document.createElement("li");
  tea.textContent = "Tea....R25";
  caffeList.appendChild(tea);
  const hotChocolate = document.createElement("li");
  hotChocolate.textContent = "Hot Chocolate....R35";
  caffeList.appendChild(hotChocolate);
  const cappuccino = document.createElement("li");
  cappuccino.textContent = "Cappuccino....R33";
  caffeList.appendChild(cappuccino);
  const espresso = document.createElement("li");
  espresso.textContent = "Espresso....R27";
  caffeList.appendChild(espresso);
  const americano = document.createElement("li");
  americano.textContent = "Americano....R30";
  caffeList.appendChild(americano);
  const latte = document.createElement("li");
  latte.textContent = "Cafe Latte....R35";
  caffeList.appendChild(latte);
  const cupHandle = document.createElement("div");
  cupHandle.className = "cup-handle";
  cup.appendChild(cupHandle);
  const saucer = document.createElement("div");
  saucer.className = "saucer";
  hotDrinks.appendChild(saucer);

  //   Juices
  const juices = document.createElement("div");
  juices.className = "juices";
  beverages.appendChild(juices);
  const juiceGlass = document.createElement("div");
  juiceGlass.className = "juice-glass";
  juices.appendChild(juiceGlass);
  const juiceList = document.createElement("ul");
  juiceList.id = "juiceMenu";
  juiceGlass.appendChild(juiceList);
  const iceTea = document.createElement("li");
  iceTea.textContent = "Ice Tea....34";
  juiceList.appendChild(iceTea);
  const lemonade = document.createElement("li");
  lemonade.textContent = "Homemade Lemonade....35";
  juiceList.appendChild(lemonade);
  const water = document.createElement("li");
  water.textContent = "Water still|sparkling....25";
  juiceList.appendChild(water);
  const icedCoffee = document.createElement("li");
  icedCoffee.textContent = "Iced-Coffee....35";
  juiceList.appendChild(icedCoffee);
  const fruitJuice = document.createElement("li");
  fruitJuice.textContent = "Fruit juice....35";
  juiceList.appendChild(fruitJuice);
  const juiceStraw = document.createElement("div");
  juiceStraw.className = "juice-straw";
  juices.appendChild(juiceStraw);
  const juiceInGlass = document.createElement("div");
  juiceInGlass.className = "juiceInGlass";
  juices.appendChild(juiceInGlass);

  // Soft Drinks
  const softDrinks = document.createElement("div");
  softDrinks.className = "soft-drinks";
  beverages.appendChild(softDrinks);
  const canTop = document.createElement("div");
  canTop.className = "can-top";
  softDrinks.appendChild(canTop);
  const can = document.createElement("div");
  can.className = "can";
  softDrinks.appendChild(can);
  const softDrinksDetails = document.createElement("div");
  softDrinksDetails.className = "softDrinksDetails";
  can.appendChild(softDrinksDetails);
  const softDrinksTitle = document.createElement("h4");
  softDrinksTitle.textContent = "Soft Drinks";
  softDrinksDetails.appendChild(softDrinksTitle);
  const softDrinkList = document.createElement("ul");
  softDrinksDetails.appendChild(softDrinkList);
  const cordial = document.createElement("li");
  cordial.textContent = "Cordial & Mixers....32";
  softDrinkList.appendChild(cordial);
  const sodas = document.createElement("li");
  sodas.textContent = "Sodas....29";
  softDrinkList.appendChild(sodas);
  const energyDrinks = document.createElement("li");
  energyDrinks.textContent = "Energy Drinks....25";
  softDrinkList.appendChild(energyDrinks);
  const rockShandy = document.createElement("li");
  rockShandy.textContent = "Rock Shandy.....45";
  softDrinkList.appendChild(rockShandy);
  const gingerbeer = document.createElement("li");
  gingerbeer.textContent = "Gingerbeer....33";
  softDrinkList.appendChild(gingerbeer);

  //   Alcoholic Menu
  const alcoholic = document.createElement("div");
  alcoholic.className = "alcoholic";
  beverages.appendChild(alcoholic);
  const wineGlass = document.createElement("div");
  wineGlass.className = "wine-glass";
  alcoholic.appendChild(wineGlass);
  const wineDetails = document.createElement("div");
  wineDetails.className = "wine-details";
  wineGlass.appendChild(wineDetails);
  const wineTitle = document.createElement("h3");
  wineTitle.textContent = "Ask Instore";
  wineDetails.appendChild(wineTitle);
  const wine = document.createElement("div");
  wine.className = "wine";
  wineGlass.appendChild(wine);
  const glassLeg = document.createElement("div");
  glassLeg.className = "glass-leg";
  alcoholic.appendChild(glassLeg);

  //   Drinks Buttons
  const drinkButtons = document.createElement("div");
  drinkButtons.className = "drinks-buttons";
  beverages.appendChild(drinkButtons);
  //   Milkshakes
  const shakesLabel = document.createElement("label");
  shakesLabel.for = "milkshakes";
  shakesLabel.className = "milkshakes";
  drinkButtons.appendChild(shakesLabel);
  const shakesInput = document.createElement("input");
  shakesInput.type = "radio";
  shakesInput.name = "bevs";
  shakesInput.id = "milkshakes";
  //   shakesInput.checked??
  shakesLabel.appendChild(shakesInput);
  const shakesSpan = document.createElement("span");
  shakesSpan.textContent = "Milkshake";
  shakesLabel.appendChild(shakesSpan);

  //   SoftDrinks
  const softDrinksLabel = document.createElement("label");
  softDrinksLabel.for = "softDrinks";
  softDrinksLabel.className = "softDrinks";
  drinkButtons.appendChild(softDrinksLabel);
  const softDrinksInput = document.createElement("input");
  softDrinksInput.type = "radio";
  softDrinksInput.name = "bevs";
  softDrinksInput.id = "softDrinks";
  softDrinksLabel.appendChild(softDrinksInput);
  const softDrinksSpan = document.createElement("span");
  softDrinksSpan.textContent = "soft Drinks";
  softDrinksLabel.appendChild(softDrinksSpan);

  //   Juice
  const juiceLabel = document.createElement("label");
  juiceLabel.for = "juice";
  juiceLabel.className = "juice";
  drinkButtons.appendChild(juiceLabel);
  const juiceInput = document.createElement("input");
  juiceInput.type = "radio";
  juiceInput.name = "bevs";
  juiceInput.id = "juice";
  juiceLabel.appendChild(juiceInput);
  const juiceSpan = document.createElement("span");
  juiceSpan.textContent = "Juices";
  juiceLabel.appendChild(juiceSpan);

  //   Hot Drinks
  const hotDrinksLabel = document.createElement("label");
  hotDrinksLabel.for = "hot-drink";
  hotDrinksLabel.className = "hot-drink";
  drinkButtons.appendChild(hotDrinksLabel);
  const hotDrinksInput = document.createElement("input");
  hotDrinksInput.type = "radio";
  hotDrinksInput.name = "bevs";
  hotDrinksInput.id = "hot-drink";
  hotDrinksLabel.appendChild(hotDrinksInput);
  const hotDrinksSpan = document.createElement("span");
  hotDrinksSpan.textContent = "Hot Drinks";
  hotDrinksLabel.appendChild(hotDrinksSpan);

  //   Alcohol
  const alcoholLabel = document.createElement("label");
  alcoholLabel.for = "alcohol";
  alcoholLabel.className = "alcohol";
  drinkButtons.appendChild(alcoholLabel);
  const alcoholInput = document.createElement("input");
  alcoholInput.type = "radio";
  alcoholInput.name = "bevs";
  alcoholInput.id = "alcohol";
  alcoholLabel.appendChild(alcoholInput);
  const alcoholSpan = document.createElement("span");
  alcoholSpan.textContent = "Alcoholic";
  alcoholLabel.appendChild(alcoholSpan);

  // Code to change the display of drinks
  // const tallGlass = document.querySelector(".tall-glass");
  // const softDrinks = document.querySelector(".soft-drinks");
  // const juices = document.querySelector(".juices");
  // const hotDrinks = document.querySelector(".hot-drinks");
  // const alcohol = document.querySelector(".alcoholic");
  const labels = document.querySelectorAll("label");
  labels.forEach((label) => {
    label.addEventListener("click", () => {
      if (label.className == "milkshakes") {
        tallGlass.style.display = "block";
        softDrinks.style.display = "none";
        juices.style.display = "none";
        hotDrinks.style.display = "none";
        alcoholic.style.display = "none";
      } else if (label.className == "softDrinks") {
        softDrinks.style.display = "block";
        tallGlass.style.display = "none";
        juices.style.display = "none";
        hotDrinks.style.display = "none";
        alcoholic.style.display = "none";
      } else if (label.className == "juice") {
        juices.style.display = "block";
        tallGlass.style.display = "none";
        softDrinks.style.display = "none";
        hotDrinks.style.display = "none";
        alcoholic.style.display = "none";
      } else if (label.className == "hot-drink") {
        hotDrinks.style.display = "block";
        juices.style.display = "none";
        tallGlass.style.display = "none";
        softDrinks.style.display = "none";
        alcoholic.style.display = "none";
      } else {
        alcoholic.style.display = "flex";
        juices.style.display = "none";
        tallGlass.style.display = "none";
        softDrinks.style.display = "none";
        hotDrinks.style.display = "none";
      }
    });
  });

  //   End of Drinks Buttons
  // Desserts
  const deserts = document.createElement("div");
  deserts.className = "deserts";
  menuPage.appendChild(deserts);
  const desertsTitle = document.createElement("h3");
  desertsTitle.textContent = "Deserts:";
  deserts.appendChild(desertsTitle);
  const cakeSlice = document.createElement("div");
  cakeSlice.className = "cake-slice";
  deserts.appendChild(cakeSlice);
  const topping = document.createElement("div");
  topping.className = "toppings";
  cakeSlice.appendChild(topping);
  const cherry = document.createElement("div");
  cherry.className = "cherry";
  topping.appendChild(cherry);
  const cakeSprinkle = document.createElement("div");
  cakeSprinkle.className = "cake-sprinkle";
  topping.appendChild(cakeSprinkle);
  const desertList = document.createElement("ul");
  cakeSlice.appendChild(desertList);
  const cakeSlices = document.createElement("li");
  cakeSlices.textContent = "Cake Slices....R75";
  desertList.appendChild(cakeSlices);
  const cupcakes = document.createElement("li");
  cupcakes.textContent = "Cupcakes....R35";
  desertList.appendChild(cupcakes);
  const cheesecake = document.createElement("li");
  cheesecake.textContent = "Cheesecakes....R65";
  desertList.appendChild(cheesecake);
  const iceCream = document.createElement("li");
  iceCream.textContent = "Ice Creams....R20";
  desertList.appendChild(iceCream);
  const pastries = document.createElement("li");
  pastries.textContent = "Pastries....R40";
  desertList.appendChild(pastries);
};
export default Menu;
