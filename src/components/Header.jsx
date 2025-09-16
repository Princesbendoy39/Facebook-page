import React from "react";
import { FaSearch, FaArrowLeft, FaCaretDown } from "react-icons/fa";
import "../styles/Header.css";

function Header() {
  return (
    <div className="header">
      {/* Left side (Back Arrow) */}
      <div className="header-left">
        <FaArrowLeft className="back-icon" />
      </div>

      {/* Center (Name + Down Arrow) */}
      <div className="header-center">
        <span className="profile-name">
          Princes Rato Bendoy <FaCaretDown className="dropdown-icon" />
        </span>
      </div>

      {/* Right side (Search) */}
      <div className="header-right">
        <div className="icon search-icon">
          <FaSearch />
        </div>
      </div>
    </div>
  );
}

export default Header;
