import { Bell, Search, UserCircle } from "lucide-react";

export default function Topbar({ title = "Dashboard" }) {
  return (
    <header className="topbar">
      <div>
        <h1>{title}</h1>
        <p>Welcome back. Here's your code quality workspace.</p>
      </div>

      <div className="topbar-actions">
        <label className="topbar-search">
          <Search size={17} />
          <input placeholder="Search reviews..." />
        </label>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
        </button>

        <div className="topbar-user">
          <UserCircle size={27} />
          <span>My Account</span>
        </div>
      </div>
    </header>
  );
}
