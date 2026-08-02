"use server";

import css from "./CreateNote.module.css";
import { Metadata } from "next";
import CreateNoteClient from "./CreateNote.client";

export const metadata: Metadata = {
  title: "Create New Note | NoteHub",
  description: "Keep your notes online",
  openGraph: {
    title: "Create New Note | NoteHub",
    description: "Keep your notes online",
    url: `${process.env.NEXT_PUBLIC_URL_BASE}`,
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_URL_BASE}/images/notehub-og-meta.jpg`,
        width: 1200,
        height: 630,
        alt: "NoteHub",
      },
    ],
    type: "website",
  },
};

export default function CreatePage() {
  return (<main className={css.main}>
    <div className={css.container}>
      <h1 className={css.title}>Create note</h1>
      <CreateNoteClient />
    </div>
  </main>
  );
}
