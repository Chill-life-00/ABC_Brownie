// ADD TO CART
function addToCart(name, price) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ name, price });
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(name + " added to cart!");
}

// LOAD CART
// SAFE LOAD CART (no conflicts)
function loadCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  let cartDiv = document.getElementById("cartItems");
  let totalDiv = document.getElementById("total");

  if (!cartDiv || !totalDiv) return;

  cartDiv.innerHTML = "";
  let total = 0;

  if (cart.length === 0) {
    cartDiv.innerHTML = "<p>Your cart is empty 🛒</p>";
    totalDiv.innerText = "";
    return;
  }

  cart.forEach((item, index) => {
    let div = document.createElement("div");

    div.innerHTML = `
      <p>${item.name} - ₹${item.price}</p>
      <button onclick="removeItem(${index})">Remove ❌</button>
    `;

    cartDiv.appendChild(div);
    total += item.price;
  });

  totalDiv.innerText = "Total: ₹" + total;
}

// REMOVE ITEM
function removeItem(index) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

// CLEAR CART
function clearCart() {
  localStorage.removeItem("cart");
  loadCart();
}

// IMPORTANT: USE DOMContentLoaded (NOT window.onload)
document.addEventListener("DOMContentLoaded", loadCart);

// CHECKOUT
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("checkoutForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let name = document.getElementById("name").value.trim();
      let phone = document.getElementById("phone").value.trim();
      let address = document.getElementById("address").value.trim();
      let payment = document.getElementById("payment").value;
      let screenshot = document.getElementById("screenshot").files[0];
      let msg = document.getElementById("orderMsg");

      // VALIDATIONS
      let namePattern = /^[A-Za-z ]{3,}$/;
      let phonePattern = /^[6-9]\d{9}$/;

      if (!name.match(namePattern)) {
        msg.style.color = "red";
        msg.innerText = "Enter valid name (min 3 letters)";
        return;
      }

      if (!phone.match(phonePattern)) {
        msg.style.color = "red";
        msg.innerText = "Enter valid 10-digit phone number";
        return;
      }

      if (address.length < 10) {
        msg.style.color = "red";
        msg.innerText = "Address must be at least 10 characters";
        return;
      }

      if (payment === "") {
        msg.style.color = "red";
        msg.innerText = "Select payment method";
        return;
      }

      if (payment === "UPI" && !screenshot) {
        msg.style.color = "red";
        msg.innerText = "Upload payment screenshot for UPI";
        return;
      }

      // GET CART
      let cart = JSON.parse(localStorage.getItem("cart")) || [];
      let orderDetails = cart.map(item => item.name + " ₹" + item.price).join(", ");

      // WHATSAPP MESSAGE
      let whatsappMsg =
        `🧾 *New Order - ABC Brownie*%0A%0A` +
        `👤 Name: ${name}%0A` +
        `📞 Phone: ${phone}%0A` +
        `🏠 Address: ${address}%0A` +
        `💳 Payment: ${payment}%0A` +
        `🛒 Items: ${orderDetails}`;

      // YOUR WHATSAPP NUMBER (CHANGE THIS)
      let yourNumber = "919353766218";

      let url = `https://wa.me/${yourNumber}?text=${whatsappMsg}`;

      // SUCCESS MESSAGE
      msg.style.color = "green";
      msg.innerText = "Redirecting to WhatsApp...";

      // OPEN WHATSAPP
      window.open(url, "_blank");

      // CLEAR CART
      localStorage.removeItem("cart");
    });
  }
});
// CONTACT FORM
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      let email = document.getElementById("email").value;
      let message = document.getElementById("formMessage");

      let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

      if (!email.match(pattern)) {
        message.style.color = "red";
        message.innerText = "Invalid email!";
      } else {
        message.style.color = "green";
        message.innerText = "Message sent!";
      }
    });
  }
});

// FEEDBACK
function submitFeedback() {
  let text = document.getElementById("feedbackText").value;
  let msg = document.getElementById("feedbackMsg");

  if (text.trim() === "") {
    msg.style.color = "red";
    msg.innerText = "Write feedback!";
  } else {
    msg.style.color = "green";
    msg.innerText = "Thanks for feedback!";
  }
}

// FLOAT CART
function goToCart() {
  window.location.href = "cart.html";
}

// DARK MODE
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  localStorage.setItem("darkMode",
    document.body.classList.contains("dark-mode"));
}

// LOAD DARK MODE
window.addEventListener("load", () => {
  if (localStorage.getItem("darkMode") === "true") {
    document.body.classList.add("dark-mode");
  }
});