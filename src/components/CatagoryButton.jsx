function CatagoryButton ({setSelectedCategory}) {
  return <div>
    <button onClick={() => setSelectedCategory("All")}>All</button>
    <button onClick={() => setSelectedCategory("Electronics")}>Electronics</button>
    <button onClick={() => setSelectedCategory("Clothes")}>Clothes</button>
    <button onClick={() => setSelectedCategory("Books")}>Books</button>

  </div>
}

export default CatagoryButton 