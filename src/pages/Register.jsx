/* Registration page */
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Register() {

    /* Form state */
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    /* Save the user when the form is sent */
    const handleRegister = (e) => {

        // Stop the page from reloading
        e.preventDefault();

        // Requirements
        if (username.trim() === "" || password === "") {
            setError("Please fill in both fields.");
            return;
        }

        if (password.length < 8) {
            setError("Password must be at least 8 characters.");
            return;
        }

        if (!/[0-9]/.test(password)) {
            setError("Password must contain at least one number.");
            return;
        }

        // Save in localStorage: one for username, one for password
        localStorage.setItem("username", username.trim());
        localStorage.setItem("password", password);

        // Go to the login page
        navigate("/login");
    };

    /* Render registration form */
    return (
        <main className="page">
            <form className="auth-form" onSubmit={handleRegister}>
                <h1>Register</h1>

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <p className="auth-hint">At least 8 characters and one number.</p>

                {error && <p className="auth-error">{error}</p>}

                <button type="submit">Register</button>

                <p>
                    Already have an account? <Link to="/login">Log in</Link>
                </p>
            </form>
        </main>
    );
}

export default Register;