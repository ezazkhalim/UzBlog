import { createClient } from "../../lib/server";
import { redirect } from "next/navigation";
import DashboardClient from "./dashboard-client";

export default async function Dashboard() {
  const supabase = await createClient();

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (!user || authError) {
    return redirect("/signin");
  }

  const { data: blogs, error: blogError } = await supabase
    .from("blogs")
    .select("*")
    .order("created_at", { ascending: false });

  return <DashboardClient user={user} initialBlogs={blogs || []} />;
}