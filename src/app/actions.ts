"use server";

import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";

function required(formData: FormData, key: string) {
  const value = String(formData.get(key) ?? "").trim();
  if (!value) {
    throw new Error(`${key} is required`);
  }
  return value;
}

function optional(formData: FormData, key: string, fallback = "") {
  const value = String(formData.get(key) ?? "").trim();
  return value || fallback;
}

function numeric(formData: FormData, key: string, fallback = 0) {
  const rawValue = String(formData.get(key) ?? "").trim();
  if (!rawValue) {
    return fallback;
  }

  const value = Number(formData.get(key));
  return Number.isFinite(value) ? value : fallback;
}

function dateValue(formData: FormData, key: string, fallbackDays = 30) {
  const value = String(formData.get(key) ?? "").trim();
  if (value) {
    const parsed = new Date(value);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed;
    }
  }

  const fallback = new Date();
  fallback.setDate(fallback.getDate() + fallbackDays);
  return fallback;
}

export async function createAccount(formData: FormData) {
  await prisma.account.create({
    data: {
      name: required(formData, "name"),
      segment: optional(formData, "segment", "General"),
      channel: optional(formData, "channel", "Retail"),
      tier: optional(formData, "tier", "Growth"),
      region: optional(formData, "region", "Unassigned"),
      owner: optional(formData, "owner", "Unassigned"),
      annualValue: numeric(formData, "annualValue"),
      margin: numeric(formData, "margin"),
      riskScore: numeric(formData, "riskScore"),
      status: optional(formData, "status", "Active"),
      certifications: optional(formData, "certifications", "Not specified"),
      terms: optional(formData, "terms", "Not specified"),
      nextReview: dateValue(formData, "nextReview"),
    },
  });

  revalidatePath("/");
}

export async function createContact(formData: FormData) {
  await prisma.contact.create({
    data: {
      name: required(formData, "name"),
      role: optional(formData, "role"),
      email: optional(formData, "email"),
      phone: optional(formData, "phone"),
      accountId: required(formData, "accountId"),
    },
  });

  revalidatePath("/");
}

export async function createOpportunity(formData: FormData) {
  await prisma.opportunity.create({
    data: {
      name: required(formData, "name"),
      stage: required(formData, "stage"),
      priority: required(formData, "priority"),
      estimatedValue: numeric(formData, "estimatedValue"),
      confidence: numeric(formData, "confidence", 50),
      closeDate: new Date(required(formData, "closeDate")),
      productLine: required(formData, "productLine"),
      accountId: required(formData, "accountId"),
    },
  });

  revalidatePath("/");
}

export async function createTask(formData: FormData) {
  const accountId = String(formData.get("accountId") ?? "").trim();

  await prisma.task.create({
    data: {
      title: required(formData, "title"),
      priority: required(formData, "priority"),
      dueAt: new Date(required(formData, "dueAt")),
      state: "Open",
      accountId: accountId || undefined,
    },
  });

  revalidatePath("/");
}

export async function moveOpportunity(formData: FormData) {
  await prisma.opportunity.update({
    where: { id: required(formData, "id") },
    data: { stage: required(formData, "stage") },
  });

  revalidatePath("/");
}

export async function completeTask(formData: FormData) {
  await prisma.task.update({
    where: { id: required(formData, "id") },
    data: { state: "Complete" },
  });

  revalidatePath("/");
}
