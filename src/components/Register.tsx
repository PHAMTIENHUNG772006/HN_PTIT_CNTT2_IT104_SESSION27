import React, { useEffect, useState } from "react";
import { Link, useNavigate  } from "react-router-dom";

interface Account {
  id: number;
  email: string;
  password: string;
}

export default function Register() {
  const [accounts, setAccounts] = useState<Account[]>(() => {
    const saved = localStorage.getItem("accounts");
    return saved ? JSON.parse(saved) : [];
  });
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  // đồng bộ state vào localStorage
  useEffect(() => {
    localStorage.setItem("accounts", JSON.stringify(accounts));
  }, [accounts]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (name === "email") {
      setEmail(value);
    } else if (name === "password") {
      setPassword(value);
    } else if (name === "confirm") {
      setConfirm(value);
    }
  };

  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim() || !password.trim() || !confirm.trim()) {
      alert("Vui lòng nhập đầy đủ thông tin");
      return;
    }

    if (password !== confirm) {
      alert("Mật khẩu không khớp");
      return;
    }

    const newAccount: Account = {
      id: accounts.length + 1,
      email,
      password,
    };

    setAccounts([...accounts, newAccount]);

    setEmail("");
    setPassword("");
    setConfirm("");

    navigate("/login");
  };

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        style={{
          fontFamily: "Arial, sans-serif",
          backgroundColor: "#fff",
          padding: "40px",
          borderRadius: "8px",
          boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          width: "300px",
          margin: "100px auto",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Register</h2>

        <label htmlFor="email" style={{ display: "block", marginBottom: "5px" }}>
          Your email
        </label>
        <input
          value={email}
          onChange={handleChange}
          type="email"
          id="email"
          name="email"
          placeholder="name@company.com"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "15px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />

        <label htmlFor="password" style={{ display: "block", marginBottom: "5px" }}>
          Password
        </label>
        <input
          value={password}
          onChange={handleChange}
          type="password"
          id="password"
          name="password"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />

        <label htmlFor="confirm" style={{ display: "block", marginBottom: "5px" }}>
          Confirm Password
        </label>
        <input
          value={confirm}
          onChange={handleChange}
          type="password"
          id="confirm"
          name="confirm"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            border: "1px solid #ccc",
            borderRadius: "4px",
          }}
        />

        <button
          type="submit"
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: "pointer",
          }}
        >
          Create an account
        </button>

        <p style={{ textAlign: "center", marginTop: "20px" }}>
          Already have an account?{" "}
          <Link to={"/login"} style={{ color: "#007bff", textDecoration: "none" }}>
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}
