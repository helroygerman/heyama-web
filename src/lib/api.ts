// lib/api.ts
export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:3000";

export type ObjectItem = {
  _id: string;
  title: string;
  description: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt?: string;
};

export async function fetchObjects(): Promise<ObjectItem[]> {
  const res = await fetch(`${API_BASE_URL}/objects`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch objects");
  return res.json();
}

export async function fetchObjectById(id: string): Promise<ObjectItem> {
  const res = await fetch(`${API_BASE_URL}/objects/${id}`, {
    cache: "no-store",
  });
  if (!res.ok) throw new Error("Failed to fetch object");
  return res.json();
}

export async function createObject(formData: FormData): Promise<ObjectItem> {
  const res = await fetch(`${API_BASE_URL}/objects`, {
    method: "POST",
    body: formData,
  });
  if (!res.ok) throw new Error("Failed to create object");
  return res.json();
}

export async function deleteObject(id: string): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/objects/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Failed to delete object");
}
