import { createClient as createSessionClient } from "@/integrations/supabase/admin";
import { createClient as createServiceClient } from "@/integrations/supabase/server";

export async function getBootcampAdmin() {
  const session = await createSessionClient();
  const { data: { user }, error: authError } = await session.auth.getUser();
  if (authError || !user) return { status: "signed-out" } as const;

  const supabase = createServiceClient();
  const { data, error } = await supabase.from("admin_users").select("id").eq("id", user.id).maybeSingle();
  if (error || !data) return { status: "forbidden" } as const;

  return { status: "admin", supabase } as const;
}
