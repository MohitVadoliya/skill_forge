import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaRegEye, FaRegEyeSlash, FaRegUser } from "react-icons/fa";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "../Styles/LoginPage.css";

function LoginPage() {
  const [activeTab, setActiveTab] = useState("login");

  const navigate = useNavigate();

  const [formdata, setFormdata] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    newPassword: "",
    confirmNewPassword: "",
    role: "user",
  });

  const [error, setError] = useState({});

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

  // PASSWORD VALIDATION
  const validatePassword = (password) => {
    return {
      length: password.length >= 6,
      uppercase: /[A-Z]/.test(password),
      lowercase: /[a-z]/.test(password),
      number: /[0-9]/.test(password),
      special: /[^A-Za-z0-9]/.test(password),
    };
  };

  // CHECK REQUIRED PASSWORD RULES
  const isPasswordValid = (password) => {
    const rules = validatePassword(password);

    return rules.length && rules.uppercase && rules.lowercase && rules.number;
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormdata((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError((prev) => ({
      ...prev,
      [name]: "",
      login: "",
    }));
  };

  // SWITCH PAGE
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setError({});

    setShowPassword(false);
    setShowConfirmPassword(false);
    setShowNewPassword(false);
    setShowConfirmNewPassword(false);
  };

  // PASSWORD RULES COMPONENT
  const PasswordRules = ({ password }) => {
    const rules = validatePassword(password);

    const items = [
      { key: "length", text: "Minimum 6 characters" },
      { key: "uppercase", text: "At least 1 uppercase letter" },
      { key: "lowercase", text: "At least 1 lowercase letter" },
      { key: "number", text: "At least 1 number" },
      { key: "special", text: "At least 1 special character (recommended)" },
    ];
  };
  return (
    <div className="password-rules">
      <p>Password requirements:</p>

      {items.map((item) => (
        <p key={item.key} className={rules[item.key] ? "valid" : "invalid"}>
          {rules[item.key] ? "✓" : "○"} {item.text}
        </p>
      ))}
    </div>
  );

  // LOGIN AND REGISTRATION
  const handleSubmit = (e) => {
    e.preventDefault();

    const newError = {};

    if (activeTab === "register" && !formdata.name.trim()) {
      newError.name = "Name is required";
    }

    if (!formdata.email.trim()) {
      newError.email = "Email is required";
    }

    if (!formdata.password.trim()) {
      newError.password = "Password is required";
    } else if (
      activeTab === "register" &&
      !isPasswordValid(formdata.password)
    ) {
      newError.password = "Password does not meet requirements";
    }

    if (activeTab === "register") {
      if (!formdata.confirmPassword.trim()) {
        newError.confirmPassword = "Confirm password is required";
      } else if (formdata.password !== formdata.confirmPassword) {
        newError.confirmPassword = "Passwords do not match";
      }
    }

    if (Object.keys(newError).length > 0) {
      setError(newError);
      toast.error("Please check all required fields");
      return;
    }

    // REGISTRATION
    if (activeTab === "register") {
      const savedUsers = JSON.parse(localStorage.getItem("users") || "[]");

      const existingUser = savedUsers.find(
        (user) => user.email === formdata.email.trim(),
      );

      if (existingUser) {
        setError({ email: "Email already registered" });
        return;
      }

      const newUser = {
        name: formdata.name.trim(),
        email: formdata.email.trim(),
        password: formdata.password,
        role: formdata.role,
      };

      savedUsers.push(newUser);

      localStorage.setItem("users", JSON.stringify(savedUsers));

      toast.success("Registration successful!");

      setFormdata({
        name: "",
        email: "",
        // email: formdata.email,
        password: "",
        confirmPassword: "",
        newPassword: "",
        confirmNewPassword: "",
        role: "user",
      });

      handleTabChange("login");
    } else {
      // LOGIN
      const savedUsers = JSON.parse(localStorage.getItem("users") || "[]");

      const savedUser = savedUsers.find(
        (user) =>
          user.email === formdata.email.trim() &&
          user.password === formdata.password,
      );

      if (savedUser) {
        toast.success("Login successful!");

        // Navigate to dashboard here
        // navigate("/");
      } else {
        setError({
          login: "Invalid email or password",
        });
      }
    }
  };

  // FORGOT PASSWORD
  const handleForgot = (e) => {
    e.preventDefault();

    const newError = {};

    if (!formdata.email.trim()) {
      newError.email = "Email is required";
    }

    const savedUsers = JSON.parse(localStorage.getItem("users") || "[]");

    const userIndex = savedUsers.findIndex(
      (user) => user.email === formdata.email.trim(),
    );

    if (!newError.email && userIndex === -1) {
      newError.email = "Email is not registered";
    }

    // NEW PASSWORD VALIDATION
    if (!formdata.newPassword.trim()) {
      newError.newPassword = "New password is required";
    } else if (!isPasswordValid(formdata.newPassword)) {
      newError.newPassword = "Password does not meet requirements";
    }

    // CONFIRM PASSWORD
    if (!formdata.confirmNewPassword.trim()) {
      newError.confirmNewPassword = "Confirm password is required";
    } else if (formdata.newPassword !== formdata.confirmNewPassword) {
      newError.confirmNewPassword = "Passwords do not match";
    }

    if (Object.keys(newError).length > 0) {
      setError(newError);
      toast.error("Please check your details");
      return;
    }

    // UPDATE PASSWORD
    savedUsers[userIndex].password = formdata.newPassword;

    localStorage.setItem("users", JSON.stringify(savedUsers));

    toast.success("Password reset successfully!");

    setFormdata({
      name: "",
      email: formdata.email,
      password: "",
      confirmPassword: "",
      newPassword: "",
      confirmNewPassword: "",
      role: "user",
    });

    setError({});
    handleTabChange("login");
  };

  return (
    <div className="full-page">
      <ToastContainer position="top-right" autoClose={2500} />

      <div className="auth-container">
        {/* LEFT SIDEBAR */}

        <div className="login-sidebar">
          <button
            type="button"
            className={`sidebar-tab ${activeTab === "login" ? "active" : ""}`}
            onClick={() => handleTabChange("login")}
          >
            <FaRegUser />
            <span>Login</span>
          </button>

          <button
            type="button"
            className={`sidebar-tab ${
              activeTab === "register" ? "active" : ""
            }`}
            onClick={() => handleTabChange("register")}
          >
            <FaRegUser />
            <span>Registration</span>
          </button>
        </div>

        <div className="full-page">
          <ToastContainer
            position="top-right"
            autoClose={2500}
            theme="colored"
          />

          <div className="auth-container">
            {/* LEFT SIDEBAR */}

            <div className="login-sidebar">
              <button
                type="button"
                className={`sidebar-tab ${
                  activeTab === "login" ? "active" : ""
                }`}
                onClick={() => handleTabChange("login")}
              >
                <FaRegUser />
                <span>Login</span>
              </button>

              <button
                type="button"
                className={`sidebar-tab ${
                  activeTab === "register" ? "active" : ""
                }`}
                onClick={() => handleTabChange("register")}
              >
                <FaRegUser />
                <span>Registration</span>
              </button>
            </div>

            {/* RIGHT CONTENT */}

            <div className="auth-content">
              {/* LOGIN PAGE */}

              {activeTab === "login" && (
                <div className="login-page">
                  <h2>Login</h2>
                  <h3>Welcome Back</h3>

                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label>Email</label>

                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formdata.email}
                        onChange={handleChange}
                      />

                      {error.email && (
                        <span className="error">{error.email}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>Password</label>

                      <div className="password-box">
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          placeholder="Enter your password"
                          value={formdata.password}
                          onChange={handleChange}
                        />

                        <button
                          type="button"
                          className="eye"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                        </button>
                      </div>

                      {error.password && (
                        <span className="error">{error.password}</span>
                      )}
                    </div>

                    {error.login && (
                      <span className="error">{error.login}</span>
                    )}

                    <p className="bottom-text">
                      Forgot your password?
                      <button
                        type="button"
                        onClick={() => handleTabChange("forgot")}
                      >
                        Reset Password
                      </button>
                    </p>

                    <button type="submit" className="submit-btn">
                      Login
                    </button>

                    <p className="top-text">
                      Don't have an account?
                      <button
                        type="button"
                        onClick={() => handleTabChange("register")}
                      >
                        Registration
                      </button>
                    </p>
                  </form>
                </div>
              )}

              {/* REGISTRATION PAGE */}

              {activeTab === "register" && (
                <div className="register-page">
                  <h2>Registration</h2>
                  <h3>Create your account</h3>

                  <form onSubmit={handleSubmit}>
                    <div className="form-group">
                      <label>Role</label>

                      <select
                        name="role"
                        value={formdata.role}
                        onChange={handleChange}
                        className="role-select"
                      >
                        <option value="">Select Role</option>
                        <option value="Student">Student</option>
                        <option value="Faculty">Faculty</option>
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Name</label>

                      <input
                        type="text"
                        name="name"
                        placeholder="Enter your name"
                        value={formdata.name}
                        onChange={handleChange}
                      />

                      {error.name && (
                        <span className="error">{error.name}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>Email</label>

                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your email"
                        value={formdata.email}
                        onChange={handleChange}
                      />

                      {error.email && (
                        <span className="error">{error.email}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>Password</label>

                      <div className="password-box">
                        <input
                          type={showPassword ? "text" : "password"}
                          name="password"
                          placeholder="Enter your password"
                          value={formdata.password}
                          onChange={handleChange}
                        />

                        <button
                          type="button"
                          className="eye"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                        </button>
                      </div>

                      {formdata.password && (
                        <PasswordRules password={formdata.password} />
                      )}

                      {error.password && (
                        <span className="error">{error.password}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>Confirm Password</label>

                      <div className="password-box">
                        <input
                          type={showConfirmPassword ? "text" : "password"}
                          name="confirmPassword"
                          placeholder="Confirm your password"
                          value={formdata.confirmPassword}
                          onChange={handleChange}
                        />

                        <button
                          type="button"
                          className="eye"
                          onClick={() =>
                            setShowConfirmPassword(!showConfirmPassword)
                          }
                        >
                          {showConfirmPassword ? (
                            <FaRegEyeSlash />
                          ) : (
                            <FaRegEye />
                          )}
                        </button>
                      </div>

                      {error.confirmPassword && (
                        <span className="error">{error.confirmPassword}</span>
                      )}
                    </div>

                    <button type="submit" className="submit-btn">
                      Registration
                    </button>

                    <p className="bottom-text">
                      Already have an account?
                      <button
                        type="button"
                        onClick={() => handleTabChange("login")}
                      >
                        Login
                      </button>
                    </p>
                  </form>
                </div>
              )}

              {/* FORGOT PASSWORD PAGE */}

              {activeTab === "forgot" && (
                <div className="forgot-password-page">
                  <div className="forgot-password-header">
                    <h2>Forgot Password</h2>

                    <p>
                      Enter your registered email and create a new password.
                    </p>
                  </div>

                  <form onSubmit={handleForgot}>
                    <div className="form-group">
                      <label>Email</label>

                      <input
                        type="email"
                        name="email"
                        placeholder="Enter your registered email"
                        value={formdata.email}
                        onChange={handleChange}
                      />

                      {error.email && (
                        <span className="error">{error.email}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>New Password</label>

                      <div className="password-box">
                        <input
                          type={showNewPassword ? "text" : "password"}
                          name="newPassword"
                          placeholder="Enter your new password"
                          value={formdata.newPassword}
                          onChange={handleChange}
                        />

                        <button
                          type="button"
                          className="eye"
                          onClick={() => setShowNewPassword(!showNewPassword)}
                        >
                          {showNewPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                        </button>
                      </div>

                      {formdata.newPassword && (
                        <PasswordRules password={formdata.newPassword} />
                      )}

                      {error.newPassword && (
                        <span className="error">{error.newPassword}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label>Confirm New Password</label>

                      <div className="password-box">
                        <input
                          type={showConfirmNewPassword ? "text" : "password"}
                          name="confirmNewPassword"
                          placeholder="Confirm your new password"
                          value={formdata.confirmNewPassword}
                          onChange={handleChange}
                        />

                        <button
                          type="button"
                          className="eye"
                          onClick={() =>
                            setShowConfirmNewPassword(!showConfirmNewPassword)
                          }
                        >
                          {showConfirmNewPassword ? (
                            <FaRegEyeSlash />
                          ) : (
                            <FaRegEye />
                          )}
                        </button>
                      </div>

                      {error.confirmNewPassword && (
                        <span className="error">
                          {error.confirmNewPassword}
                        </span>
                      )}
                    </div>

                    <button type="submit" className="submit-btn">
                      Reset Password
                    </button>

                    <p className="bottom-text">
                      Remember your password?
                      <button
                        type="button"
                        onClick={() => handleTabChange("login")}
                      >
                        Back to Login
                      </button>
                    </p>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT CONTENT */}

        <div className="auth-content">
          {/* LOGIN PAGE */}

          {activeTab === "login" && (
            <div className="login-page">
              <h2>Login</h2>
              <h3>Welcome Back</h3>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Email</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formdata.email}
                    onChange={handleChange}
                  />

                  {error.email && <span className="error">{error.email}</span>}
                </div>

                <div className="form-group">
                  <label>Password</label>

                  <div className="password-box">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Enter your password"
                      value={formdata.password}
                      onChange={handleChange}
                    />

                    <button
                      type="button"
                      className="eye"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                    </button>
                  </div>

                  {error.password && (
                    <span className="error">{error.password}</span>
                  )}
                </div>

                {error.login && <span className="error">{error.login}</span>}

                <p className="bottom-text">
                  Forgot your password?
                  <button
                    type="button"
                    onClick={() => handleTabChange("forgot")}
                  >
                    Reset Password
                  </button>
                </p>

                <button type="submit" className="submit-btn">
                  Login
                </button>

                <p className="top-text">
                  Don't have an account?
                  <button
                    type="button"
                    onClick={() => handleTabChange("register")}
                  >
                    Registration
                  </button>
                </p>
              </form>
            </div>
          )}

          {/* REGISTRATION PAGE */}

          {activeTab === "register" && (
            <div className="register-page">
              <h2>Registration</h2>
              <h3>Create your account</h3>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label>Role</label>

                  <select
                    name="role"
                    value={formdata.role}
                    onChange={handleChange}
                    className="role-select"
                  >
                    <option value="">Select Role</option>
                    <option value="Student">Student</option>
                    <option value="Faculty">Faculty</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Name</label>

                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    value={formdata.name}
                    onChange={handleChange}
                  />

                  {error.name && <span className="error">{error.name}</span>}
                </div>

                <div className="form-group">
                  <label>Email</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your email"
                    value={formdata.email}
                    onChange={handleChange}
                  />

                  {error.email && <span className="error">{error.email}</span>}
                </div>

                <div className="form-group">
                  <label>Password</label>

                  <div className="password-box">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="Enter your password"
                      value={formdata.password}
                      onChange={handleChange}
                    />

                    <button
                      type="button"
                      className="eye"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                    </button>
                  </div>

                  {formdata.password && (
                    <PasswordRules password={formdata.password} />
                  )}

                  {error.password && (
                    <span className="error">{error.password}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Confirm Password</label>

                  <div className="password-box">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder="Confirm your password"
                      value={formdata.confirmPassword}
                      onChange={handleChange}
                    />

                    <button
                      type="button"
                      className="eye"
                      onClick={() =>
                        setShowConfirmPassword(!showConfirmPassword)
                      }
                    >
                      {showConfirmPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                    </button>
                  </div>

                  {error.confirmPassword && (
                    <span className="error">{error.confirmPassword}</span>
                  )}
                </div>

                <button type="submit" className="submit-btn">
                  Registration
                </button>

                <p className="bottom-text">
                  Already have an account?
                  <button
                    type="button"
                    onClick={() => handleTabChange("login")}
                  >
                    Login
                  </button>
                </p>
              </form>
            </div>
          )}

          {/* FORGOT PASSWORD PAGE */}

          {activeTab === "forgot" && (
            <div className="forgot-password-page">
              <div className="forgot-password-header">
                <h2>Forgot Password</h2>

                <p>Enter your registered email and create a new password.</p>
              </div>

              <form onSubmit={handleForgot}>
                <div className="form-group">
                  <label>Email</label>

                  <input
                    type="email"
                    name="email"
                    placeholder="Enter your registered email"
                    value={formdata.email}
                    onChange={handleChange}
                  />

                  {error.email && <span className="error">{error.email}</span>}
                </div>

                <div className="form-group">
                  <label>New Password</label>

                  <div className="password-box">
                    <input
                      type={showNewPassword ? "text" : "password"}
                      name="newPassword"
                      placeholder="Enter your new password"
                      value={formdata.newPassword}
                      onChange={handleChange}
                    />

                    <button
                      type="button"
                      className="eye"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      {showNewPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                    </button>
                  </div>

                  {formdata.newPassword && (
                    <PasswordRules password={formdata.newPassword} />
                  )}

                  {error.newPassword && (
                    <span className="error">{error.newPassword}</span>
                  )}
                </div>

                <div className="form-group">
                  <label>Confirm New Password</label>

                  <div className="password-box">
                    <input
                      type={showConfirmNewPassword ? "text" : "password"}
                      name="confirmNewPassword"
                      placeholder="Confirm your new password"
                      value={formdata.confirmNewPassword}
                      onChange={handleChange}
                    />

                    <button
                      type="button"
                      className="eye"
                      onClick={() =>
                        setShowConfirmNewPassword(!showConfirmNewPassword)
                      }
                    >
                      {showConfirmNewPassword ? (
                        <FaRegEyeSlash />
                      ) : (
                        <FaRegEye />
                      )}
                    </button>
                  </div>

                  {error.confirmNewPassword && (
                    <span className="error">{error.confirmNewPassword}</span>
                  )}
                </div>

                <button type="submit" className="submit-btn">
                  Reset Password
                </button>

                <p className="bottom-text">
                  Remember your password?
                  <button
                    type="button"
                    onClick={() => handleTabChange("login")}
                  >
                    Back to Login
                  </button>
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
