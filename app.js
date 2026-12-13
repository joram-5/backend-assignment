const express = require("express");
const app = express();

app.use(express.json());

let products = [];
let nextId = 1;

app.get("/", (req, res) => {
  res.send("My product API is working");
});

app.post("/products", (req, res) => {
  const { name, description, price, category, brand, quantity, color, rating } = req.body || {};

  if (!name || price === undefined) {
    return res.status(400).json({ message: "name and price are required" });
  }

  const product = {
    id: nextId++,
    name,
    description,
    price,
    category,
    brand,
    quantity,
    color,
    rating,
    inStock: quantity > 0,
    createdAt: new Date().toISOString(),
  };

  products.push(product);
  res.status(201).json(product);
});

// Get all products
app.get("/products", (req, res) => {
  res.json(products);
});

// Get one product by ID
app.get("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  res.json(product);
});

// Update a product
app.put("/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  const { name, description, price, category, brand, quantity, color, rating } = req.body || {};

  if (name !== undefined) product.name = name;
  if (description !== undefined) product.description = description;
  if (price !== undefined) product.price = price;
  if (category !== undefined) product.category = category;
  if (brand !== undefined) product.brand = brand;
  if (quantity !== undefined) {
    product.quantity = quantity;
    product.inStock = quantity > 0;
  }
  if (color !== undefined) product.color = color;
  if (rating !== undefined) product.rating = rating;

  res.json(product);
});

// Delete a product
app.delete("/products/:id", (req, res) => {
  const index = products.findIndex((p) => p.id === Number(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "Product not found" });
  }

  const deleted = products.splice(index, 1);
  res.json({ message: "Product deleted", product: deleted[0] });
});

app.listen(5123, () => {
  console.log("Server running on port 5123");
});