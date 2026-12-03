
const product = [
    {name: "Mr Whalen", price: 67000000, img: "images/1WhalenMichael.jpg", category: "Real"},
    {name: "Tung^3", price: 67, img: "images/2TripleT.jpg", category: "Brainrot"},
    {name: "Naruto", price: 15.99, img: "images/Naruto.webp", category: "Anime"},
    {name: "Sasuke", price: 15.99, img: "images/Sasuke.gif", category: "Anime"},
    {name: "Ichigo", price: 15.99, img: "images/Ichigo.gif", category: "Anime"},
    {name: "Orihime", price: 15.99, img: "images/Orihime.gif", category: "Anime"},
    {name: "Itadori", price: 15.99, img: "images/Itadori.webp", category: "Anime"},
    {name: "Gojo", price: 20.99, img: "images/Gojo.webp", category: "Anime"},
    {name: "Sukuna", price: 20.99, img: "images/Sukuna.webp", category: "Anime"},
    {name: "Gon", price: 15.99, img: "images/Gon.gif", category: "Anime"},
    {name: "Killua", price: 15.99, img: "images/Killua.gif", category: "Anime"},
    {name: "Kurapika", price: 15.99, img: "images/Kurapika.webp", category: "Anime"},
    {name: "Leorio", price: 15.99, img: "images/Leorio.gif", category: "Anime"},
    {name: "Goku", price: 15.99, img: "images/Goku.gif", category: "Anime"},
    {name: "Vegeta-ble", price: 15.99, img: "images/Vegeta.gif", category: "Anime"},
    {name: "Chi-Chi", price: 15.99, img: "images/Chi-Chi.gif", category: "Anime"},
    {name: "Gohan", price: 15.99, img: "images/Gohan.gif", category: "Anime"},
    {name: "Pickle-o", price: 15.99, img: "images/Pickle-o.jpg", category: "Anime"},
    {name: "Cat", price: 15.99, img: "images/Cat.gif", category: "Anime"},
];

let stuff_u_buy = [];
let cart_total = 0;

function find_product(name){
    return product.find((item) => item.name == name);
}

function buying(amount, name){
  const thing = find_product(name);
  if (!thing) return;

  let cartItem = stuff_u_buy.find((item) => item.name === name);
  
  if (cartItem) {
    cartItem.amount += amount; // Adds to existing amount
  } else {
    stuff_u_buy.push({ name: thing.name, price: thing.price, amount: amount });
  }

  cart_total += thing.price * amount;
}

/*function removing(amount, name, thing){
  let cartItem = stuff_u_buy.find((item) => item.name === name);
  if (!cartItem) return;

    let amountToRemove = Math.min(amount, cartItem.amount);

    cartItem.amount -= amountToRemove;
    cart_total -= cartItem.price * amountToRemove;

  if (cartItem.amount <= 0) {
    stuff_u_buy = stuff_u_buy.filter((item) => item.name !== name);
  }
}*/

console.log(stuff_u_buy);
let result = Math.abs(cart_total).toFixed(2); 
console.log(`Carts total price: ${result}`);

function renderCart() {
  const cartList = document.getElementById("cart-items");
  cartList.innerHTML = "";

  stuff_u_buy.forEach((item) => {
  const itemTotal = (item.price * item.amount).toFixed(2);
  cartList.insertAdjacentHTML(
    "beforeend",
    `<li class="items-in-cart">
      ${item.name} — $${item.price} x${item.amount} = $${itemTotal}
      <button class="RemoveButton" data-item="${item.name}">Remove 1🗑️</button>
    </li>`
  );
});
    cartList.insertAdjacentHTML(
    "beforeend",
    `<li class="Cart_Total">Total: $${Math.abs(cart_total).toFixed(2)}</li>`
  );

  Array.from(cartList.getElementsByClassName("RemoveButton")).forEach((button) => {
      button.addEventListener("click", function (event) {
        const card = event.target.closest(".card");
        const itemName = event.target.getAttribute("data-item");

        removing(1, itemName);

        const cartItem = stuff_u_buy.find((item) => item.name === itemName);
        const currentAmount = cartItem ? cartItem.amount : 0;
        card.querySelector(".amount-display").textContent = `amount: ${currentAmount}`;

        renderCart();
        
        console.log("Cart: ", stuff_u_buy);
        console.log(`Cart's total price: $${Math.abs(cart_total).toFixed(2)}`);
  });
  })

}

function removing(amount, name, thing){
  let cartItem = stuff_u_buy.find((item) => item.name === name);
  if (!cartItem) return;

    let amountToRemove = Math.min(amount, cartItem.amount);

    cartItem.amount -= amountToRemove;
    cart_total -= cartItem.price * amountToRemove;

  if (cartItem.amount <= 0) {
    stuff_u_buy = stuff_u_buy.filter((item) => item.name !== name);
  }
}


function inject(item) {
  const container = document.querySelector(".container");
  container.insertAdjacentHTML(
    "beforeend",
    `<div class="card" data-item="${item.name}" data-category="${item.category}">
        <h2 class="StandardText">${item.name}</h2>
        <img class = "Image" src="${item.img}" alt="" />
        <p class="text1">price: ${item.price}</p>
        <p class="text1 amount-display">amount: ${item.amount || 0}</p>
        <button class="StandardButton">Add to Cart</button>
        <button class="RemoveButton">Remove 🗑️</button>
      </div> `,
  );

}
for (let l = 0; l < product.length; l++)
  inject(product[l])

const buttons = document.querySelectorAll(".StandardButton");
buttons.forEach((button) =>
  button.addEventListener("click", function (event) {
    const card = event.target.closest(".card");
    const itemName = event.target.closest(".card").getAttribute("data-item");

    console.log("Clicked item name:", JSON.stringify(itemName));
    buying(1, itemName);

    const cartItem = stuff_u_buy.find((item) => item.name === itemName);
    const currentAmount = cartItem ? cartItem.amount : 0;
    card.querySelector(".amount-display").textContent = `amount: ${currentAmount}`;

    console.log("Cart: ", stuff_u_buy);
    console.log(`Cart's total price: $${Math.abs(cart_total).toFixed(2)}`);

    renderCart();


  })
);

const removeButtons = document.querySelectorAll(".RemoveButton");


removeButtons.forEach((button) =>
  button.addEventListener("click", function (event) {
    const card = event.target.closest(".card");
    const itemName = card.getAttribute("data-item");

    removing(1, itemName);

    const cartItem = stuff_u_buy.find((item) => item.name === itemName);
    const currentAmount = cartItem ? cartItem.amount : 0;
    card.querySelector(".amount-display").textContent = `amount: ${currentAmount}`;

    renderCart();
    
    console.log("Cart: ", stuff_u_buy);
    console.log(`Cart's total price: $${Math.abs(cart_total).toFixed(2)}`);
  })
);


/*document.querySelector("form").addEventListener("submit",function
(event) {
  event.preventDefault();
  let cpn = document.querySelector("#coupon").value;
  console.log(cpn)
});*/

let isCartVisible = false;

function showCard() {
  document.querySelector(".cart").style.visibility= "visible";
}
function hideCard() {
  document.querySelector(".cart").style.visibility= "hidden";
}
//showCard();




document.getElementById("Render-Cart").addEventListener("click", function(event){
  if (isCartVisible) {
    hideCard();
    isCartVisible = false;
  } else {
    renderCart();
    showCard();
    isCartVisible = true;
  }
});

function filterByCat(category) {
  document.querySelectorAll(".card").forEach((card) => {
    let cardCat = card.getAttribute("data-category");
    if (category === cardCat || category === "all") {
      card.style.display = "";
    } else {
      card.style.display = "none";
    }
  });
}
filterByCat("all");

Array.from(document.getElementsByClassName("filter-button")).forEach((button) =>{
  button.addEventListener("click", function(event){
    
    filterByCat(event.target.getAttribute("data-filter"));
  })
})