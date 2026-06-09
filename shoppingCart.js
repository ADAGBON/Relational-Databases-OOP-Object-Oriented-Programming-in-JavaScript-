// ─── Classes ───────────────────────────────────────────────────────────────

class Product {
  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;
  }
}

class ShoppingCartItem {
  constructor(product, quantity = 1) {
    this.product = product;
    this.quantity = quantity;
  }

  getTotalPrice() {
    return this.product.price * this.quantity;
  }
}

class ShoppingCart {
  constructor() {
    this.items = [];
  }

  getTotalItems() {
    return this.items.reduce((sum, item) => sum + item.quantity, 0);
  }

  addItem(product, quantity = 1) {
    const existing = this.items.find((i) => i.product.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push(new ShoppingCartItem(product, quantity));
    }
  }

  removeItem(productId) {
    const index = this.items.findIndex((i) => i.product.id === productId);
    if (index !== -1) {
      this.items.splice(index, 1);
    }
  }

  displayCart() {
    if (this.items.length === 0) {
      console.log("Cart is empty.");
      return;
    }

    console.log("─".repeat(45));
    console.log(" Shopping Cart");
    console.log("─".repeat(45));

    this.items.forEach((item) => {
      console.log(
        `  ${item.product.name.padEnd(15)} x${item.quantity}  →  $${item.getTotalPrice().toFixed(2)}`
      );
    });

    const cartTotal = this.items.reduce(
      (sum, item) => sum + item.getTotalPrice(),
      0
    );

    console.log("─".repeat(45));
    console.log(`  Total items : ${this.getTotalItems()}`);
    console.log(`  Cart total  : $${cartTotal.toFixed(2)}`);
    console.log("─".repeat(45));
  }
}

// ─── Test ───────────────────────────────────────────────────────────────────

// 1. Create products
const baskets = new Product(1, "Baskets", 100);
const socks   = new Product(2, "Socks",    20);
const bag     = new Product(3, "Bag",      50);

// 2. Create a shopping cart
const cart = new ShoppingCart();

// 3. Add items to the cart
cart.addItem(baskets, 1);
cart.addItem(socks, 1);
cart.addItem(bag, 1);
cart.addItem(socks, 2); // adds 2 more socks → quantity becomes 3

// 4. Display the cart
console.log("\n=== After adding items ===");
cart.displayCart();

// 5. Remove an item from the cart
cart.removeItem(2); // remove Socks

console.log("\n=== After removing Socks ===");
cart.displayCart();
