function Login() {
  return (
    <section className="page-section login-page">
      <h2>Login</h2>
      <p>Enter your credentials to access the admin panel or member dashboard.</p>
      <form className="login-form">
        <label>
          Email
          <input type="email" placeholder="you@example.com" />
        </label>
        <label>
          Password
          <input type="password" placeholder="••••••••" />
        </label>
        <button type="submit">Sign In</button>
      </form>
    </section>
  );
}

export default Login;
