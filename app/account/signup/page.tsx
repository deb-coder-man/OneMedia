
export default function SignupPage() {

    return (
        <div style={{ maxWidth: "480px", margin: "0 auto", padding: "2rem" }}>
            <h1>Sign up for OneMedia</h1>
            <p style={{ marginBottom: "1rem" }}>Create your account to start tracking media.</p>

            <form>
                <div style={{ marginBottom: "0.75rem" }}>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        style={{ display: "block", width: "100%", padding: "0.5rem", marginTop: "0.25rem" }}
                    />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label htmlFor="username">Username</label>
                    <input
                        id="username"
                        name="username"
                        type="text"
                        required
                        style={{ display: "block", width: "100%", padding: "0.5rem", marginTop: "0.25rem" }}
                    />
                </div>

                <div style={{ marginBottom: "0.75rem" }}>
                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        name="password"
                        type="password"
                        required
                        style={{ display: "block", width: "100%", padding: "0.5rem", marginTop: "0.25rem" }}
                    />
                </div>

                <div style={{ marginBottom: "1rem" }}>
                    <label htmlFor="confirmPassword">Confirm password</label>
                    <input
                        id="confirmPassword"
                        name="confirmPassword"
                        type="password"
                        required
                        style={{ display: "block", width: "100%", padding: "0.5rem", marginTop: "0.25rem" }}
                    />
                </div>

                <button type="submit" style={{ padding: "0.6rem 1.25rem", cursor: "pointer" }}>
                    Create account
                </button>
            </form>
        </div>
    )

}
