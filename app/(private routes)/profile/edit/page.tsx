"use client";

import Image from "next/image";
import css from "./EditProfilePage.module.css";
import { useAuthStore } from "@/lib/store/authStore";
import { useId, useState } from "react";
import { useRouter } from "next/navigation";
import { updateMe } from "@/lib/api/clientApi";

export default function EditProfile() {
  const router = useRouter();
  const formId = useId();
  const { user, setUser } = useAuthStore();

  async function handleSave(formData: FormData) {
    try {
      const username = formData.get("username")?.toString() || user?.username;
      const res = await updateMe({
        username: username,
        email: user?.email,
      });
      setUser(res);
      router.push("/profile");
    } catch (err) {
      console.error(err);
    }
  }

  function handleCancel() {
    router.back();
  }

  return (
    <main className={css.mainContent}>
      <div className={css.profileCard}>
        <h1 className={css.formTitle}>Edit Profile</h1>

        <Image
          src={user?.avatar || "/images/default-avatar.jpeg"}
          alt="User Avatar"
          width={120}
          height={120}
          className={css.avatar}
        />

        <form className={css.profileInfo} action={handleSave}>
          <div className={css.usernameWrapper}>
            <label htmlFor={`${formId}-username`}>Username:</label>
            <input
              id={`${formId}-username`}
              name="username"
              type="text"
              className={css.input}
              defaultValue={user?.username}
            />
          </div>

          <p>Email: {user?.email}</p>

          <div className={css.actions}>
            <button type="submit" className={css.saveButton}>
              Save
            </button>
            <button
              type="button"
              className={css.cancelButton}
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
