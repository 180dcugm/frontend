import { createClient as createSessionClient } from "@/integrations/supabase/admin";
import { createClient as createServiceClient } from "@/integrations/supabase/server";
import type { Participant, RegistrationType } from "./registration";

export const typeLabels: Record<RegistrationType, string> = {
  individual: "Individual",
  duo: "Duo",
  team: "Team",
};

export type BootcampRegistration = {
  id: string;
  submitted_at: string;
  registration_type: RegistrationType;
  participants: Participant[];
  referral_source: string;
  social_proof_url: string | null;
  expected_payment_idr: number;
  refund_bank: string;
  refund_account_number: string;
  confirmed_at?: string | null;
  confirmation_started_at?: string | null;
  confirmation_sent_emails?: string[];
};

export async function getBootcampAdmin() {
  const session = await createSessionClient();
  const { data: { user }, error: authError } = await session.auth.getUser();
  if (authError || !user) return { status: "signed-out" } as const;

  const supabase = createServiceClient();
  const { data, error } = await supabase.from("admin_users").select("id").eq("id", user.id).maybeSingle();
  if (error || !data) return { status: "forbidden" } as const;

  return { status: "admin", supabase } as const;
}
