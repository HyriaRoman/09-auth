"use client";

import Loader from "@/components/Loader/Loader";
import css from "./Notes.module.css";

export default function Loading() {
  return (
    <div className={css.app}>
      <Loader />
    </div>
  );
}
