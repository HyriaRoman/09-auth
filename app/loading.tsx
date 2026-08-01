"use client";

import Loader from "@/components/Loader/Loader";
import css from "./page.module.css";

export default function Loading() {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <Loader />
      </div>
    </main>
  );
}
