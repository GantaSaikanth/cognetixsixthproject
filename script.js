
const restaurants = [
  {
    id: 1,
    name: "Spice Hub",
    cuisine: "Indian",
    rating: 4.5,
    image: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1767780739/80f0c98a-9559-4aa7-a69c-4d500799fbbc_408177_yefpcj.avif",
    deliveryTime: "30 mins",
    menu: [
      { id: 101, image: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1767782545/185b654c-4ff2-42ca-991e-11caf0781cb5_9fd71142-80db-4471-bec2-f80db3b1e08f_zkzbtc.avif", name: "Paneer Tikka", price: 250 },
      { id: 102, image: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1767782545/185b654c-4ff2-42ca-991e-11caf0781cb5_9fd71142-80db-4471-bec2-f80db3b1e08f_zkzbtc.avif", name: "Butter Naan", price: 40 }
    ]
  },
  {
    id: 2,
    name: "Pizza Corner",
    cuisine: "Italian",
    rating: 4.2,
    image: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1767780739/7ebfac9e-877d-4737-882f-bd72d9d07650_487214_tokppx.avif",
    deliveryTime: "33 mins",
    menu: [
      { id: 201, image: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1767782545/185b654c-4ff2-42ca-991e-11caf0781cb5_9fd71142-80db-4471-bec2-f80db3b1e08f_zkzbtc.avif", name: "Margherita", price: 300 },
      { id: 202, image: "https://res.cloudinary.com/dnvtpszvn/image/upload/v1767782545/185b654c-4ff2-42ca-991e-11caf0781cb5_9fd71142-80db-4471-bec2-f80db3b1e08f_zkzbtc.avif", name: "Pepperoni", price: 350 }
    ]
  }
];

const restaurantsEl = document.getElementById("restaurants")
const menuPageEl = document.getElementById("menuPage")
const backBtn = document.getElementById("backBtn")
const cartEl = document.getElementById("cart")
const cartButton = document.getElementById("cartButton");
const searchRestaurant = document.getElementById("searchRestaurant")

let cart = []

function renderRestaurants () {
  menuPageEl.classList.add("hidden")
  restaurantsEl.innerHTML = "<h1>Restaurants</h1>"

  restaurants.forEach(each => {
    const div = document.createElement("div");
    div.innerHTML = `
      <img class="res-image" src=${each.image} alt="restaurant-images"/>
      <div class="details-container">
        <h3>${each.name}</h3>
        <p>${each.cuisine}</p>
        <span>⭐ ${each.rating}</span> |
        <span>${each.deliveryTime}</span>
        <br />
        <button type="button" onclick="renderViewMenu(${each.id})">View Menu</button>
      </div>
    `
    div.classList.add("card")
    restaurantsEl.appendChild(div);
  })
}

function renderViewMenu(menu) {
  const restaurant = restaurants.find(each => each.id === menu)

  menuPageEl.innerHTML = `<button onclick="back()">← Back</button>
  <h1>${restaurant.name}</h1>
  `

  restaurant.menu.forEach(each => {
    const menuDiv = document.createElement("div")
    menuDiv.classList.add("menu-card")

    menuDiv.innerHTML = `
      <img class="res-image" src="${each.image}" />
      <div class="details-container">
        <h3>${each.name}</h3>
        <p>${each.price}₹</p>
        <button class="add-btn" onclick="addToCart(${each.id}, '${each.name}', '${each.image}', ${each.price})">Add to cart</button>
      </div>
    `
    menuPageEl.appendChild(menuDiv)
  })

  restaurantsEl.classList.add("hidden")
  menuPageEl.classList.remove("hidden")
}

function addToCart (dishId, dishName, dishImage, dishPrice) {
  const existingInCart = cart.find(each => each.id === dishId)

  if (existingInCart) {
    existingInCart.qty += 1
  }
  else {
    cart.push({id:dishId, name: dishName, dishImage, price: dishPrice, qty: 1 })
  }
  renderCart()
}

function removeFromCart (id) {
  cart = cart.filter(each => each.id !== id)
  renderCart()
}

function onAddDish(id) {
  const existingInCart = cart.find(each => each.id === id)

  if (existingInCart) {
    existingInCart.qty += 1
  }
  renderCart()
}

function onDeleteDish (id) {
  let update = cart.find(each => each.id === id)

  if (update.qty === 1) {
    removeFromCart(id)
  }
  else {
    update.qty -= 1
  }
  renderCart()
}

function renderCart () {
  cartEl.innerHTML = '<button onclick="onClickCloseBtn()">close</button>';

  if (cart.length === 0) {
    const emptyMsg = document.createElement("p");
    emptyMsg.innerText = "Your cart is empty";
    cartEl.appendChild(emptyMsg);
    return;
  }

  let subTotal = 0

  cart.forEach(each => {
    subTotal += each.price * each.qty
    const cartCont = document.createElement("div");
    cartCont.classList.add("menu-card")
    cartCont.innerHTML = `
      <img class="res-image" src=${each.dishImage} alt="cart-image" />
      <div class="details-container">
        <p>${each.name}</p>
        <button onclick="onDeleteDish(${each.id})">-</button>
        <span>${each.qty}</span>
        <button onclick="onAddDish(${each.id})">+</button>
        <button onclick="removeFromCart(${each.id})">X</button>
      </div>
    `

    cartEl.appendChild(cartCont);
  })
  const tax = subTotal * 0.05;
  const deliveryFee = 30;
  const total = subTotal + tax  + deliveryFee;

    cartEl.innerHTML += `
      <p>Subtotal: ₹${subTotal}</p>
      <p>Tax: ₹${tax.toFixed(0)}</p>
      <p>Delivery Fee: ₹${deliveryFee}</p>
      <p>Total: ₹${total.toFixed(0)}</p>
      <button onclick="openCheckout()">Checkout</button>
    `
}


function onClickCloseBtn () {
  cartEl.classList.toggle("hidden")
}


function back () {
  menuPageEl.classList.add("hidden");
  restaurantsEl.classList.remove("hidden")
}

const checkoutModal = document.getElementById("checkoutModal");
const checkoutItems = document.getElementById("checkoutItems");

function openCheckout() {
  checkoutItems.innerHTML = "";
  const checkoutSubtotal = document.getElementById("checkoutSubtotal")
  const checkoutTax = document.getElementById("checkoutTax")
  const checkoutTotal = document.getElementById("checkoutTotal")

  let subtotal = 0;

  cart.forEach(item => {
    subtotal += item.price * item.qty;
    checkoutItems.innerHTML += `
      <p>${item.name} × ${item.qty}</p>
    `;
  });

  const tax = subtotal * 0.05;
  const deliveryFee = 30;
  const total = subtotal + tax + deliveryFee;

  checkoutSubtotal.textContent = subtotal;
  checkoutTax.textContent = tax.toFixed(0);
  checkoutTotal.textContent = total.toFixed(0);

  checkoutModal.classList.remove("hidden");
}
function confirmOrder() {
  checkoutModal.classList.add("hidden");
  const successModal = document.getElementById("successModal")
  const orderId = document.getElementById("orderId")
  const estimated = document.getElementById("estimated")
  successModal.classList.remove("hidden");

  estimated.textContent = `Estimated: 30 mins`

  orderId.textContent =
    "FD" + Math.floor(Math.random() * 100000);
}
function closeCheckout() {
  checkoutModal.classList.add("hidden");
}

function closeSuccess() {
  successModal.classList.add("hidden");
  cart = [];
  renderCart();
  cartEl.classList.add("hidden");
}



renderRestaurants()
renderCart()

cartButton.addEventListener("click", onClickCloseBtn)
searchRestaurant.addEventListener("input", () => {
  
})