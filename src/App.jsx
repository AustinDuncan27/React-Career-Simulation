import Books from "./Books";
import Login from "./auth/Login";
import BookDetails from "./BookDetails";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import Register from "./auth/Register";

// import Register from "./auth/Register";
// import Login from "./auth/Login";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path= "/" element= {<Books/>} />
          <Route path= "/books/:id" element= {<BookDetails/>}/> 
          <Route path= "/login" element= {<Login/>}/>
          <Route path= "/register" element={<Register/>}/>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
)};