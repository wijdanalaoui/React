import product from './Product.js'
export default function Image(){
    return (
        <img
      className="card-img-top product-image"
      src={product.image}
      alt={product.name}
    />
    )
}