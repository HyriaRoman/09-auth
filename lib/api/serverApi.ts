"use server";

import { cookies } from "next/headers";
import api from "./api";
import { AxiosResponse } from "axios";

export async function fetchNotes() {}

export async function fetchNoteById() {}

export async function getMe() {}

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
