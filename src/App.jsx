import { Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import Books from "./Books";
import Login from "./auth/Login";
import BookDetails from "./BookDetails";
import Register from "./auth/Register";
import Profile from "./Profile";

// import Register from "./auth/Register";
// import Login from "./auth/Login";

export default function App() {
  return (
    <>
        <Navbar/>
        <Routes>
          <Route path= "/" element= {<Books/>} />
          <Route path= "/books/:id" element= {<BookDetails/>}/> 
          <Route path= "/login" element= {<Login/>}/>
          <Route path="/register" element={<Register/>}/>
          <Route path="/profile" element= { <Profile/>}/>
        </Routes>
    </>
  );
}    
