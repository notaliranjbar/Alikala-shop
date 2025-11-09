import { useNavigate } from "react-router-dom";
import HeaderSearch from "../StartingPage/HeaderSearch";
import "../StartingPage/StartingPage.css";

const SignupPageHeader = () => {
  const navigate = useNavigate();

  return (
    <header className="header" style={{backgroundColor : "#5555555d" , paddingTop : "40px" , paddingBottom : "40px"}}>
      <div
        className="header-left"
        onClick={() => navigate("/")}
        style={{ cursor: "pointer" }}
      >
        <img src="/assets/logo.png" alt="Logo" className="logo" />
        <h1 className="title">Alikala</h1>
      </div>

      <nav className="header-center">
        <h2 className="nav-item">Shoes</h2>
        <h2 className="nav-item" onClick={() => navigate("/shirts")}>Shirts</h2>
        <h2 className="nav-item">Shorts</h2>
        <h2 className="nav-item" onClick={() => navigate("/")}>Homepage</h2>
      </nav>

      <div className="header-right">
        <HeaderSearch />
      </div>
    </header>
  );
};

export default SignupPageHeader;
