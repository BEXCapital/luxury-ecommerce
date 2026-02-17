function Login() {
  return (
    <div className="page">
      <h1 className="page-title">Login</h1>
      <div className="form-container">
        <form>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="your@email.com" />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="••••••••" />
          </div>
          <button type="submit" className="btn btn-primary">Sign In</button>
        </form>
      </div>
    </div>
  )
}

export default Login
