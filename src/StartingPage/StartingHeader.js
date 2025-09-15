
import "./StartingPage.css";

const StartingHeader = () => {
  return (
    <header className="header">
      <div className="header-left">
        <img src="/assets/rabbit.png" alt="Logo" className="logo" />
        <h1 className="title">Alikala</h1>
      </div>

      <nav className="header-center">
        <h2 className="nav-item">Men</h2>
        <h2 className="nav-item">Women</h2>
        <h2 className="nav-item">Kids</h2>
      </nav>

      <div className="header-right">
        <input
          type="text"
          placeholder="Search..."
          className="search-bar"
        />
      </div>
    </header>
  );
};

export default StartingHeader;
