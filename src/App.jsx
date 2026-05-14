import { useState } from "react";
import CatagoryButton from "./components/CatagoryButton";
import ProductList from "./components/ProductList";

function App() {
  const [selectedCatagory, setSelectedCategory] = useState("All");

  const products = [
    { id: 1, name: "iPhone 15", category: "Electronics" },
    { id: 2, name: "T-Shirt", category: "Clothes" },
    { id: 3, name: "Harry Potter Book", category: "Books" },
    { id: 4, name: "Laptop", category: "Electronics" },
    { id: 5, name: "Jeans", category: "Clothes"},
  ];

  const filteredProduct =
    selectedCatagory === "All"
      ? products
      : products.filter((product) => product.category === selectedCatagory);
  return (
    <div className="container">
      <h1>Product App</h1>
      <CatagoryButton setSelectedCategory={setSelectedCategory} />
      <ProductList items = {filteredProduct}/>
    </div>
  );
}

export default App;
