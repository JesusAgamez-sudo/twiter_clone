import React from "react";
import { createServerComponentClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export default async function Home() {
  const supabase = createServerComponentClient({ cookies })
  const { data: post } = await supabase.from("posts").select()

  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-24">
      Hola twiter
      <pre>{JSON.stringify(post, null, 2)
        }
        </pre>

    </main>
  )
}