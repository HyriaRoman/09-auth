"use server";

import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";

import { fetchNotes } from "@/lib/api/serverApi";
import NotesClient from "./Notes.client";
import { NoteTag } from "@/types/note";

import { Metadata } from "next";

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const tag = slug[0];
  return {
    title: `Browsing ${tag} notes | NoteHub`,
    description: `Browsing ${tag} notes on NoteHub`,
    openGraph: {
      title: `Browsing ${tag} notes | NoteHub`,
      description: `Browsing ${tag} notes on NoteHub`,
      url: `${process.env.NEXT_PUBLIC_URL_BASE}/notes/filter/${tag}`,
      siteName: "NoteHub",
      images: [
        {
          url: `${process.env.NEXT_PUBLIC_URL_BASE}/images/notehub-og-meta.jpg`,
          width: 1200,
          height: 630,
          alt: `Browsing ${tag} notes on NoteHub`,
        },
      ],
      type: "website",
    },
  };
}

interface PageProps {
  params: Promise<{ slug: string[] }>;
}

export default async function Page({ params }: PageProps) {
  const queryClient = new QueryClient();
  const { slug } = await params;

  const tag = slug[0] as NoteTag;

  await queryClient.prefetchQuery({
    queryKey: ["notes", "", 1, tag],
    queryFn: async () => {
      return await fetchNotes("", 1, tag);
    },
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <NotesClient tag={tag} />
    </HydrationBoundary>
  );
}
