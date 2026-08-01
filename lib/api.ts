import axios from "axios";

import type { Note, NewNote, NoteId, NoteTag } from "@/types/note.ts";

const NOTEHUB_API = axios.create({
  baseURL: "https://notehub-public.goit.study/api/",
  headers: {
    Authorization: `Bearer ${process.env.NEXT_PUBLIC_NOTEHUB_TOKEN}`,
  },
  params: {
    perPage: 12,
  },
});

interface NotehubFetchResponse {
  notes: Note[];
  totalPages: number;
}

export async function fetchNotes(
  query: string,
  page: number,
  tag?: NoteTag | "all" | null,
): Promise<NotehubFetchResponse> {
  const tagFilter = tag && tag !== "all" ? { tag } : {};
  const res = await NOTEHUB_API.get<NotehubFetchResponse>("/notes", {
    params: {
      search: query,
      page,
      ...tagFilter,
    },
  });
  return res.data;
}

export async function fetchNoteById(id: NoteId): Promise<Note> {
  const res = await NOTEHUB_API.get<Note>(`/notes/${id}`);
  return res.data;
}

export async function createNote(newNote: NewNote): Promise<Note> {
  const res = await NOTEHUB_API.post<Note>("/notes", newNote);
  return res.data;
}

export async function deleteNote(noteId: NoteId): Promise<Note> {
  const res = await NOTEHUB_API.delete<Note>(`/notes/${noteId}`);
  return res.data;
}
