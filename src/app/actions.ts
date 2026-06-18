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

function numeric(formData: FormData, key: string, fallback = 0) {
  const value = Number(formData.get(key));
  return Number.isFinite(value) ? value : fallback;
}

export async function createAccount(formData: FormData) {
  await prisma.account.create({
    data: {
      name: required(formData, "name"),
      segment: required(formData, "segment"),
      channel: required(formData, "channel"),
      tier: required(formData, "tier"),
      region: required(formData, "region"),
      owner: required(formData, "owner"),
      annualValue: numeric(formData, "annualValue"),
      margin: numeric(formData, "margin", 20),
      riskScore: numeric(formData, "riskScore", 15),
      status: required(formData, "status"),
      certifications: required(formData, "certifications"),
      terms: required(formData, "terms"),
      nextReview: new Date(required(formData, "nextReview")),
    },
  });

  revalidatePath("/");
}

export async function createContact(formData: FormData) {
  await prisma.contact.create({
    data: {
      name: required(formData, "name"),
      role: required(formData, "role"),
      email: required(formData, "email"),
      phone: required(formData, "phone"),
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
