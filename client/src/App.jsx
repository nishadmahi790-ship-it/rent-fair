 import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Properties from "./pages/Properties";
import AddProperty from "./pages/AddProperty";
import TenantProfile from "./pages/TenantProfile";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/login" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/properties" element={<Properties />} />

        <Route path="/add-property" element={<AddProperty />} />

        <Route path="/tenant-profile" element={<TenantProfile />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;