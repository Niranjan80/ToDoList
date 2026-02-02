// Import React library for building components
import React from 'react';
// Import the CSS file for styling the sidebar
import './SideBar.css';

// Define the SideBar functional component
const SideBar = () => {
  // Return the JSX structure for the sidebar
  return (
    // Main sidebar container with responsive class
    <aside className="sidebar">
      {/* Logo section at the top */}
      <div className="sidebar-logo">
        {/* Main logo text */}
        <div className="logo-main">KIROKU</div>
        {/* Furigana text below the logo */}
        <div className="logo-furigana">きろく</div>
      </div>

      {/* General section with Make a List button */}
      <div className="sidebar-section">
        {/* Section heading */}
        <h3 className="section-title">General</h3>
        {/* Button to make a new list */}
        <button className="make-list-btn">+ Create a List</button>
      </div>

      {/* Remainder section */}
      <div className="sidebar-section">
        {/* Section heading */}
        <h3 className="section-title">Remainder</h3>
        {/* Button to add a new remainder */}
        <button className="add-remainder-btn">+ Add a Remainder</button>
      </div>

      {/* Footer section at the bottom */}
      <div className="sidebar-footer">
        {/* Display logged in username */}
        <p>Logged in as: John Doe</p>
      </div>
    </aside>
  );
};

// Export the SideBar component as default
export default SideBar;