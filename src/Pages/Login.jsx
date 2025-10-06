import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const [username, setUsername] = useState("");  // manage input
  const navigate = useNavigate(); // navigation hook

  const handleLogin = (e) => {
    e.preventDefault();

    if (!username) {
      alert("Please enter your username");
      return;
    }

    // Save username in localStorage
    localStorage.setItem("username", username);

    // Navigate to dashboard
    navigate("/dashboard");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Login Page</h2>
      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <br /><br />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
