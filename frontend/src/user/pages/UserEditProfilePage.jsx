
import { useEffect, useState } from "react";
import { CheckCircle2, Pencil } from "lucide-react";
import { useAuth } from "../../shared/auth/AuthContext";
import { studentSemesters, studentYears } from "../../data/libraryData";
import { userEditProfilePageStyles as s } from "../../assets/dummyStyles";

const getInitialForm = (currentUser) => ({
  name: currentUser.name ?? "",
  email: currentUser.email ?? "",
  phone: currentUser.phone ?? "",
  department: currentUser.department ?? "",
  stream: currentUser.stream ?? "",
  semester: currentUser.semester ?? "",
  academicYear: currentUser.academicYear ?? "",
  rollNumber: currentUser.rollNumber ?? "",
});

const UserEditProfileForm = ({ currentUser, updateProfile }) => {
  const [form, setForm] = useState(() => getInitialForm(currentUser));
  const [toast, setToast] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (!toast) return undefined;

    const timer = setTimeout(() => setToast(""), 2400);

    return () => clearTimeout(timer);
  }, [toast]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setError("");

    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setForm((current) => ({ ...current, [name]: digitsOnly }));
    } else {
      setForm((current) => ({ ...current, [name]: value }));
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");

    if (form.phone.trim().replace(/\D/g, "").length !== 10) {
      setError("Mobile number must be exactly 10 digits.");
      return;
    }

    setLoading(true);

    try {
      const result = await updateProfile(form);

      if (result.ok) {
        setToast("Profile updated successfully.");
        setIsEditing(false);
      } else {
        setError(result.error || "Profile update failed. Please try again.");
      }
    } catch {
      setError("An unexpected connection error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    setError("");
    setIsEditing(false);
    setForm(getInitialForm(currentUser));
  };

  return (
    <div className={s.pageContainer}>
      {toast && (
        <div className={s.toastWrapper}>
          <div className={s.toastContent}>
            <CheckCircle2 size={18} />
            {toast}
          </div>
        </div>
      )}

      <section className={s.mainSection}>
        <div className={s.headerFlex}>
          <div>
            <h1 className={s.title}>Edit Profile</h1>
            <p className={s.subtitle}>
              Update your student details and save the latest profile
              information.
            </p>
          </div>

          {!isEditing && (
            <button
              type="button"
              onClick={() => setIsEditing(true)}
              className={s.editButton}
              aria-label="Edit profile"
            >
              <Pencil size={18} />
            </button>
          )}
        </div>

        <form className={s.formContainer} onSubmit={handleSubmit}>
          <label className={s.label}>
            <span className={s.labelSpan}>Name</span>
            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              disabled={!isEditing}
              className={s.input}
            />
          </label>

          <label className={s.label}>
            <span className={s.labelSpan}>Email</span>
            <input
              name="email"
              value={form.email}
              onChange={handleChange}
              disabled={true}
              className={s.inputDisabled}
            />
            <span className={s.helperText}>
              Email address cannot be changed.
            </span>
          </label>

          <label className={s.label}>
            <span className={s.labelSpan}>Mobile Number</span>
            <input
              name="phone"
              value={form.phone}
              onChange={handleChange}
              disabled={!isEditing}
              className={s.input}
            />
          </label>

          <label className={s.label}>
            <span className={s.labelSpan}>Department</span>
            <input
              name="department"
              value={form.department}
              onChange={handleChange}
              disabled={!isEditing}
              className={s.input}
            />
          </label>

          <label className={s.label}>
            <span className={s.labelSpan}>Stream</span>
            <input
              name="stream"
              value={form.stream}
              onChange={handleChange}
              disabled={!isEditing}
              className={s.input}
            />
          </label>

          <label className={s.label}>
            <span className={s.labelSpan}>Semester</span>
            <select
              name="semester"
              value={form.semester}
              onChange={handleChange}
              disabled={!isEditing}
              className={s.select}
            >
              {studentSemesters.map((semester) => (
                <option key={semester} value={semester}>
                  {semester}
                </option>
              ))}
            </select>
          </label>

          <label className={s.label}>
            <span className={s.labelSpan}>Year</span>
            <select
              name="academicYear"
              value={form.academicYear}
              onChange={handleChange}
              disabled={!isEditing}
              className={s.select}
            >
              {studentYears.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </label>

          <label className={s.label}>
            <span className={s.labelSpan}>Roll Number</span>
            <input
              name="rollNumber"
              value={form.rollNumber}
              onChange={handleChange}
              disabled={!isEditing}
              className={s.input}
            />
          </label>

          {error && <div className={s.errorMessage}>{error}</div>}

          {isEditing && (
            <div className={s.buttonGroup}>
              <button
                type="submit"
                disabled={loading}
                className={s.saveButton}
              >
                {loading ? "Saving Profile..." : "Save Profile"}
              </button>

              <button
                type="button"
                onClick={handleCancel}
                disabled={loading}
                className={s.cancelButton}
              >
                Cancel
              </button>
            </div>
          )}
        </form>
      </section>
    </div>
  );
};

const UserEditProfilePage = () => {
  const { currentUser, updateProfile } = useAuth();

  if (!currentUser) {
    return (
      <div className={s.pageContainer}>
        Loading profile...
      </div>
    );
  }

  return (
    <UserEditProfileForm
      key={currentUser.id ?? currentUser._id ?? currentUser.email}
      currentUser={currentUser}
      updateProfile={updateProfile}
    />
  );
};

export default UserEditProfilePage;
