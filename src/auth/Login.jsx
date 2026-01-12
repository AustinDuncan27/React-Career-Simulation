import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";


export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState('')

  async function handleSubmit(e) {
    e.preventDefault();

    login ({email, password});
    navigate("/");
  }

  return (
    <main>
      <h1>Log in to your account</h1>
      <form onSubmit={handleSubmit}>
          <input 
            placeholder="Email" 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type= "password"
            placeholder="Password"
            value={password}
            onChange={(e)=> setPassword(e.target.value)}
          />
          <button>Log In</button>
      </form>
      <p>
        Need an account? click here! {" "}
        <Link to= "/register">Register Here</Link>
      </p>
    </main>
            );
          }