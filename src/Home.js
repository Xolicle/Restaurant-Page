import heroImg from "../images/hero-img.png";
import doubleBurger from "../images/double-burger.jpg";
import pasta from "../images/pasta.jpg";
import pizza from "../images/pizza.jpg";
import milkshakeChoc from "../images/milkshake-choc.jpg";
import cake from "../images/cake.jpg";
import pizzaDelivery from "../images/pizza-delivery.png";
import clickAndCollect from "../images/click 'n collect red.PNG";
import burgerSpecial from "../images/burger-special.png";
import pasta300 from "../images/pasta-300.png";
import ownPizzaImage from "../images/own-pizza.png";
const Home = () => {
  const content = document.querySelector("#content");
  const homePage = document.createElement("div");
  homePage.className = "homePage";
  const heroDiv = document.createElement("div");
  heroDiv.className = "hero";
  const heroIntroDiv = document.createElement("div");
  heroIntroDiv.className = "heroIntro";
  const heroImgDiv = document.createElement("div");
  heroImgDiv.className = "heroImg";
  content.appendChild(homePage);
  homePage.appendChild(heroDiv);
  heroDiv.appendChild(heroIntroDiv);
  heroDiv.appendChild(heroImgDiv);

  // HeroIntro
  // H1 & H2
  const heroSubTitle = document.createElement("h2");
  const heroTitle = document.createElement("h1");
  heroSubTitle.innerHTML = "HOT & FRESH";
  heroIntroDiv.appendChild(heroSubTitle);
  heroTitle.innerHTML = "HOT & FRESH";
  heroIntroDiv.appendChild(heroTitle);

  // P tag and its span tag
  const heroPara = document.createElement("p");
  const heroParaSpan = document.createElement("span");
  heroParaSpan.id = "freePizza";
  const heroParaText = document.createTextNode("Buy 3 Get 4th ");
  const heroParaSpanText = document.createTextNode(" FREE");
  heroParaSpan.appendChild(heroParaSpanText);
  heroPara.appendChild(heroParaText);
  heroPara.appendChild(heroParaSpan);
  heroIntroDiv.appendChild(heroPara);

  // Button tag
  const heroBtn = document.createElement("button");
  heroBtn.innerHTML = "ORDER NOW";
  heroIntroDiv.appendChild(heroBtn);

  // ******End of Hero Intro Div **************

  // Hero Image
  const heroImage = document.createElement("img");
  heroImage.src = heroImg;
  heroImage.alt = "Pizza Image";
  heroImgDiv.appendChild(heroImage);
  const heroImgSpan = document.createElement("span");
  heroImgDiv.appendChild(heroImgSpan);

  const svgns = "https://www.w3.org/2000/svg";
  const heroImgSvg = document.createElementNS(svgns, "svg");
  heroImgSvg.setAttribute("viewBox", "0 0 500 700");

  const heroImgSvgPath = document.createElementNS(svgns, "path");
  heroImgSvgPath.setAttribute("id", "curve");
  heroImgSvgPath.setAttribute("fill", "transparent");
  heroImgSvgPath.setAttribute("d", "m -2 31 C 69 41 181 81 190 700");
  heroImgSvg.appendChild(heroImgSvgPath);

  const heroImgSvgText = document.createElementNS(svgns, "text");
  heroImgSvgText.setAttribute("width", "700");
  heroImgSvg.appendChild(heroImgSvgText);

  const heroImgSvgTextPath = document.createElementNS(svgns, "textPath");
  heroImgSvgTextPath.setAttributeNS(
    "http://www.w3.org/1999/xlink",
    "xlink:href",
    "#curve"
  );
  // "http://www.w3.org/1999/xlink", "xlink:href",
  // heroImgSvgTextPath.setAttribute("font-size", "45px");
  // heroImgSvgTextPath.setAttribute("fill", "blue");
  let svgText = document.createTextNode(
    "Get an extra slice of pizza on Thursdays"
  );
  heroImgSvgTextPath.appendChild(svgText);
  heroImgSvgText.appendChild(heroImgSvgTextPath);

  heroImgSpan.appendChild(heroImgSvg);

  // **********End of HeroImg Div**********
  // *******End of Hero Div*********

  // bestSellers Div
  const bestSellersDiv = document.createElement("div");
  bestSellersDiv.className = "bestSellers";
  homePage.appendChild(bestSellersDiv);
  const bestSellersHeading = document.createElement("h2");
  bestSellersHeading.innerHTML = "Our Best Seller Items";
  bestSellersDiv.appendChild(bestSellersHeading);
  const favouratesDiv = document.createElement("div");
  favouratesDiv.className = "favourates";
  bestSellersDiv.appendChild(favouratesDiv);

  // Best Sellers Double Cheese Burger
  const favBurger = document.createElement("div");
  favBurger.className = "favourate";
  favouratesDiv.appendChild(favBurger);
  const favBurgerImg = document.createElement("img");
  favBurgerImg.src = doubleBurger;
  favBurger.appendChild(favBurgerImg);
  const favBurgerContent = document.createElement("div");
  favBurgerContent.className = "fav-content";
  favBurger.appendChild(favBurgerContent);
  const favBurgerTitle = document.createElement("h3");
  favBurgerTitle.innerHTML = "Double Cheese Burger";
  favBurgerContent.appendChild(favBurgerTitle);
  const favBurgerPara = document.createElement("p");
  favBurgerPara.innerHTML =
    "Two 100% beef patties, two slices of melted cheese, tangy pickles, and our best in-house sauces, all nestled within a soft, toasted seeded bun.";
  favBurgerContent.appendChild(favBurgerPara);
  const favBurgerBtn = document.createElement("button");
  favBurgerBtn.innerHTML = "ADD TO CART";
  favBurgerContent.appendChild(favBurgerBtn);
  // Best Sellers Bowl of Pasta
  const favPasta = document.createElement("div");
  favPasta.className = "favourate";
  favouratesDiv.appendChild(favPasta);
  const favPastaImg = document.createElement("img");
  favPastaImg.src = pasta;
  favPasta.appendChild(favPastaImg);
  const favPastaContent = document.createElement("div");
  favPastaContent.className = "fav-content";
  favPasta.appendChild(favPastaContent);
  const favPastaTitle = document.createElement("h3");
  favPastaTitle.innerHTML = "Bowl of Pasta";
  favPastaContent.appendChild(favPastaTitle);
  const favPastaPara = document.createElement("p");
  favPastaPara.innerHTML =
    "A perfectly cooked pasta, glistening with a vibrant sauce, toppe a scattering of fragrant herbs and a generous grating of Parmesan cheese.";
  favPastaContent.appendChild(favPastaPara);
  const favPastaBtn = document.createElement("button");
  favPastaBtn.innerHTML = "ADD TO CART";
  favPastaContent.appendChild(favPastaBtn);

  // Best Sellers Cheesy Pizza
  const favPizza = document.createElement("div");
  favPizza.className = "favourate";
  favouratesDiv.appendChild(favPizza);
  const favPizzaImg = document.createElement("img");
  favPizzaImg.src = pizza;
  favPizza.appendChild(favPizzaImg);
  const favPizzaContent = document.createElement("div");
  favPizzaContent.className = "fav-content";
  favPizza.appendChild(favPizzaContent);
  const favPizzaTitle = document.createElement("h3");
  favPizzaTitle.innerHTML = "Cheesy Pizza";
  favPizzaContent.appendChild(favPizzaTitle);
  const favPizzaPara = document.createElement("p");
  favPizzaPara.innerHTML =
    "Our signature hand-tossed crust topped with a generous layer of our in-house favourate sauce and your choice of toppings with lot of cheese.";
  favPizzaContent.appendChild(favPizzaPara);
  const favPizzaBtn = document.createElement("button");
  favPizzaBtn.innerHTML = "ADD TO CART";
  favPizzaContent.appendChild(favPizzaBtn);

  // Best Sellers Chocomania
  const favMilkshake = document.createElement("div");
  favMilkshake.className = "favourate";
  favouratesDiv.appendChild(favMilkshake);
  const favMilkshakeImg = document.createElement("img");
  favMilkshakeImg.src = milkshakeChoc;
  favMilkshake.appendChild(favMilkshakeImg);
  const favMilkshakeContent = document.createElement("div");
  favMilkshakeContent.className = "fav-content";
  favMilkshake.appendChild(favMilkshakeContent);
  const favMilkshakeTitle = document.createElement("h3");
  favMilkshakeTitle.innerHTML = "Chocomania";
  favMilkshakeContent.appendChild(favMilkshakeTitle);
  const favMilkshakePara = document.createElement("p");
  favMilkshakePara.innerHTML =
    "Our rich and creamy chocolate milkshake, made with real ice cream and a generous swirl of chocolate syrup, topped with fresh cream.";
  favMilkshakeContent.appendChild(favMilkshakePara);
  const favMilkshakeBtn = document.createElement("button");
  favMilkshakeBtn.innerHTML = "ADD TO CART";
  favMilkshakeContent.appendChild(favMilkshakeBtn);

  // Best Sellers Berries Cheesecake
  const favCake = document.createElement("div");
  favCake.className = "favourate";
  favouratesDiv.appendChild(favCake);
  const favCakeImg = document.createElement("img");
  favCakeImg.src = cake;
  favCake.appendChild(favCakeImg);
  const favCakeContent = document.createElement("div");
  favCakeContent.className = "fav-content";
  favCake.appendChild(favCakeContent);
  const favCakeTitle = document.createElement("h3");
  favCakeTitle.innerHTML = "Berries Cheesecake";
  favCakeContent.appendChild(favCakeTitle);
  const favCakePara = document.createElement("p");
  favCakePara.innerHTML =
    "A slice of our signature cheesecake, featuring a velvety smooth cream cheese filling and a perfectly baked crust, topped with fresh berries.";
  favCakeContent.appendChild(favCakePara);
  const favCakeBtn = document.createElement("button");
  favCakeBtn.innerHTML = "ADD TO CART";
  favCakeContent.appendChild(favCakeBtn);

  // Order Div
  const order = document.createElement("div");
  order.className = "order";
  homePage.appendChild(order);
  const orderType = document.createElement("div");
  orderType.className = "orderType";
  order.appendChild(orderType);

  // Delivery Div
  const delivery = document.createElement("div");
  delivery.className = "delivery";
  orderType.appendChild(delivery);
  const deliveryImg = document.createElement("img");
  deliveryImg.src = pizzaDelivery;
  delivery.appendChild(deliveryImg);
  const deliveryDiv = document.createElement("div");
  delivery.appendChild(deliveryDiv);
  const deliverySubtitle = document.createElement("h3");
  deliverySubtitle.innerHTML = "FREE";
  deliveryDiv.appendChild(deliverySubtitle);
  const deliveryTitle = document.createElement("h2");
  deliveryTitle.innerHTML = "FAST DELIVERY";
  deliveryDiv.appendChild(deliveryTitle);
  const deliveryPara = document.createElement("p");
  deliveryPara.innerHTML = "Call <span>000 222 2222</span>";
  deliveryDiv.appendChild(deliveryPara);

  // Click 'n Collect Div
  const collect = document.createElement("div");
  collect.className = "clickAndCollect";
  orderType.appendChild(collect);
  const collectSubtitle = document.createElement("h3");
  collectSubtitle.innerHTML = "EXCLUSIVELY";
  collect.appendChild(collectSubtitle);
  const collectTitle = document.createElement("h2");
  collectTitle.innerHTML = "CLICK & COLLECT";
  collect.appendChild(collectTitle);
  const collectImg = document.createElement("img");
  collectImg.src = clickAndCollect;
  collect.appendChild(collectImg);

  // Specials Div
  const specials = document.createElement("div");
  specials.className = "specials";
  homePage.appendChild(specials);
  const specialCards = document.createElement("div");
  specialCards.className = "specialCards";
  specials.appendChild(specialCards);

  // Monday Special
  const mondaySpecial = document.createElement("div");
  mondaySpecial.className = "mondaySpecial";
  specialCards.appendChild(mondaySpecial);
  const monSpecialTitle = document.createElement("h3");
  monSpecialTitle.innerHTML = "Burger Monday";
  mondaySpecial.appendChild(monSpecialTitle);
  const monDescription = document.createElement("p");
  monDescription.id = "mondayDescription";
  monDescription.innerHTML = "Get 2 burgers<br /> & soda";
  mondaySpecial.appendChild(monDescription);
  const monPrice = document.createElement("p");
  monPrice.id = "price";
  monPrice.innerHTML = "ONLY <span>R120</span>";
  mondaySpecial.appendChild(monPrice);
  const monImg = document.createElement("img");
  monImg.src = burgerSpecial;
  mondaySpecial.appendChild(monImg);

  // Tuesday Special
  const tuesdaySpecial = document.createElement("div");
  tuesdaySpecial.className = "tuesdaySpecial";
  specialCards.appendChild(tuesdaySpecial);
  const tueSpecialTitle = document.createElement("h3");
  tueSpecialTitle.innerHTML = "Pasta Tuesday";
  tuesdaySpecial.appendChild(tueSpecialTitle);
  const tueDescription = document.createElement("p");
  tueDescription.innerHTML = "All Pasta";
  tuesdaySpecial.appendChild(tueDescription);
  const tueDiscount = document.createElement("p");
  tueDiscount.id = "discount";
  tueDiscount.innerHTML = "50% OFF";
  tuesdaySpecial.appendChild(tueDiscount);
  const tueImg = document.createElement("img");
  tueImg.src = pasta300;
  tuesdaySpecial.appendChild(tueImg);

  // Wednesday Special
  const pizzaList = ["Select Bread", "Choose Base", "Add Toppings"];
  const wednesdaySpecial = document.createElement("div");
  wednesdaySpecial.className = "wednesdaySpecial";
  specialCards.appendChild(wednesdaySpecial);
  const wedSpecialTitle = document.createElement("h3");
  wedSpecialTitle.innerHTML = "Pizza Wednesday";
  wednesdaySpecial.appendChild(wedSpecialTitle);
  const ownPizza = document.createElement("div");
  ownPizza.className = "ownPizza";
  wednesdaySpecial.appendChild(ownPizza);
  const ownPizzaImg = document.createElement("img");
  ownPizzaImg.src = ownPizzaImage;
  ownPizza.appendChild(ownPizzaImg);
  const makeYourOwnPizza = document.createElement("div");
  makeYourOwnPizza.className = "makeYourOwnPizza";
  ownPizza.appendChild(makeYourOwnPizza);
  const makePizzaPara = document.createElement("p");
  makePizzaPara.innerHTML = "Make your own pizza:";
  makeYourOwnPizza.appendChild(makePizzaPara);
  const makePizzaList = document.createElement("ul");
  makeYourOwnPizza.appendChild(makePizzaList);
  for (let j = 0; j < pizzaList.length; j++) {
    let li = document.createElement("li");
    li.innerHTML = pizzaList[j];
    makePizzaList.appendChild(li);
  }
};
export default Home;
