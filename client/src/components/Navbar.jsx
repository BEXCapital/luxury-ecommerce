function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-brand">TRUE RELIGION</div>
      <ul className="navbar-links">
        <li><a href="/">Home</a></li>
        <li><a href="/products">Shop</a></li>
        <li><a href="/cart">Cart</a></li>
        <li><a href="/login">Login</a></li>
        <li><a href="/admin">Admin</a></li>
      </ul>
    </nav>
  )
}

export default Navbar
