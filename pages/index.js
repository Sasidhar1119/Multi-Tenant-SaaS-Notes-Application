import { useState } from 'react';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);

  async function handleLogin(e) {
    e.preventDefault();
    setError(null);

    const res = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(data.error);
      return;
    }

    const { token } = await res.json();
    localStorage.setItem('token', token);
    window.location.href = '/notes';
  }

  return (
    <div className="container">
      <h1>Notes SaaS — Login</h1>
      <form onSubmit={handleLogin} className="form">
        <label>Email</label>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label>Password</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      {error && <p className="error">{error}</p>}
      <div className="accounts">
        <h3>Test accounts:</h3>
        <ul>
          <li>admin@acme.test / password</li>
          <li>user@acme.test / password</li>
          <li>admin@globex.test / password</li>
          <li>user@globex.test / password</li>
        </ul>
      </div>

      {/* Inline CSS */}
      <style jsx>{`
        .container {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          min-height: 100vh;
          background: #f4f6f9;
          font-family: Arial, sans-serif;
        }

        h1 {
          margin-bottom: 20px;
          color: #333;
        }

        .form {
          display: flex;
          flex-direction: column;
          background: #fff;
          padding: 20px;
          border-radius: 10px;
          box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.1);
          width: 300px;
        }

        label {
          margin-top: 10px;
          margin-bottom: 5px;
          font-weight: bold;
          color: #444;
        }

        input {
          padding: 10px;
          border: 1px solid #ccc;
          border-radius: 5px;
          margin-bottom: 15px;
        }

        button {
          padding: 10px;
          border: none;
          border-radius: 5px;
          background: #0070f3;
          color: white;
          font-weight: bold;
          cursor: pointer;
          transition: background 0.2s ease;
        }

        button:hover {
          background: #005bb5;
        }

        .error {
          color: red;
          margin-top: 10px;
        }

        .accounts {
          margin-top: 20px;
          text-align: left;
        }

        ul {
          padding-left: 20px;
        }
      `}</style>
    </div>
  );
}
