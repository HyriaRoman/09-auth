"use client";

import { User } from "@/types/user";
import api from "./api";

import type { Note, NewNote, NoteId, NoteTag } from "@/types/note.ts";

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
  const res = await api.get<NotehubFetchResponse>("/notes", {
    params: {
      search: query,
      page,
      perPage: 12,
      ...tagFilter,
    },
  });
  return res.data;
}

export async function fetchNoteById(id: NoteId): Promise<Note> {
  const res = await api.get<Note>(`/notes/${id}`);
  return res.data;
}

export async function createNote(newNote: NewNote): Promise<Note> {
  const res = await api.post<Note>("/notes", newNote);
  return res.data;
}

export async function deleteNote(noteId: NoteId): Promise<Note> {
  const res = await api.delete<Note>(`/notes/${noteId}`);
  return res.data;
}

interface RegisterRequest {
  email: string;
  password: string;
}

export async function register(data: RegisterRequest): Promise<User> {
  const res = await api.post<User>(`/auth/register`, data);
  return res.data;
}

interface LoginRequest {
  email: string;
  password: string;
}

export async function login(data: LoginRequest): Promise<User> {
  const res = await api.post<User>(`/auth/login`, data);
  return res.data;
}

export async function logout() {
  await api.post("/auth/logout");
}

interface SessionStatus {
  success: boolean;
}

export async function checkSession(): Promise<boolean> {
  const res = await api.get<SessionStatus>(`/auth/session`);
  return res.data.success;
}

export async function getMe(): Promise<User> {
  const res = await api.get<User>(`/users/me`);
  return res.data;
}

interface EditProfileRequest{
  email?: string,
  username?: string,
}

export async function updateMe(data: EditProfileRequest): Promise<User> {
  const res = await api.patch<User>(`/users/me`, data);
  return res.data;
}
