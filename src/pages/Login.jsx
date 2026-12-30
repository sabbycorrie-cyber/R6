/* Login page */
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

    /* Form state */
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    /* Check the login when the form is sent */
    const handleLogin = (e) => {

        // Stop the page from reloading
        e.preventDefault();

        // Get the saved user from localStorage
        const savedUsername = localStorage.getItem("username");
        const savedPassword = localStorage.getItem("password");

        // Correct: go to the game. Wrong: show a message
        if (username.trim() === savedUsername && password === savedPassword) {
            navigate("/game");
        } else {
            setError("Wrong username or password.");
        }
    };

    /* Render login form */
    return (
        <main className="page">
            <form className="auth-form" onSubmit={handleLogin}>
                <h1>Log in</h1>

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

                {error && <p className="auth-error">{error}</p>}

                <button type="submit">Log in</button>

                <p>
                    No account yet? <Link to="/register">Register</Link>
                </p>
            </form>
        </main>
    );
}

export default Login;