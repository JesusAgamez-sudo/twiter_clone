import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export default function Home() {
  return (
    <main>
      <h1>Home</h1>
      <p>This is the home page</p>
    </main>
  );
}