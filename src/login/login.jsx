import { useState } from "react";
import { useNavigate } from "react-router-dom";
function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate()


  function handlelogin() {
    if (username === "shiyana" && password === "123") {
      navigate("/Home");
    } else {
      navigate("/")
    }
  }
  return (
    <div>
      <p>login</p>
      <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} placeholder="username" /><br></br>
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="passwored" /><br></br>
      <button onclick={handlelogin}>
        submit
      </button>
    </div>
  );
}
export default Login;

