"use client";

import { useId, useState } from "react";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import Loader from "../Loader/Loader";
import ErrorDisplay from "../ErrorMessage/ErrorMessage";
import type { NoteTag, NewNote } from "@/types/note";
import { createNote } from "@/lib/api/clientApi";

import css from "./NoteForm.module.css";
import { useNoteDraftStore } from "@/lib/store/noteStore";
import { useRouter } from "next/navigation";

const NOTE_FORM_SCHEMA = Yup.object().shape({
  title: Yup.string()
    .min(3, "Title must be at least 3 characters")
    .max(50, "Title too long")
    .required("Title is required")
    .trim(),
  content: Yup.string().max(500, "Content too long").trim(),
  tag: Yup.string()
    .oneOf(["Todo", "Work", "Personal", "Meeting", "Shopping"], "Invalid tag")
    .required("Tag is required"),
});

interface NoteFormProps { }

export default function NoteForm({ }: NoteFormProps) {
  const router = useRouter();
  const formId = useId();
  const queryClient = useQueryClient();
  const { draft, setDraft, clearDraft } = useNoteDraftStore();
  const [error, setError] = useState<Error | null>(null);

  const { mutateAsync, isPending, isError } = useMutation({
    mutationFn: async (newNote: NewNote) => {
      return await createNote(newNote);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notes"] });
    },
  });

  function handleChange(event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setDraft({
      ...draft,
      [event.target.name]: event.target.value,
    })
  }

  async function handleSubmit(formData: FormData) {
    try {
      setError(null);
      const data = await NOTE_FORM_SCHEMA.validate({
        title: formData.get("title"),
        content: formData.get("content"),
        tag: formData.get("tag"),
      });
      const res = await mutateAsync({
        title: data.title.trim(),
        content: data.content?.trim() || "",
        tag: data.tag as NoteTag,
      });
      clearDraft();
      router.push(`/notes/${res.id}`);
    } catch (err: any) {
      console.error("Error while creating a note:", err);
      if (err instanceof Error) setError(err);
      else setError(new Error(err));
    }
  }

  function handleCancel() {
    router.back();
  }

  return (
    <form className={css.form} action={handleSubmit}>
      <div className={css.formGroup}>
        <label htmlFor={`${formId}-title`}>Title</label>
        <input
          id={`${formId}-title`}
          type="text"
          name="title"
          className={css.input}
          autoComplete="off"
          defaultValue={draft?.title}
          onChange={handleChange}
        />
      </div>
      <div className={css.formGroup}>
        <label htmlFor={`${formId}-content`}>Content</label>
        <textarea
          id={`${formId}-content`}
          name="content"
          rows={8}
          className={css.textarea}
          defaultValue={draft?.content}
          onChange={handleChange}
        />
      </div>
      <div className={css.formGroup}>
        <label htmlFor={`${formId}-tag`}>Tag</label>
        <select
          id={`${formId}-tag`}
          name="tag"
          className={css.select}
          defaultValue={draft?.tag}
          onChange={handleChange}
        >
          <option value="Todo">Todo</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Meeting">Meeting</option>
          <option value="Shopping">Shopping</option>
        </select>
      </div>

      {isError && <ErrorDisplay>Something happened</ErrorDisplay>}
      {error && <ErrorDisplay>{error.message}</ErrorDisplay>}
      
      <div className={css.actions}>
        <button
          type="button"
          className={css.cancelButton}
          onClick={handleCancel}
          disabled={isPending}
        >
          Cancel
        </button>

        <button
          type="submit"
          className={css.submitButton}
          disabled={isPending}
        >
          Create note
        </button>
      </div>
      {isPending && <Loader />}
    </form>
  );
}
