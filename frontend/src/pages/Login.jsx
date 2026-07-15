import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import AuthLayout from "../components/AuthLayout";
import Input from "../components/Input";
import PasswordInput from "../components/PasswordInput";
import Button from "../components/Button";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
    const [form, setForm] = useState({
     email: "",
     password: "",
    });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

   try {
    await login(form);

    toast.success("Login Successful");

    navigate("/");
  } catch (error) {
    toast.error(
      error.response?.data?.message || "Invalid email or password"
    );
  }
};

  return (
    <AuthLayout title="Sign In">
      <form onSubmit={handleSubmit} className="space-y-5">
        <Input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <PasswordInput
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
        />

        <Button type="submit">Sign In</Button>

        <p className="text-center text-gray-400">
          New to Netflix?{" "}
          <Link
            to="/register"
            className="font-semibold text-red-500"
          >
            Sign Up
          </Link>
        </p>
      </form>
    </AuthLayout>
  );
};

export default Login;
