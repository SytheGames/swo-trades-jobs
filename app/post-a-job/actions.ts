"use server";

import { supabase } from "@/lib/supabase";
import { slugify } from "@/lib/slugify";
import { redirect } from "next/navigation";

export async function createJob(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const company = String(formData.get("company") || "").trim();
  const location = String(formData.get("location") || "").trim();
  const city = String(formData.get("city") || "").trim();
  const trade = String(formData.get("trade") || "").trim();
  const type = String(formData.get("type") || "").trim();
  const salary = String(formData.get("salary") || "").trim();
  const description = String(formData.get("description") || "").trim();

  if (
    !title ||
    !company ||
    !location ||
    !city ||
    !trade ||
    !type ||
    !description
  ) {
    throw new Error("Please fill in all required fields.");
  }

  const baseSlug = slugify(`${title}-${city}`);
  const slug = `${baseSlug}-${Date.now()}`;

  const { error } = await supabase.from("jobs").insert({
    title,
    slug,
    company,
    location,
    city,
    trade,
    type,
    salary: salary || null,
    description,
    featured: false,
    status: "pending",
  });

  if (error) {
    throw new Error(error.message);
  }

  redirect("/post-a-job/success");
}