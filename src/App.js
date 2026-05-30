function App() {
  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "50px",
        fontFamily: "Arial"
      }}
    >
      <h1>User Management System</h1>

      <h3>Spring Boot + JWT Authentication</h3>

      <div
        style={{
          width: "300px",
          margin: "auto",
          padding: "20px",
          border: "1px solid gray",
          borderRadius: "10px"
        }}
      >
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Email"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px"
          }}
        />

        <input
          type="password"
          placeholder="Password"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px"
          }}
        />

        <button
          style={{
            padding: "10px 20px"
          }}
        >
          Login
        </button>
      </div>

      <br />

      <h3>Roles Supported</h3>

      <p>Admin</p>
      <p>Manager</p>
      <p>User</p>
    </div>
  );
}

export default App;
