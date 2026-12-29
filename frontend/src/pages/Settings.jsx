
import { useState } from "react";
import Sidebar from "../Sidebar.jsx";

function Settings() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [name, setName] = useState(user.name || "");
  const [email, setEmail] = useState(user.email || "");
  const [loading, setLoading] = useState(false);
  const [currentPassword, setCurrentPassword] = useState("");
const [newPassword, setNewPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [passwordLoading, setPasswordLoading] = useState(false);
  const handleSave = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/profile",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ name, email }),
        }
      );
      

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Profile update failed");
      }

      localStorage.setItem("user", JSON.stringify(data.user));

      alert("Profile updated successfully!");
      setName(data.user.name);
      setEmail(data.user.email);
    } catch (error) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };
 
  const handlePasswordChange = async (e) => {
    e.preventDefault();

    if (newPassword !== confirmPassword) {
      alert("New passwords do not match");
      return;
    }

    if (newPassword.length < 8) {
      alert("Password must contain at least 8 characters");
      return;
    }

    setPasswordLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/change-password",
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ currentPassword, newPassword }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Password update failed");
      }

      alert("Password changed successfully!");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (error) {
      alert(error.message);
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-main">
        <div className="pipeline-page">
          <div className="pipeline-heading">
            <h1>Account Settings</h1>
            <p>Manage your CareerTrack profile information.</p>
          </div>

          <div className="settings-card">
            <div className="profile-avatar">👤</div>

            <h2>Profile Information</h2>

            <form className="application-form" onSubmit={handleSave}>
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button type="submit" disabled={loading}>
                {loading ? "Saving..." : "Save Changes"}
              </button>
            </form>

            <div className="account-info">
              <h3>Account Information</h3>
              <p>Email: {email || "Not available"}</p>
              <p>Account: Active</p>

<div className="settings-card" style={{ marginTop: 25 }}>
  <h2>Change Password</h2>
  <p>Update your account password securely.</p>

  <form className="application-form" onSubmit={handlePasswordChange}>
    <input
      type="password"
      placeholder="Current Password"
      value={currentPassword}
      onChange={(e) => setCurrentPassword(e.target.value)}
      required
    />

    <input
      type="password"
      placeholder="New Password (minimum 8 characters)"
      value={newPassword}
      onChange={(e) => setNewPassword(e.target.value)}
      minLength={8}
      required
    />

    <input
      type="password"
      placeholder="Confirm New Password"
      value={confirmPassword}
      onChange={(e) => setConfirmPassword(e.target.value)}
      required
    />

    <button type="submit" disabled={passwordLoading}>
      {passwordLoading ? "Updating..." : "Update Password"}
    </button>
  </form>
</div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Settings;
