
import HeaderSearch from "./HeaderSearch";
import "./StartingPage.css";
import { useNavigate } from "react-router-dom";
const StartingHeader = () => {
  const navigate = useNavigate();
  return (
    <header className="header">
      <div className="header-left">
        <img src="/assets/logo.png" alt="Logo" className="logo" />
        <h1 className="title" style={{cursor : "pointer"}}>Alikala</h1>
      </div>

      <nav className="header-center">
        <h2 className="nav-item" onClick={() => navigate("/shoes")}>Shoes</h2>
        <h2 className="nav-item" onClick={() => navigate("/shirts")}>Shirts</h2>
        <h2 className="nav-item" onClick={() => navigate("/shorts")}>Shorts</h2>
      </nav>

      <div className="header-right">
        <HeaderSearch/>
      </div>
    </header>
  );
};

export default StartingHeader;
