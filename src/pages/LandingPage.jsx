import { useNavigate } from "react-router-dom";

export default function LandingPage() {

    const navigate = useNavigate();

    return (
        <div>

            {/* Header */}
            <header>
                <h1>AfyaFlow</h1>
                <button onClick={() => navigate("/login")}>Login</button>
            </header>

            <hr />

            {/* Hero Section */}
            <section>
                <h2>Modern Hospital Queue & Appointment Management</h2>

                <p>
                    AfyaFlow digitizes hospital queues and appointment scheduling,
                    making healthcare more efficient for patients and hospital staff.
                </p>

                <button onClick={() => navigate("/book-appointment")}>
                    Book Appointment
                </button>

                <button onClick={() => navigate("/register")}>
                    Register
                </button>
            </section>

            <hr />

            {/* Benefits */}
            <section>

                <h2>Why Choose AfyaFlow?</h2>

                <ul>
                    <li>Easy appointment booking</li>
                    <li>Digital queue management</li>
                    <li>Real-time notifications</li>
                    <li>Tools for hospital staff</li>
                    <li>Reduced waiting times</li>
                    <li>Analytics and hospital insights</li>
                </ul>

            </section>

            <hr />

            {/* Call To Action */}
            <section>

                <h2>Ready to get started?</h2>

                <button onClick={() => navigate("/book-appointment")}>
                    Book Appointment
                </button>

                <button onClick={() => navigate("/login")}>
                    Staff Login
                </button>

            </section>

            <hr />

            {/* Footer */}
            <footer>
                <p>AfyaFlow</p>
                <p>© 2026 AfyaFlow</p>
            </footer>

        </div>
    );
}