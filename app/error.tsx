"use client";

import css from "./page.module.css";

interface ErrorPageProps {
  error: Error | null;
}

export default function ErrorPage({ error }: ErrorPageProps) {
  return (
    <main className={css.main}>
      <div className={css.container}>
        <h1 className={css.title}>Error{`: ${error?.message}`}</h1>
        <p className={css.description}>
          {error ? `${error.message}` : "Internal error"}
        </p>
      </div>
    </main>
  );
}
