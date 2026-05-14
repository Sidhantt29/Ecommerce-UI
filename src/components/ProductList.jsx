function ProductList({items}) {
  return <div>
    <ul>
      {items.map((product) => (
        <li key={product.id}>
          {product.name} -{product.category}
        </li>
      ))
      
      }
    </ul>

  </div>
}
export default ProductList;