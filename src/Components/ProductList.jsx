import ProductCard from "./ProductCard"

function ProductList({ productData }) {
  return (
    <div className="container">
        <div className="row">
            {
                productData.map((item) => (
                    <div className="col-3" key={item.id}>
                        <ProductCard item={item} />
                    </div>
                ))
            }
        </div>
    </div>
  )
}

export default ProductList