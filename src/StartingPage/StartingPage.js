import Hero3D from "./model";
import StartingHeader from "./StartingHeader";
import StartingFeatures from "./StartingFeatures";
import StartingFooter from "./StartingFooters";
import { useNavigate } from "react-router-dom";
import { useUsers } from "../UserProvider";

const StartingPage = () => {
  const navigate = useNavigate();
  const { user } = useUsers(); // get the current user

  return (
    <div>
      <StartingHeader />
      <div className="starting-page-first">
        <Hero3D />
        <img
          src="/assets/bag.png"
          className="bag-icon"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/bag")}
        />

        {!user && (
          <div className="informations-buttons">
            <h2 className="informations-button" onClick={() => navigate("/signup")}>
              Signup
            </h2>
            <h2 className="informations-button" onClick={() => navigate("/login")}>
              Login
            </h2>
          </div>
        )}

        <div style={{ height: "430vh" }}>
          <h1
            style={{
              color: "#fcfcfcff",
              textAlign: "center",
              marginTop: "2rem",
              textShadow: "2px 2px 2px #6b6b6bff",
            }}
          >
            WHATS NEW
          </h1>
          <StartingFeatures />
        </div>
        <StartingFooter />
      </div>
    </div>
  );
};

export default StartingPage;
