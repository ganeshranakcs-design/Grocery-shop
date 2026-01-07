const products = [
  { id: 1, name: "Organic Bananas", price: 0.99, img: "banana.jpg" },
  { id: 2, name: "Fresh Milk", price: 3.50, img: "milk.jpg" },
  { id: 3, name: "Whole Wheat Bread", price: 2.25, img: "bread.jpg" }
];

let cart = JSON.parse(localStorage.getItem('grocery-cart')) || [];

function displayProducts() {
  const container = document.getElementById('product-list');
  container.innerHTML = products.map(p => `
    <div class="product-card">
      <h3>${p.name}</h3>
      <p>$${p.price.toFixed(2)}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `).join('');
}

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  updateUI();
}

function updateUI() {
  localStorage.setItem('grocery-cart', JSON.stringify(cart));
  document.getElementById('cart-count').innerText = cart.length;
  const total = cart.reduce((sum, item) => sum + item.price, 0);
  document.getElementById('cart-total').innerText = total.toFixed(2);
}

displayProducts();
updateUI();