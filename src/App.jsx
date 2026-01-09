import Books from "./Books";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
// import Register from "./auth/Register";
// import Login from "./auth/Login";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path= "/" element= {<Books/>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
)};