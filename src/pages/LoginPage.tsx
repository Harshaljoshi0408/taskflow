
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../services/api";
import { useAuth } from "../store/AuthProvider";

const loginSchema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(1, "Password is required"),
});

type LoginFormData = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [apiError, setApiError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
  });

  async function onSubmit(data: LoginFormData) {
    setApiError("");

    try {
      const response = await api.post("/auth/login", data);
      login(response.data.accessToken);
      navigate("/tasks");
    } catch {
      setApiError("Login failed. Please check your username and password.");
    }
  }

  return (
    <main className="app-container">
      <section className="task-board">
        <h1>Welcome to TaskFlow</h1>
        <p>Log in to manage your tasks.</p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <label htmlFor="username">Username</label>
          <input id="username" {...register("username")} />
          {errors.username && <p>{errors.username.message}</p>}

          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            {...register("password")}
          />
          {errors.password && <p>{errors.password.message}</p>}

          {apiError && <p role="alert">{apiError}</p>}

          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
        </form>
      </section>
    </main>
  );
}
