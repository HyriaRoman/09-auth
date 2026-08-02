"use client";

import { useRouter } from "next/navigation";
import css from "./SignUpPage.module.css";
import * as Yup from "yup";
import { useState } from "react";
import { register } from "@/lib/api/clientApi";
import { ApiError } from "next/dist/server/api-utils";
import { useAuthStore } from "@/lib/store/authStore";

const REGISTRATION_REQUEST_SCHEMA = Yup.object().shape({
  email: Yup.string().email().required("Email is required"),
  password: Yup.string().min(6).required("Password is required"),
});

export default function SignInPage() {
  const router = useRouter();
  const [error, setError] = useState<string>("");
    const setUser = useAuthStore((state) => state.setUser)

  async function handleSubmit(formData: FormData) {
    try {
      setError("");

      const data = await REGISTRATION_REQUEST_SCHEMA.validate(
        Object.fromEntries(formData),
      );

      const res = await register(data);

      if (res) {
        setUser(res);
        router.push("/profile");
      } else {
        setError("Invalid email or password");
      }
    } catch (err: any) {
      console.error("Error occurred while signing up:", err);
      if (err instanceof Error) setError(err.message);
      else if (err instanceof ApiError)
        setError((err as ApiError).message ?? "Oops... some error");
      else setError(String(err));
    }
  }

  return (
    <main className={css.mainContent}>
      <h1 className={css.formTitle}>Sign up</h1>
      <form className={css.form} action={handleSubmit}>
        <div className={css.formGroup}>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            name="email"
            className={css.input}
            required
          />
        </div>

        <div className={css.formGroup}>
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            name="password"
            className={css.input}
            required
          />
        </div>

        <div className={css.actions}>
          <button type="submit" className={css.submitButton}>
            Register
          </button>
        </div>

        {error && <p className={css.error}>{error}</p>}
      </form>
    </main>
  );
}
