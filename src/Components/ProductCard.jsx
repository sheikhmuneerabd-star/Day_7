
function ProductCard({ item }) {
  return (
    <div className='card shadow'>
        <img src={item.images[0]} className="card-img-top" />
        <div className="card-body">
            <h4 className="card-title">{item.title}</h4>
            <p className='text-success fw-bold'>Rs: {item.price}</p>
            <button className='btn btn-primary w-100'>Buy</button>
        </div>
    </div>
  )
}

export default ProductCard