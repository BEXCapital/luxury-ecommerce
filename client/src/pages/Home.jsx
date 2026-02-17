function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1>DEFINING AMERICAN LUXURY</h1>
          <p>Premium denim crafted for the modern lifestyle</p>
          <a href="/products">
            <button className="btn btn-primary">Shop Collection</button>
          </a>
        </div>
      </section>
      <section className="page">
        <h2 className="page-title">Featured Collection</h2>
        <div className="products-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} className="product-image" />
              <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

const products = [
  { id: 1, name: 'Super T High Rise Skinny', price: 198, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400' },
  { id: 2, name: 'Bella High Rise Straight', price: 228, image: 'https://images.unsplash.com/photo-1582552938357-32b906df40cb?w=400' },
  { id: 3, name: 'Marlow Bootcut', price: 248, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=400' },
  { id: 4, name: 'Sofia High Rise Skinny', price: 218, image: 'https://images.unsplash.com/photo-1565084888279-aca607ecce0c?w=400' }
]

export default Home
