"use client";

import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

import { fetchNoteById } from "@/lib/api/clientApi";
import type { Note } from "@/types/note";

import css from "./NotePreview.module.css";
import Modal from "@/components/Modal/Modal";
import { useRouter } from "next/navigation";
import Loader from "@/components/Loader/Loader";

function parseDate(note: Note): string {
  if (note.updatedAt) {
    const date = new Date(note.updatedAt);
    return `Updated at ${date.toLocaleString()}`;
  } else {
    const date = new Date(note.createdAt);
    return `Created at ${date.toLocaleString()}`;
  }
}

export default function NoteDetailsClient() {
  const router = useRouter();

  const { id } = useParams<{ id: string }>();
  const {
    data: note,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["note", id],
    queryFn: async () => {
      return await fetchNoteById(id);
    },
    placeholderData: (previousData) => previousData,
    refetchOnMount: false,
  });

  function handleGoBack() {
    router.back();
  }

  return (
    <Modal onClose={handleGoBack}>
      {isLoading && <Loader />}
      {isError && <p>Error! Try reloading...</p>}
      {note && (
        <div className={css.item}>
          <button onClick={handleGoBack} className={css.backBtn}>
            Go Back
          </button>
          <div className={css.header}>
            <h2>{note.title}</h2>
          </div>
          <p className={css.tag}>{note.tag}</p>
          <p className={css.content}>{note.content}</p>
          <p className={css.date}>{parseDate(note)}</p>
        </div>
      )}
    </Modal>
  );
}
