import { useEffect, useState } from "react";
import api from "../api";

export default function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api
      .get("/auth/me")
      .then((response) => setUser(response.data.user || response.data))
      .catch((error) => console.error("Profile loading failed:", error));
  }, []);

  return (
    <section className="page-content">
      <div className="page-heading">
        <h2>My Profile</h2>
        <p>Your account information.</p>
      </div>

      <div className="profile-panel">
        <div className="profile-avatar">
          {(user?.name || "U").charAt(0).toUpperCase()}
        </div>
        <h3>{user?.name || "Loading profile..."}</h3>
        <p>{user?.email || ""}</p>
      </div>
    </section>
  );
}
