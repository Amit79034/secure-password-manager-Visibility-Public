import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Shield } from "lucide-react";
import InputField from "../components/InputField";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));

        alert("Login Successful!");

        navigate("/dashboard");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Server Error");
    }
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center px-4 relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-red-700/20 blur-[120px] rounded-full -top-24 -left-24"></div>
      <div className="absolute w-80 h-80 bg-red-600/10 blur-[100px] rounded-full bottom-0 right-0"></div>

      <div className="relative w-full max-w-md bg-zinc-900/90 backdrop-blur-lg border border-red-900 rounded-3xl shadow-[0_0_40px_rgba(220,38,38,0.25)] p-8">

        <div className="flex justify-center mb-6">
          <div className="bg-red-600/20 p-4 rounded-full border border-red-600 shadow-[0_0_20px_rgba(220,38,38,0.5)]">
            <Shield className="text-red-500" size={42} />
          </div>
        </div>

        <h1 className="text-white text-3xl font-bold text-center">
          Welcome Back
        </h1>

        <p className="text-zinc-400 text-center mt-2">
          Access your secure password vault
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">

          <InputField
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <InputField
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-500 text-white rounded-xl p-3 font-semibold shadow-[0_0_20px_rgba(220,38,38,0.35)] transition-all duration-300 hover:scale-[1.02]"
          >
            Login
          </button>

        </form>

        <p className="text-zinc-500 text-center mt-6">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="text-red-400 hover:text-red-300 font-medium"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;