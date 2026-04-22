import { createClient } from "@/lib/supabase/server"

export default async function TestPage() {
  const supabase = await createClient()

  const { data, error } = await supabase.auth.getUser()

  return (
    <div style={{ padding: 20 }}>
      <pre>{JSON.stringify({ user: data.user, error }, null, 2)}</pre>
    </div>
  )
}