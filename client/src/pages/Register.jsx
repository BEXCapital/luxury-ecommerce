function Register() {
  return (
    <div className="page">
      <h1 className="page-title">Create Account</h1>
      <div className="form-container">
        <form>
          <div className="form-group">
            <label>First Name</label>
            <input type="text" placeholder="John" />
          </div>
          <div className="form-group">
            <label>Last Name</label>
            <input type="text" placeholder="Doe" />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="your@email.com" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" />
          </div>
          <button type="submit" className="btn btn-primary">Create Account</button>
        </form>
      </div>
    </div>
  )
}

export default Register
