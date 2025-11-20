// components/object-form.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { createObject } from "@/lib/api";
import { Upload, X } from "lucide-react";

export function ObjectForm({ onSuccess }: { onSuccess?: () => void }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    setImageFile(file);
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !imageFile) {
      setError("Tous les champs sont requis");
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("image", imageFile);

    try {
      await createObject(formData);
      setTitle("");
      setDescription("");
      setImageFile(null);
      setPreview(null);
      const input = document.getElementById("image-input") as HTMLInputElement;
      if (input) input.value = "";
      onSuccess?.();
    } catch (err) {
      setError("Erreur lors de la création");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6 bg-white shadow-lg rounded-xl animate-scale-in">
      <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
        <Upload className="w-6 h-6 text-primary" />
        Créer un Object
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="text-sm font-medium text-slate-700">Titre</label>
          <Input
            placeholder="Ex: Mon premier object"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="mt-1"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">
            Description
          </label>
          <Textarea
            placeholder="Décrivez votre object..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="mt-1 min-h-[100px]"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700">Image</label>
          <Input
            id="image-input"
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="mt-1"
          />
          {preview && (
            <div className="mt-3 relative w-full h-48 rounded-lg overflow-hidden">
              <img
                src={preview}
                alt="Preview"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setImageFile(null);
                  setPreview(null);
                  const input = document.getElementById(
                    "image-input",
                  ) as HTMLInputElement;
                  if (input) input.value = "";
                }}
                className="absolute top-2 right-2 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-2 rounded-lg text-sm">
            {error}
          </div>
        )}

        <Button
          type="submit"
          disabled={loading}
          className="w-full"
          size="lg"
        >
          {loading ? "Création en cours..." : "Créer"}
        </Button>
      </form>
    </Card>
  );
}
