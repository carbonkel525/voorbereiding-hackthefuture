"use server";

import { createClient } from "@/lib/supabase/server";
import { headers } from "next/headers";
import { redirect } from "next/navigation";

type SignUpState = {
  error?: string;
};

export async function signUpAction(
  _prevState: SignUpState | undefined,
  formData: FormData
): Promise<SignUpState | undefined> {
  const supabase = await createClient();

  const email = formData.get("email");
  const password = formData.get("password");
  const repeatPassword = formData.get("repeat-password");

  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    typeof repeatPassword !== "string"
  ) {
    return { error: "Please fill in all fields correctly." };
  }

  if (password !== repeatPassword) {
    return { error: "Passwords do not match." };
  }

  const headersList = await headers();
  const origin = headersList.get("origin") ?? process.env.NEXT_PUBLIC_SITE_URL;

  const { error } = await supabase.auth.signUp({
    email,
    password,
    options: origin
      ? {
          emailRedirectTo: `${origin}/dashboard`,
        }
      : undefined,
  });

  if (error) {
    return { error: error.message };
  }

  redirect("/dashboard");
}
