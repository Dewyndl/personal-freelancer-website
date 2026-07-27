"use client";
import { useEffect } from "react";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return <main className="shell flex min-h-screen items-center py-20"><div><p className="eyebrow">Something went wrong</p><h1 className="mt-3 text-5xl font-bold tracking-tight md:text-7xl">A temporary detour.</h1><p className="prose mt-6 max-w-lg">The page could not finish loading. You can try again, or return to the home page.</p><div className="mt-8 flex flex-wrap gap-3"><button className="button" onClick={reset}>Try again</button><Link className="button button-quiet" href="/">Go home</Link></div></div></main>;
}
