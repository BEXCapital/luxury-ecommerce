const products = [
  { id: 1, name: 'Super T High Rise Skinny', price: 198, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400', description: 'Premium high rise skinny jeans with signature Super T stitching.' },
  { id: 2, name: 'Bella High Rise Straight', price: 228, image: 'https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=400', description: 'Elegant high rise straight leg jeans for effortless style.' },
  { id: 3, name: 'Marlow Bootcut', price: 248, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400', description: 'Classic bootcut jeans with premium stretch denim.' },
  { id: 4, name: 'Sofia High Rise Skinny', price: 218, image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=400', description: 'Ultra-soft skinny jeans with exceptional comfort.' },
  { id: 5, name: 'Lux Core Slim', price: 188, image: 'https://images.unsplash.com/photo-1604176354204-9268737828e4?w=400', description: 'Modern slim fit with premium quality denim.' },
  { id: 6, name: 'Heritage Straight', price: 258, image: 'https://images.unsplash.com/photo-1560243563-062bfc001d68?w=400', description: 'Vintage-inspired straight leg with modern appeal.' },
  { id: 7, name: 'Echo Wide Leg', price: 238, image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400', description: 'Contemporary wide leg pants for bold statements.' },
  { id: 8, name: 'Core Cropped', price: 178, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400', description: 'Perfectly cropped jeans for warm weather style.' }
]

function Products() {
  return (
    <div className="page">
      <h1 className="page-title">All Products</h1>
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <a href={`/products/${product.id}`}>
              <img src={product.image} alt={product.name} className="product-image" />
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">${product.price}</p>
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products
