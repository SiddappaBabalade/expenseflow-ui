// // import { useState, useEffect } from "react";
// // import {
// //   getProfile,
// //   updateProfile,
// //   getDepartments
// // } from "../services/employeeService.js";
// // import "../styles/ProfilePage.css";

// // export default function ProfilePage() {
// //   const [profile, setProfile]         = useState(null);
// //   const [departments, setDepartments] = useState([]);
// //   const [form, setForm]               = useState({ fullName: "", departmentId: "" });
// //   const [loading, setLoading]         = useState(true);
// //   const [saving, setSaving]           = useState(false);
// //   const [success, setSuccess]         = useState("");
// //   const [error, setError]             = useState("");

// //   useEffect(() => {
// //     loadData();
// //   }, []);

// //   const loadData = async () => {
// //     try {
// //       const [profileData, deptData] = await Promise.all([
// //         getProfile(),
// //         getDepartments()
// //       ]);
// //       setProfile(profileData);
// //       setDepartments(deptData);
// //       setForm({ fullName: profileData.fullName, departmentId: "" });
// //     } catch {
// //       setError("Failed to load profile");
// //     } finally {
// //       setLoading(false);
// //     }
// //   };

// //   const handleSave = async () => {
// //     if (!form.fullName.trim()) {
// //       setError("Full name cannot be empty");
// //       return;
// //     }
// //     setSaving(true);
// //     setError("");
// //     setSuccess("");
// //     try {
// //       const updated = await updateProfile({
// //         fullName:     form.fullName,
// //         departmentId: form.departmentId || undefined
// //       });
// //       setProfile(updated);
// //       setSuccess("Profile updated successfully!");
// //       setTimeout(() => setSuccess(""), 3000);
// //     } catch (err) {
// //       setError(
// //         err.response?.data?.message || "Failed to update profile"
// //       );
// //     } finally {
// //       setSaving(false);
// //     }
// //   };

// //   const getRoleBadge = role => {
// //     switch (role) {
// //       case "ADMIN":   return { bg: "#fef3c7", color: "#92400e" };
// //       case "MANAGER": return { bg: "#dbeafe", color: "#1e40af" };
// //       case "FINANCE": return { bg: "#d1fae5", color: "#065f46" };
// //       default:        return { bg: "#f3f4f6", color: "#374151" };
// //     }
// //   };

// //   if (loading) return (
// //     <div className="page-loader">
// //       <div className="spinner" />
// //       <p>Loading profile...</p>
// //     </div>
// //   );

// //   const badge = getRoleBadge(profile?.role);

// //   return (
// //     <div className="profile-wrapper">
// //       <h1>👤 My Profile</h1>

// //       {/* Profile banner */}
// //       <div className="profile-card">
// //         <div className="profile-banner">
// //           <div className="profile-avatar">
// //             {profile?.fullName?.charAt(0)?.toUpperCase()}
// //           </div>
// //           <div className="profile-banner-info">
// //             <h2>{profile?.fullName}</h2>
// //             <p>{profile?.email}</p>
// //             <span
// //               className="role-badge"
// //               style={{ background: "rgba(255,255,255,0.2)", color: "white" }}
// //             >
// //               {profile?.role}
// //             </span>
// //           </div>
// //         </div>

// //         <div className="profile-details">
// //           {[
// //             { label: "Full Name",   value: profile?.fullName },
// //             { label: "Email",       value: profile?.email },
// //             { label: "Role",        value: (
// //               <span
// //                 className="role-badge"
// //                 style={{ background: badge.bg, color: badge.color }}
// //               >
// //                 {profile?.role}
// //               </span>
// //             )},
// //             { label: "Department",  value: profile?.department || "Not assigned" },
// //             { label: "Status",      value: profile?.isActive ? "✅ Active" : "❌ Inactive" },
// //             { label: "Member Since",value: profile?.createdAt
// //               ? new Date(profile.createdAt).toLocaleDateString("en-IN", {
// //                   year: "numeric", month: "long", day: "numeric"
// //                 })
// //               : "—"
// //             },
// //           ].map((row, i) => (
// //             <div key={i} className="detail-row">
// //               <span className="detail-label">{row.label}</span>
// //               <span className="detail-value">{row.value}</span>
// //             </div>
// //           ))}
// //         </div>
// //       </div>

// //       {/* Edit form */}
// //       <div className="edit-card">
// //         <h2>✏️ Edit Profile</h2>

// //         {success && <div className="form-success">✅ {success}</div>}
// //         {error   && <div className="form-error">⚠️ {error}</div>}

// //         <div className="form-group">
// //           <label>Full Name</label>
// //           <input
// //             className="form-input"
// //             value={form.fullName}
// //             onChange={e => setForm({ ...form, fullName: e.target.value })}
// //             placeholder="Your full name"
// //           />
// //         </div>

// //         <div className="form-group">
// //           <label>Department</label>
// //           <select
// //             className="form-select"
// //             value={form.departmentId}
// //             onChange={e => setForm({ ...form, departmentId: e.target.value })}
// //           >
// //             <option value="">
// //               Keep current: {profile?.department || "Not assigned"}
// //             </option>
// //             {departments.map(d => (
// //               <option key={d.id} value={d.id}>{d.name}</option>
// //             ))}
// //           </select>
// //         </div>

// //         <button
// //           className="btn-save"
// //           onClick={handleSave}
// //           disabled={saving}
// //         >
// //           {saving ? "⏳ Saving..." : "💾 Save Changes"}
// //         </button>
// //       </div>
// //     </div>
// //   );
// // }



// import { useState, useEffect } from "react";
// import {
//   getProfile,
//   updateProfile,
//   getDepartments,
//   uploadProfilePhoto,
//   changePassword
// } from "../services/employeeService.js";
// import "../styles/ProfilePage.css";

// export default function ProfilePage() {
//   const [profile, setProfile]         = useState(null);
//   const [departments, setDepartments] = useState([]);
//   const [form, setForm] = useState({
//   fullName: "",
//   departmentId: "",
//   currentPassword: "",
//   newPassword: "",
//   confirmPassword: ""
// });
//   const [loading, setLoading]         = useState(true);
//   const [saving, setSaving]           = useState(false);
//   const [photoLoading, setPhotoLoading] = useState(false);
//   const [success, setSuccess]         = useState("");
//   const [error, setError]             = useState("");

//   useEffect(() => { loadData(); }, []);

//   const loadData = async () => {
//     try {
//       const [profileData, deptData] = await Promise.all([
//         getProfile(),
//         getDepartments()
//       ]);
//       console.log("Profile Response:", profileData);
//       setProfile(profileData);
//       setDepartments(deptData);
//       setForm({
//     fullName: profileData.fullName,
//     departmentId: "",
//     currentPassword: "",
//     newPassword: "",
//     confirmPassword: ""
// });
//     } catch {
//       setError("Failed to load profile");
//     } finally {
//       setLoading(false);
//     }
//   };

//   // ── Photo upload ──────────────────────────────────────
//   const handlePhotoUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     if (file.size > 5 * 1024 * 1024) {
//       setError("Photo must be under 5MB");
//       return;
//     }

//     setPhotoLoading(true);
//     setError("");
//     try {
//       await uploadProfilePhoto(file);
//       const updated = await getProfile();
//       setProfile(updated);
//       setSuccess("✅ Profile photo updated successfully. !");
//       setTimeout(() => setSuccess(""), 3000);
//     } catch (err) {
//       setError(
//         err.response?.data?.error || "Failed to upload photo"
//       );
//     } finally {
//       setPhotoLoading(false);
//     }
//   };

//   // ── Profile save ──────────────────────────────────────
//   const handleSave = async () => {
//     if (!form.fullName.trim()) {
//       setError("Full name cannot be empty");
//       return;
//     }
//     setSaving(true);
//     setError("");
//     setSuccess("");
//     try {
//       const updated = await updateProfile({
//         fullName:     form.fullName,
//         departmentId: form.departmentId || undefined
//       });
//       setProfile(updated);
//       setSuccess("Profile updated successfully!");
//       setTimeout(() => setSuccess(""), 3000);
//     } catch (err) {
//       setError(
//         err.response?.data?.message || "Failed to update profile"
//       );
//     } finally {
//       setSaving(false);
//     }
//   };
  


// // ===========================
// // Change Password
// // ===========================

// const handlePasswordChange = async () => {

//   if (
//     !form.currentPassword ||
//     !form.newPassword ||
//     !form.confirmPassword
//   ) {
//     setError("Please fill all password fields.");
//     return;
//   }

//   if (form.newPassword !== form.confirmPassword) {
//     setError("New password and Confirm password do not match.");
//     return;
//   }

//   try {

//     await changePassword({
//       currentPassword: form.currentPassword,
//       newPassword: form.newPassword,
//       confirmPassword: form.confirmPassword
//     });

//     setSuccess("Password updated successfully.");

//     setForm({
//       ...form,
//       currentPassword: "",
//       newPassword: "",
//       confirmPassword: ""
//     });

//   } catch (err) {

//     setError(
//       err.response?.data?.message ||
//       "Failed to update password."
//     );

//   }
// };

//   const getRoleBadge = (role) => {
//     switch (role) {
//       case "ADMIN":   return { bg: "#fef3c7", color: "#92400e" };
//       case "MANAGER": return { bg: "#dbeafe", color: "#1e40af" };
//       case "FINANCE": return { bg: "#d1fae5", color: "#065f46" };
//       default:        return { bg: "#f3f4f6", color: "#374151" };
//     }
//   };

//   if (loading) return (
//     <div className="page-loader">
//       <div className="spinner" />
//       <p>Loading profile...</p>
//     </div>
//   );

//   const badge = getRoleBadge(profile?.role);

//   return (
//     <div className="profile-wrapper">
//       <h1>👤 My Profile</h1>

//       {/* ── Profile card ── */}
//       <div className="profile-card">

//         {/* Banner */}
//         <div className="profile-banner">

//           {/* Avatar with upload */}
//           <div className="profile-avatar-wrapper">

//             {/* Photo or initial */}
//             {profile?.profilePhoto ? (
//               <img
//                 src={`http://localhost:8080${profile.profilePhoto}`}
//                 alt="Profile"
//                 className="profile-avatar-img"
//               />
//             ) : (
//               <div className="profile-avatar">
//                 {profile?.fullName?.charAt(0)?.toUpperCase()}
//               </div>
//             )}

//             {/* Loading overlay */}
//             {photoLoading && (
//               <div className="avatar-uploading">⏳</div>
//             )}

//             {/* Camera icon */}
//             {/* <label
//               className="avatar-upload-label"
//               title="Change photo"
//             >
//               📷
//               <input
//                 type="file"
//                 className="avatar-upload-input"
//                 accept="image/jpeg,image/png,image/webp"
//                 onChange={handlePhotoUpload}
//                 disabled={photoLoading}
//               />
//             </label> */}
//             <label 
//   htmlFor="profile-photo-upload"
//   className="avatar-upload- label"
//   title="Change photo"
// >
//   📷
// </label>

// <input
//   id="profile-photo-upload"
//   type="file"
//   className="avatar-upload-input hidden-file-input"
//   accept="image/jpeg,image/png,image/webp"
//   onChange={handlePhotoUpload}
//   disabled={photoLoading}
// />
//           </div>

//           {/* Name, email, role */}
//           <div className="profile-banner-info">
//             <h2>{profile?.fullName}</h2>
//             <p>{profile?.email}</p>
//             <span
//               className="role-badge"
//               style={{
//                 background: "rgba(255,255,255,0.2)",
//                 color: "white"
//               }}
//             >
//               {profile?.role}
//             </span>
//           </div>
//         </div>

//         {/* Details rows */}
//         <div className="profile-details">
//           {[
//             { label: "Full Name",    value: profile?.fullName },
//             { label: "Email",        value: profile?.email },
//             {
//   label: "Employee ID",
//   value: profile?.employeeId || "Not Available"
// },
// {
//   label: "Last Login",
//   value: profile?.lastLogin
//       ? new Date(profile.lastLogin).toLocaleString("en-IN")
//       : "Never Logged In"
// },
//             { label: "Role",         value: (
//               <span
//                 className="role-badge"
//                 style={{ background: badge.bg, color: badge.color }}
//               >
//                 {profile?.role}
//               </span>
//             )},
//             { label: "Department",   value: profile?.department || "Not assigned" },
//             { label: "Status",       value: profile?.isActive
//                 ? "✅ Active" : "❌ Inactive" },
//             { label: "Member Since", value: profile?.createdAt
//                 ? new Date(profile.createdAt)
//                     .toLocaleDateString("en-IN", {
//                       year: "numeric",
//                       month: "long",
//                       day: "numeric"
//                     })
//                 : "—"
//             },
//           ].map((row, i) => (
//             <div key={i} className="detail-row">
//               <span className="detail-label">{row.label}</span>
//               <span className="detail-value">{row.value}</span>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* ── Edit form ── */}
//       <div className="edit-card">
//         <h2>✏️ Edit Profile</h2>

//         {success && (
//           <div className="form-success">✅ {success}</div>
//         )}
//         {error && (
//           <div className="form-error">⚠️ {error}</div>
//         )}

//         <div className="form-group">
//           <label>Full Name</label>
//           <input
//             className="form-input"
//             value={form.fullName}
//             onChange={e =>
//               setForm({ ...form, fullName: e.target.value })}
//             placeholder="Your full name"
//           />
//         </div>

//         <div className="form-group">
//           <label>Department</label>
//           <select
//             className="form-select"
//             value={form.departmentId}
//             onChange={e =>
//               setForm({ ...form, departmentId: e.target.value })}
//           >
//             <option value="">
//               Keep current: {profile?.department || "Not assigned"}
//             </option>
//             {departments.map(d => (
//               <option key={d.id} value={d.id}>{d.name}</option>
//             ))}
//           </select>
//         </div>

//         <button
//           className="btn-save"
//           onClick={handleSave}
//           disabled={saving}
//         >
//           {saving ? "⏳ Saving..." : "💾 Save Changes"}
//         </button>
//         <hr className="section-divider" />

// <h2>🔒 Change Password</h2>

// <div className="form-group">
//   <label>Current Password</label>

//   <input
//     type="password"
//     className="form-input"
//     value={form.currentPassword}
//     onChange={(e)=>
//       setForm({
//         ...form,
//         currentPassword:e.target.value
//       })
//     }
//   />
// </div>

// <div className="form-group">
//   <label>New Password</label>

//   <input
//     type="password"
//     className="form-input"
//     value={form.newPassword}
//     onChange={(e)=>
//       setForm({
//         ...form,
//         newPassword:e.target.value
//       })
//     }
//   />
// </div>

// <div className="form-group">
//   <label>Confirm Password</label>

//   <input
//     type="password"
//     className="form-input"
//     value={form.confirmPassword}
//     onChange={(e)=>
//       setForm({
//         ...form,
//         confirmPassword:e.target.value
//       })
//     }
//   />
// </div>

// <button
//   className="btn-password"
//   onClick={handlePasswordChange}
// >
//   🔒 Update Password
// </button>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from "react";
import {
  getProfile,
  updateProfile,
  getDepartments,
  uploadProfilePhoto,
  changePassword
} from "../services/employeeService.js";
import "../styles/ProfilePage.css";

export default function ProfilePage() {
  const [profile, setProfile]         = useState(null);
  const [departments, setDepartments] = useState([]);
  const [form, setForm] = useState({
  fullName: "",
  departmentId: "",
  currentPassword: "",
  newPassword: "",
  confirmPassword: ""
});
  const [loading, setLoading]         = useState(true);
  const [saving, setSaving]           = useState(false);
  const [photoLoading, setPhotoLoading] = useState(false);
  const [success, setSuccess]         = useState("");
  const [error, setError]             = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState("");
  const [passwordError, setPasswordError]     = useState("");

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    try {
      const [profileData, deptData] = await Promise.all([
        getProfile(),
        getDepartments()
      ]);
      console.log("Profile Response:", profileData);
      setProfile(profileData);
      setDepartments(deptData);
      setForm({
    fullName: profileData.fullName,
    departmentId: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: ""
});
    } catch {
      setError("Failed to load profile");
    } finally {
      setLoading(false);
    }
  };

  // ── Photo upload ──────────────────────────────────────
  const handlePhotoUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (file.size > 5 * 1024 * 1024) {
      setError("Photo must be under 5MB");
      return;
    }

    setPhotoLoading(true);
    setError("");
    try {
      await uploadProfilePhoto(file);
      const updated = await getProfile();
      setProfile(updated);
      setSuccess("✅ Profile photo updated successfully. !");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(
        err.response?.data?.error || "Failed to upload photo"
      );
    } finally {
      setPhotoLoading(false);
    }
  };

  // ── Profile save ──────────────────────────────────────
  const handleSave = async () => {
    if (!form.fullName.trim()) {
      setError("Full name cannot be empty");
      return;
    }
    setSaving(true);
    setError("");
    setSuccess("");
    try {
      const updated = await updateProfile({
        fullName:     form.fullName,
        departmentId: form.departmentId || undefined
      });
      setProfile(updated);
      setSuccess("Profile updated successfully!");
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(
        err.response?.data?.message || "Failed to update profile"
      );
    } finally {
      setSaving(false);
    }
  };
  


// ===========================
// Change Password
// ===========================

const handlePasswordChange = async () => {

  setPasswordError("");
  setPasswordSuccess("");

  if (
    !form.currentPassword ||
    !form.newPassword ||
    !form.confirmPassword
  ) {
    setPasswordError("Please fill all password fields.");
    return;
  }

  if (form.newPassword !== form.confirmPassword) {
    setPasswordError("New password and Confirm password do not match.");
    return;
  }

  try {

    await changePassword({
      currentPassword: form.currentPassword,
      newPassword: form.newPassword,
      confirmPassword: form.confirmPassword
    });

    setPasswordSuccess("Password updated successfully.");
    setTimeout(() => setPasswordSuccess(""), 3000);

    setForm({
      ...form,
      currentPassword: "",
      newPassword: "",
      confirmPassword: ""
    });

  } catch (err) {

    setPasswordError(
      err.response?.data?.message ||
      "Failed to update password."
    );

  }
};

  const getRoleBadge = (role) => {
    switch (role) {
      case "ADMIN":   return { bg: "#fef3c7", color: "#92400e" };
      case "MANAGER": return { bg: "#dbeafe", color: "#1e40af" };
      case "FINANCE": return { bg: "#d1fae5", color: "#065f46" };
      default:        return { bg: "#f3f4f6", color: "#374151" };
    }
  };

  if (loading) return (
    <div className="page-loader">
      <div className="spinner" />
      <p>Loading profile...</p>
    </div>
  );

  const badge = getRoleBadge(profile?.role);

  return (
    <div className="profile-wrapper">
      <h1>👤 My Profile</h1>

      {/* ── Profile card ── */}
      <div className="profile-card">

        {/* Banner */}
        <div className="profile-banner">

          {/* Avatar with upload — click the picture itself to change it */}
          <div className="profile-avatar-wrapper">

            <label
              htmlFor="profile-photo-upload"
              className="avatar-clickable"
              title="Change photo"
            >
              {/* Photo or initial */}
              {profile?.profilePhoto ? (
                <img
                  src={`http://localhost:8080${profile.profilePhoto}`}
                  alt="Profile"
                  className="profile-avatar-img"
                />
              ) : (
                <div className="profile-avatar">
                  {profile?.fullName?.charAt(0)?.toUpperCase()}
                </div>
              )}

              {/* Hover overlay — only shows on hover, opens the file picker */}
              <div className="avatar-hover-overlay">
                <span>📷</span>
                <span className="avatar-hover-text">Change Photo</span>
              </div>
            </label>

            {/* Loading overlay */}
            {photoLoading && (
              <div className="avatar-uploading">⏳</div>
            )}

            <input
              id="profile-photo-upload"
              type="file"
              className="avatar-upload-input hidden-file-input"
              accept="image/jpeg,image/png,image/webp"
              onChange={handlePhotoUpload}
              disabled={photoLoading}
            />
          </div>

          {/* Name, email, role */}
          <div className="profile-banner-info">
            <h2>{profile?.fullName}</h2>
            <p>{profile?.email}</p>
            <span
              className="role-badge"
              style={{
                background: "rgba(255,255,255,0.2)",
                color: "white"
              }}
            >
              {profile?.role}
            </span>
          </div>
        </div>

        {/* Details rows */}
        <div className="profile-details">
          {[
            { label: "Full Name",    value: profile?.fullName },
            { label: "Email",        value: profile?.email },
            {
  label: "Employee ID",
  value: profile?.employeeId || "Not Available"
},
{
  label: "Last Login",
  value: profile?.lastLogin
      ? new Date(profile.lastLogin).toLocaleString("en-IN")
      : "Never Logged In"
},
            { label: "Role",         value: (
              <span
                className="role-badge"
                style={{ background: badge.bg, color: badge.color }}
              >
                {profile?.role}
              </span>
            )},
            { label: "Department",   value: profile?.department || "Not assigned" },
            { label: "Status",       value: profile?.isActive
                ? "✅ Active" : "❌ Inactive" },
            { label: "Member Since", value: profile?.createdAt
                ? new Date(profile.createdAt)
                    .toLocaleDateString("en-IN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric"
                    })
                : "—"
            },
          ].map((row, i) => (
            <div key={i} className="detail-row">
              <span className="detail-label">{row.label}</span>
              <span className="detail-value">{row.value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── Edit form ── */}
      <div className="edit-card">
        <h2>✏️ Edit Profile</h2>

        {success && (
          <div className="form-success">✅ {success}</div>
        )}
        {error && (
          <div className="form-error">⚠️ {error}</div>
        )}

        <div className="form-group">
          <label>Full Name</label>
          <input
            className="form-input"
            value={form.fullName}
            onChange={e =>
              setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
          />
        </div>

        <div className="form-group">
          <label>Department</label>
          <select
            className="form-select"
            value={form.departmentId}
            onChange={e =>
              setForm({ ...form, departmentId: e.target.value })}
          >
            <option value="">
              Keep current: {profile?.department || "Not assigned"}
            </option>
            {departments.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>
        </div>

        <button
          className="btn-save"
          onClick={handleSave}
          disabled={saving}
        >
          {saving ? "⏳ Saving..." : "💾 Save Changes"}
        </button>
        <hr className="section-divider" />

<h2>🔒 Change Password</h2>

{passwordSuccess && (
  <div className="form-success">✅ {passwordSuccess}</div>
)}
{passwordError && (
  <div className="form-error">⚠️ {passwordError}</div>
)}

<div className="form-group">
  <label>Current Password</label>

  <input
    type="password"
    className="form-input"
    value={form.currentPassword}
    onChange={(e)=>
      setForm({
        ...form,
        currentPassword:e.target.value
      })
    }
  />
</div>

<div className="form-group">
  <label>New Password</label>

  <input
    type="password"
    className="form-input"
    value={form.newPassword}
    onChange={(e)=>
      setForm({
        ...form,
        newPassword:e.target.value
      })
    }
  />
</div>

<div className="form-group">
  <label>Confirm Password</label>

  <input
    type="password"
    className="form-input"
    value={form.confirmPassword}
    onChange={(e)=>
      setForm({
        ...form,
        confirmPassword:e.target.value
      })
    }
  />
</div>

<button
  className="btn-password"
  onClick={handlePasswordChange}
>
  🔒 Update Password
</button>
      </div>
    </div>
  );
}