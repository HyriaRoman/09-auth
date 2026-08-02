"use server";

import { cookies } from "next/headers";
import api from "./api";
import { AxiosResponse } from "axios";
import { Note, NoteId, NoteTag } from "@/types/note";
import { User } from "@/types/user";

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
  const cookieStore = await cookies();

  const res = await api.get<NotehubFetchResponse>("/notes", {
    params: {
      search: query,
      page,
      perPage: 12,
      ...tagFilter,
    },
    headers: {
      Cookie: cookieStore.toString(),
    },
  });

  return res.data;
}

export async function fetchNoteById(id: NoteId): Promise<Note> {
  const cookieStore = await cookies();

  const res = await api.get<Note>(`/notes/${id}`, {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });

  return res.data;
}

export async function getMe(): Promise<User>{
  const cookieStore = await cookies();

  const res = await api.get<User>("/users/me", {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });

  return res.data;
}

interface SessionStatus {
  success: boolean;
}

export async function checkSession(): Promise<AxiosResponse<SessionStatus>> {
  const cookieStore = await cookies();

  const res = await api.get<SessionStatus>("/auth/session", {
    headers: {
      Cookie: cookieStore.toString(),
    },
  });

  return res;
}
