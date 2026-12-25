import { useState } from "react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <section className="page-content">
      <div className="page-heading">
        <h2>Settings</h2>
        <p>Manage your application preferences.</p>
      </div>

      <div className="settings-panel">
        <label className="setting-row">
          <span>
            <strong>Dark appearance</strong>
            <small>Use the dark application theme.</small>
          </span>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={(e) => setDarkMode(e.target.checked)}
          />
        </label>

        <label className="setting-row">
          <span>
            <strong>Notifications</strong>
            <small>Enable application notifications.</small>
          </span>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
          />
        </label>
      </div>
    </section>
  );
}
