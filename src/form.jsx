import { useState } from "react";
import styled from "./form.module.css";

function Login() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    email: "",
  });
  const [result, setResult] = useState(null);
  const [eror, setError] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.username) {
      setError("Username is required.");
    } else if (form.username.length < 7) {
      setError("Username must be at least 7 characters long.");
    } else if (!form.password) {
      setError("Password is required.");
    } else if (form.password.length < 8) {
      setError("Password must be at least 8 characters long.");
    } else if (!form.email) {
      setError("Email is required.");
    } else {
      setError(""); // هیچ اروری نیست
      setResult(form);
      setForm({ username: "", password: "", email: "" });
    }
  };

  const handleChangeinput = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
    setError("");
  };
  return (
    <div className="root">
      <form action="" onSubmit={handleSubmit} method="get">
        {eror && <h1 className={styled.eror}>{eror}</h1>}
        {/* {result && <h1>{JSON.stringify(result,null,2)}</h1>} */}
        username{" "}
        <input
          onChange={handleChangeinput}
          name="username"
          value={form.username}
          placeholder="username"
          type="text"
        />
        password
        <input
          onChange={handleChangeinput}
          name="password"
          value={form.password}
          placeholder="password"
          type="password"
        />
        email{" "}
        <input
          onChange={handleChangeinput}
          name="email"
          value={form.email}
          placeholder="email"
          type="email"
        />
        <button type="submit">click to see the result</button>
      </form>
    </div>
  );
}

export default Login;
