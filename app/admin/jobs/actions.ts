"use server";

import { revalidatePath } from "next/cache";
import { supabase } from "@/lib/supabase";

export async function publishJob(formData: FormData) {
  const id = String(formData.get("id") || "");

  const { error } = await supabase
    .from("jobs")
    .update({ status: "published" })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/jobs");
  revalidatePath("/jobs");
  revalidatePath("/");
}

export async function unpublishJob(formData: FormData) {
  const id = String(formData.get("id") || "");

  const { error } = await supabase
    .from("jobs")
    .update({ status: "pending" })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/jobs");
  revalidatePath("/jobs");
  revalidatePath("/");
}

export async function toggleFeaturedJob(formData: FormData) {
  const id = String(formData.get("id") || "");
  const featured = String(formData.get("featured") || "") === "true";

  const { error } = await supabase
    .from("jobs")
    .update({ featured: !featured })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/jobs");
  revalidatePath("/jobs");
  revalidatePath("/");
}

export async function deleteJob(formData: FormData) {
  const id = String(formData.get("id") || "");

  const { error } = await supabase.from("jobs").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }

  revalidatePath("/admin/jobs");
  revalidatePath("/jobs");
  revalidatePath("/");
}