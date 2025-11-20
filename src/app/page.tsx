// app/page.tsx
"use client";

import { useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";
import { API_BASE_URL } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

type ObjectItem = {
  _id: string;
  title: string;
  description: string;
  imageUrl?: string;
  createdAt: string;
};

let socket!: Socket;

export default function HomePage() {
  const [objects, setObjects] = useState<ObjectItem[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  // Fetch initial list
  useEffect(() => {
    const fetchObjects = async () => {
      const res = await fetch(`${API_BASE_URL}/objects`, {
        cache: "no-store",
      });
      const data = await res.json();
      setObjects(data);
    };
    fetchObjects();
  }, []);

  // Socket.IO connection
  useEffect(() => {
    socket = io(API_BASE_URL, {
      transports: ["websocket"], // optionnel mais souvent utile en dev
    });

    socket.on("connect", () => {
      console.log("Connected to WS", socket.id);
    });

    socket.on("objectCreated", (obj: ObjectItem) => {
      setObjects((prev) => [obj, ...prev]);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !imageFile) return;
    setLoading(true);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("image", imageFile);

    try {
      const res = await fetch(`${API_BASE_URL}/objects`, {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        console.error("Failed to create object");
        return;
      }

      // On laisse Socket.IO mettre à jour la liste
      setTitle("");
      setDescription("");
      setImageFile(null);
      const input = document.getElementById(
        "image-input",
      ) as HTMLInputElement | null;
      if (input) input.value = "";
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    await fetch(`${API_BASE_URL}/objects/${id}`, {
      method: "DELETE",
    });
    setObjects((prev) => prev.filter((o) => o._id !== id));
  };

  return (
    <main className="min-h-screen p-4 max-w-5xl mx-auto space-y-6">
      <h1 className="text-3xl font-bold">Objects</h1>

      {/* Formulaire de création */}
      <Card className="p-4 space-y-4 bg-white">
        <h2 className="text-xl font-semibold">Create Object</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <Input
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <Textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <Input
            id="image-input"
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0] || null;
              setImageFile(file);
            }}
          />
          <Button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Create"}
          </Button>
        </form>
      </Card>

      {/* Liste des objects */}
      <div className="grid gap-4 md:grid-cols-2">
        {objects.map((obj) => (
          <Card key={obj._id} className="p-4 space-y-2 bg-white">
            {obj.imageUrl && (
              <img
                src={obj.imageUrl}
                alt={obj.title}
                className="w-full h-40 object-cover rounded"
              />
            )}
            <h2 className="font-semibold">{obj.title}</h2>
            <p className="text-sm text-slate-700">{obj.description}</p>
            <p className="text-xs text-slate-400">
              {new Date(obj.createdAt).toLocaleString()}
            </p>
            <div className="flex gap-2 mt-2">
              <Button
                variant="outline"
                onClick={() => (window.location.href = `/objects/${obj._id}`)}
              >
                View
              </Button>
              <Button
                variant="destructive"
                onClick={() => handleDelete(obj._id)}
              >
                Delete
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </main>
  );
}
