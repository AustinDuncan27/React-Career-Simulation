import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";


export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  function handleSubmit (e) {
    e.preventDefault();

    register({ email, password });
    navigate("/");
  }

  return (
    <main>
      <h1>Create a Readers Profile!!!</h1>
      <form onSubmit={handleSubmit}>
        <label>
          Username
        </label>
          <input 
          placeholder="Email" 
          value={email} 
          onChange={(e)=>setEmail(e.target.value)}
          />
          <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          />

          <button>Register</button>
        
        </form>
    </main>
  );
}