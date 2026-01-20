import React from "react";

function RightPanel() {
  return (
    <aside className="right-panel upgraded">
      <div className="card">
        <h3>Suggestions</h3>
        <ul>
          <li>Charlie</li>
          <li>Dana</li>
          <li>Edward</li>
        </ul>
      </div>
      <div className="card">
        <h3>Trending</h3>
        <ul>
          <li>#ReactJS</li>
          <li>#WebDevelopment</li>
          <li>#Frontend</li>
        </ul>
      </div>
    </aside>
  );
}

export default RightPanel;
