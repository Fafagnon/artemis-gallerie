import { supabase } from "@/lib/supabase";
import {
  hashPassword,
  verifyPasswordAgainstHash,
  getAdminSecret,
} from "@/lib/auth";

const SETTINGS_KEY = "admin_password_hash";

/**
 * Checks whether the Supabase admin_settings table exists and is accessible
 */
export async function checkAdminSettingsTable(): Promise<boolean> {
  try {
    const { error } = await supabase.from("admin_settings").select("key").limit(1);
    return !error;
  } catch {
    return false;
  }
}

/**
 * Retrieves the stored password hash from Supabase
 */
export async function getStoredPasswordHash(): Promise<string | null> {
  try {
    const { data, error } = await supabase
      .from("admin_settings")
      .select("value")
      .eq("key", SETTINGS_KEY)
      .maybeSingle();

    if (error || !data) return null;
    return data.value;
  } catch {
    return null;
  }
}

/**
 * Saves a new password hash to Supabase admin_settings table
 */
export async function saveNewPassword(
  newPassword: string
): Promise<{ success: boolean; error?: string }> {
  try {
    const newHash = await hashPassword(newPassword);

    const { error } = await supabase
      .from("admin_settings")
      .upsert(
        {
          key: SETTINGS_KEY,
          value: newHash,
          updated_at: new Date().toISOString(),
        },
        { onConflict: "key" }
      );

    if (error) {
      console.error("Error saving new password in Supabase:", error);
      return {
        success: false,
        error:
          error.message ||
          "La table 'admin_settings' n'est pas encore créée dans Supabase.",
      };
    }

    return { success: true };
  } catch (err: any) {
    console.error("saveNewPassword exception:", err);
    return {
      success: false,
      error: err?.message || "Erreur inattendue.",
    };
  }
}

/**
 * Validates the entered password. Once a password has been set from the
 * back-office (stored hashed in Supabase), it is the only one accepted.
 * Before that, the ADMIN_PASSWORD environment variable is required.
 */
export async function verifyEnteredPassword(password: string): Promise<boolean> {
  if (!password || typeof password !== "string") return false;

  // 1. A password set from the back-office is the only valid one
  const storedHash = await getStoredPasswordHash();
  if (storedHash) {
    return verifyPasswordAgainstHash(password, storedHash);
  }

  // 2. Otherwise, the configured environment secret, never a default
  const secret = getAdminSecret();
  return secret !== "" && password.trim() === secret.trim();
}

