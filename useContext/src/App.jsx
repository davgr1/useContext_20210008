import "./App.css";
import { AuthProvider } from "./context/AuthContex";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Information from "../src/pages/Informacion";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./components/PrivateRoute";
 
function App() {
  return (
    <>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
              <Route path="/" element={<Login />} />
              <Route element={<PrivateRoute />}>
                <Route path="/Dashboard" element={<Dashboard />} />
              </Route>
              <Route path="/Informacion" element={<Information />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider> 
    </>
  )
}
export default App;