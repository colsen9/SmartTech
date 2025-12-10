/*import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext"; // ✅ correct path: "contexts" not "context"
import logo from "../assets/images/smarttech.png";

const Header = () => {
  const { userInfo, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/"); // redirect after logout
    window.location.reload(); // ✅ force full refresh so nav updates immediately
  };

  const styles = {
    header: {
      backgroundColor: "#ff7f0e",
      padding: "10px 20px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    },
    headerContainer: {
      maxWidth: "1200px",
      margin: "0 auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
    },
    logo: {
      display: "flex",
      alignItems: "center",
      textDecoration: "none",
    },
    logoImage: {
      height: "40px",
    },
    navAndSearch: {
      display: "flex",
      alignItems: "center",
      gap: "20px",
      flexWrap: "wrap",
      marginTop: "10px",
    },
    navLinks: {
      display: "flex",
      gap: "20px",
      alignItems: "center",
    },
    link: {
      color: "white",
      textDecoration: "none",
      fontSize: "1.1rem",
      fontWeight: "500",
      padding: "8px 14px",
      borderRadius: "5px",
      transition: "background-color 0.3s",
      background: "transparent",
      border: "none",
      cursor: "pointer",
    },
    searchInput: {
      padding: "6px 10px",
      borderRadius: "20px",
      border: "1px solid white",
      outline: "none",
      fontSize: "1rem",
      backgroundColor: "white",
      color: "#333",
      minWidth: "150px",
    },
  };

  const handleMouseEnter = (e) => {
    e.target.style.backgroundColor = "#e06900";
  };

  const handleMouseLeave = (e) => {
    e.target.style.backgroundColor = "transparent";
  };

  return (
    <header style={styles.header}>
      <div style={styles.headerContainer}>
        <div>
          <Link to="/" style={styles.logo}>
            <img src={logo} alt="SmartTech" style={styles.logoImage} />
          </Link>
        </div>
        <div style={styles.navAndSearch}>
          <nav style={styles.navLinks}>
            <Link to="/" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
              Home
            </Link>

            {userInfo ? (
              <>
                <Link to="/profile" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                  My Profile
                </Link>

                {userInfo.isAdmin && (
                  <Link to="/adminpage" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                    Admin
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  style={styles.link}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/signin" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                  Sign In
                </Link>
                <Link to="/signup" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                  Sign Up
                </Link>
              </>
            )}

            <Link to="/shopping" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
              Cart
            </Link>
          </nav>

          <input
            type="text"
            placeholder="Search..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            style={styles.searchInput}
          />
        </div>
      </div>
    </header>
  );
};

export default Header;*/

import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext"; 
import logo from "../assets/images/smarttech.png";

const Header = () => {
  const { userInfo, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

  const handleLogout = () => {
    logout();
    navigate("/");
    window.location.reload();
  };

  const styles = {
    header: {
      backgroundColor: "#ff7f0e",
      padding: "10px 20px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
    },
    headerContainer: {
      maxWidth: "1200px",
      margin: "0 auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      flexWrap: "wrap",
    },
    logo: {
      display: "flex",
      alignItems: "center",
      textDecoration: "none",
    },
    logoImage: {
      height: "40px",
    },
    navAndSearch: {
      display: "flex",
      alignItems: "center",
      gap: "20px",
      flexWrap: "wrap",
      marginTop: "10px",
    },
    navLinks: {
      display: "flex",
      gap: "20px",
      alignItems: "center",
    },
    link: {
      color: "white",
      textDecoration: "none",
      fontSize: "1.1rem",
      fontWeight: "500",
      padding: "8px 14px",
      borderRadius: "5px",
      transition: "background-color 0.3s",
      background: "transparent",
      border: "none",
      cursor: "pointer",
    },
    searchInput: {
      padding: "6px 10px",
      borderRadius: "20px",
      border: "1px solid white",
      outline: "none",
      fontSize: "1rem",
      backgroundColor: "white",
      color: "#333",
      minWidth: "150px",
    },
  };

  const handleMouseEnter = (e) => {
    e.target.style.backgroundColor = "#e06900";
  };

  const handleMouseLeave = (e) => {
    e.target.style.backgroundColor = "transparent";
  };

  return (
    <header style={styles.header}>
      <div style={styles.headerContainer}>
        <div>
          <Link to="/" style={styles.logo}>
            <img src={logo} alt="SmartTech" style={styles.logoImage} />
          </Link>
        </div>
        <div style={styles.navAndSearch}>
          <nav style={styles.navLinks}>
            <Link to="/" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
              Home
            </Link>

            <Link to="/products" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
              Products
            </Link>

            {userInfo ? (
              <>
                <Link to="/profile" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                  My Profile
                </Link>

                {userInfo.isAdmin && (
                  <Link to="/adminpage" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                    Admin
                  </Link>
                )}

                <button
                  onClick={handleLogout}
                  style={styles.link}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <Link to="/signin" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                  Sign In
                </Link>
                <Link to="/signup" style={styles.link} onMouseEnter={handleMouseEnter} onMouseLeave={handleMouseLeave}>
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;





