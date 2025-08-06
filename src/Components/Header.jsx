import { Container, Button } from "react-bootstrap";
import { IoIosSearch } from "react-icons/io";
import { FiMenu } from "react-icons/fi";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg"; // Your logo path
import "./Header.css";
import { useDispatch, useSelector } from "react-redux";
import { logOutAsync } from "../Services/actions/userAction";

const Header = () => {
  const { user } = useSelector((state) => state.userReducer);
  const dispatch = useDispatch();

  const handleLogOut = () => {
    dispatch(logOutAsync());
  };

  return (
    <>
      {/* --- TOP NAVIGATION BAR --- */}
      <header className="bms-header py-2 shadow-sm sticky-top bg-white">
        <Container className="d-flex align-items-center justify-content-between">
          {/* Left: Logo + Search */}
          <div className="d-flex align-items-center gap-4">
            <Link to="/">
              <img src={logo} alt="logo" className="bms-logo" />
            </Link>

            {/* Search Bar */}
            <div className="bms-search d-flex align-items-center">
              <IoIosSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search for Movies, Events, Plays, Sports and Activities"
                className="search-input"
              />
            </div>
          </div>

          {/* Right Side */}
          <div className="d-flex align-items-center gap-3">
            <span className="bms-location">Surat ▾</span>

            {!user ? (
              <Link to="/signIn" className="btn btn-sm px-3">
                style={{
    backgroundColor: "#f84464",  // BookMyShow red
    color: "#fff",
    border: "none",
    fontWeight: "600",
    borderRadius: "4px"
  }}
                Sign in
              </Link>
            ) : (
              <div className="d-flex align-items-center gap-2">
                <span className="text-muted small">{user.email}</span>

               <Link
  to="/add-movie"
  className="btn btn-sm px-3"
  style={{
    backgroundColor: "#f84464",  // BookMyShow red
    color: "#fff",
    border: "none",
    fontWeight: "600",
    borderRadius: "4px"
  }}
>
  + Add Movie
</Link>


                {/* Logout Button */}
                <Button variant="danger" size="sm" onClick={handleLogOut}>
                  Logout
                </Button>
              </div>
            )}

            {/* Hamburger Menu Icon */}
            <FiMenu size={22} />
          </div>
        </Container>
      </header>

      {/* --- BOTTOM NAVIGATION --- */}
      <nav className="bms-bottom-nav bg-light border-top">
        <Container className="d-flex justify-content-between py-2">
          <ul className="nav-left d-flex gap-4 mb-0">
            <li>Movies</li>
            <li>Stream</li>
            <li>Events</li>
            <li>Plays</li>
            <li>Sports</li>
            <li>Activities</li>
          </ul>
          <ul className="nav-right d-flex gap-4 mb-0">
            <li>ListYourShow</li>
            <li>Corporates</li>
            <li>Offers</li>
            <li>Gift Cards</li>
          </ul>
        </Container>
      </nav>
    </>
  );
};

export default Header;
