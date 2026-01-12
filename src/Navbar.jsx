import { Link } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";

export default function Navbar() {
  const auth = useAuth();
  const token= auth.token;
  const logout= auth.logout;

  return (
    <nav>
        <h2>Book Buddy</h2>
        <>
          <Link to= "/">Books</Link>
          {!token && (
            <>
              <Link to= "/login">Log in</Link>
            </>
          )}
          {token && (
            <>
              <Link to= "/profile">Profile</Link>
              <button onClick={logout}>Log Out</button>
            </>
          )} 
        </>
    </nav>
  );
}
// export default function Navbar() {
//   return (
//     <nav>
//       <h1>Test NavBar</h1>
//       <p>Books | log in</p>
//     </nav>
//   )
// }
