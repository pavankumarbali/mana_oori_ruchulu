// ==========================
// Data
// ==========================
let dishes = [
  {
    dish: "Biryani",
    varieties: [
      { name: "Hyderabadi Chicken Biryani", price: 250, image: "./assets/Screenshot 2025-08-11 141538.png" },
      { name: "Hyderabadi Mutton Biryani", price: 300, image: "./assets/Screenshot 2025-08-11 141538.png" },
      { name: "Veg Dum Biryani", price: 180, image: "./assets/Screenshot 2025-08-11 141525.png" },
      { name: "Paneer Biryani", price: 200, image: "./assets/Screenshot 2025-08-11 141515.png" },
      { name: "Gongura Chicken Biryani", price: 270, image: "./assets/Screenshot 2025-08-11 141515.png" },
      { name: "Prawns Biryani", price: 320, image: "./assets/Screenshot 2025-08-11 141432.png" },
      { name: "Egg Biryani", price: 160, image: "./assets/Screenshot 2025-08-11 141432.png" },
      { name: "Fish Biryani", price: 280, image: "./assets/body_of_page.jpg" },
      { name: "Kaju Biryani", price: 230, image: "./assets/Screenshot 2025-08-11 141417.png" },
      { name: "Special Family Pack Biryani", price: 600, image: "./assets/item3.jpeg" }
    ]
  },
  {
    dish: "Starters",
    varieties: [
      { name: "Chicken 65", price: 180, image: "./assets/drink2.jpeg" },
      { name: "Paneer Tikka", price: 150, image: "./assets/item10.jpeg" },
      { name: "Veg Manchurian", price: 140, image: "./assets/item5.jpeg" }
    ]
  },
  {
    dish: "Drinks",
    varieties: [
      { name: "Fresh Lime Soda", price: 60, image: "./assets/drink1.jpeg" },
      { name: "Mango Lassi", price: 90, image: "./assets/drink2.jpeg" },
      { name: "Buttermilk", price: 50, image: "./assets/drink6.jpeg" },
      { name: "Buttermilk", price: 50, image: "./assets/drink7.jpeg" },
      { name: "Buttermilk", price: 50, image: "./assets/drink6.jpeg" }
    ]
  },
  {
    dish: "Desserts",
    varieties: [
      { name: "Gulab Jamun", price: 80, image: "./assets/desert1.jpg" },
      { name: "Double Ka Meetha", price: 120, image: "./assets/desert2.jpeg" },
      { name: "Qubani Ka Meetha", price: 150, image: "./assets/desert3.jpeg" }
    ]
  }
];

// ==========================
// Orders (persistent)
// ==========================
let orders = JSON.parse(localStorage.getItem("orders") || "[]");

// ==========================
// DOMContentLoaded
// ==========================
window.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("categories")) {
    renderCategories();
    renderItems(dishes[0].varieties); // Default: show Biryani items
  }
  if (document.querySelector(".my_order")) {
    displayOrders();
  }
});

// ==========================
// Rendering Functions
// ==========================

// Render dish categories
function renderCategories() {
  let catBox = document.getElementById("categories");
  catBox.innerHTML = "";
  dishes.forEach((cat) => {
    let btn = document.createElement("button");
    btn.classList.add("category-btn");
    btn.innerText = cat.dish;
    btn.onclick = () => renderItems(cat.varieties);
    catBox.appendChild(btn);
  });
}

// Render items for selected category
function renderItems(items) {
  let container = document.getElementById("itemsList");
  container.innerHTML = "";

  items.forEach(item => {
    let div = document.createElement("div");
    div.classList.add("item-card");

    // Prepare URL params for orderdetails.html
    const params = new URLSearchParams({
      name: item.name,
      price: item.price,
      image: item.image
    }).toString();

    div.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div class="item-info">
        <h3>${item.name}</h3>
        <button 
          type="button"
          onclick="window.location.href='orderdetails.html?${params}'"
          style="color: white; background: brown; padding: 8px 12px; border: none; border-radius: 5px;">
          View Details
        </button>
      </div>
    `;
    container.appendChild(div);
  });
}

// Show details & order form
function showDetails(name, price, image) {
  let detailBox = document.getElementById("itemDetails");
  detailBox.innerHTML = `
    <h2>${name}</h2>
    <img src="${image}" alt="${name}" style="width:200px; height:auto;">
    <p>Price: ₹${price}</p>
    <label>Quantity:</label>
    <input type="number" id="quantity" value="1" min="1" onchange="updateTotal(${price})">
    <p id="totalPrice">Total: ₹${price}</p>
    <label>Delivery Location:</label>
    <input type="text" id="location" placeholder="Enter your location">
    <button onclick="placeOrder('${name}', ${price})">Order</button>
  `;
}

// Update total price
function updateTotal(price) {
  let qty = document.getElementById("quantity").value;
  let total = qty * price;
  document.getElementById("totalPrice").innerText = "Total: ₹" + total;
}

// ==========================
// Order Logic
// ==========================
function placeOrder(name, price) {
  const qtyEl = document.getElementById("quantity");
  const locEl = document.getElementById("location");
  const qty = parseInt(qtyEl?.value, 10) || 0;
  const location = (locEl?.value || "").trim();

  if (!qty || qty < 1) {
    alert("Please enter a valid quantity (1 or more).");
    return;
  }
  if (location === "") {
    alert("Please enter your delivery location!");
    return;
  }

  const total = qty * Number(price);
  const order = {
    dish: name,
    quantity: qty,
    price: Number(price),
    total: total,
    location: location,
    time: new Date().toLocaleString()
  };

  orders.push(order);
  localStorage.setItem("orders", JSON.stringify(orders));

  alert(`You ordered:\n${name}\nQuantity: ${qty}\nTotal: ₹${total}\nLocation: ${location}`);
  console.log("All Orders:", orders);
}
let my_orders=[]
let ors=document.getElementById("placeOrder");
my_orders.push("ors");
 function updateTotal(price) {
        let qty = document.getElementById("quantity").value;
        let total = qty * price;
        document.getElementById("totalPrice").innerText = "Total: ₹" + total;
      }
      function placeOrder(name, price) {
        const qtyEl = document.getElementById("quantity");
        const locEl = document.getElementById("location");
        const qty = parseInt(qtyEl?.value, 10) || 0;
        const location = (locEl?.value || "").trim();

        if (!qty || qty < 1) {
          alert("Please enter a valid quantity (1 or more).");
          return;
        }
        if (location === "") {
          alert("Please enter your delivery location!");
          return;
        }

        const total = qty * Number(price);
        alert(`You ordered:\n${name}\nQuantity: ${qty}\nTotal: ₹${total}\nLocation: ${location}`);
      }


