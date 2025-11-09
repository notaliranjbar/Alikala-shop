import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import StartingPage from "./StartingPage/StartingPage";
import ProductPage from "./ProductPage/ProductPage";
import ShirtsPage from "./ShirtsPage/ShirtsPage";
import ShortsPage from "./ShortsPage/ShortsPage";
import ShoesPage from "./ShoesPage/ShoesPage";
import BagPage from "./BagPage/BagPage";
import SignupPage from "./SignupPage/SignupPage";
import LoginPage from "./LoginPage/LoginPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<StartingPage />} />
        <Route path="/product/:title" element={<ProductPage />} />
        <Route path="/shirts" element={<ShirtsPage />} />
        <Route path="/shorts" element={<ShortsPage />} />
        <Route path="/shoes" element={<ShoesPage />} />
        <Route path="/bag" element={<BagPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </Router>
  );
}

export default App;
