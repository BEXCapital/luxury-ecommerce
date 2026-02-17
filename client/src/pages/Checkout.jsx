function Checkout() {
  return (
    <div className="page">
      <h1 className="page-title">Checkout</h1>
      <div className="form-container">
        <form>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="your@email.com" />
          </div>
          <div className="form-group">
            <label>Shipping Address</label>
            <input type="text" placeholder="123 Main St" />
          </div>
          <button type="submit" className="btn btn-primary">Place Order</button>
        </form>
      </div>
    </div>
  )
}

export default Checkout
