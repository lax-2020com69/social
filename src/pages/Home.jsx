import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import RightPanel from "../components/RightPanel";

// Sections
import HomeSection from "./HomeSection";
import ExploreSection from "./ExploreSection";
import MessagesSection from "./MessagesSection";
import NotificationsSection from "./NotificationsSection";
import ProfileSection from "./ProfileSection";
import SettingsSection from "./SettingsSection";

function Home({ onLogout }) {
  const [activePage, setActivePage] = useState("Home");
  const [searchQuery, setSearchQuery] = useState("");

  const renderContent = () => {
    switch (activePage) {
      case "Home": return <HomeSection searchQuery={searchQuery} />;
      case "Explore": return <ExploreSection />;
      case "Messages": return <MessagesSection />;
      case "Notifications": return <NotificationsSection />;
      case "Profile": return <ProfileSection />;
      case "Settings": return <SettingsSection />;
      default: return <HomeSection searchQuery={searchQuery} />;
    }
  };

  return (
    <>
      <Navbar setActivePage={setActivePage} setSearchQuery={setSearchQuery} onLogout={onLogout} />
      <div className="main-container">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <main className="feed">{renderContent()}</main>
        <RightPanel />
      </div>
    </>
  );
}

export default Home;
