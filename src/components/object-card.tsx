// components/object-card.tsx
"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ObjectItem } from "@/lib/api";
import { formatDate } from "@/lib/utils";
import { Eye, Trash2, Calendar } from "lucide-react";
import { useRouter } from "next/navigation";

export function ObjectCard({
  object,
  onDelete,
}: {
  object: ObjectItem;
  onDelete: (id: string) => void;
}) {
  const router = useRouter();

  return (
    <Card className="group overflow-hidden bg-white shadow-md hover:shadow-xl transition-all duration-300 animate-fade-in">
      <div className="relative h-48 overflow-hidden bg-slate-200">
        {object.imageUrl ? (
          <img
            src={object.imageUrl}
            alt={object.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-slate-400">
            No image
          </div>
        )}
      </div>

      <div className="p-4 space-y-3">
        <h3 className="font-bold text-lg text-slate-900 line-clamp-1">
          {object.title}
        </h3>
        <p className="text-sm text-slate-600 line-clamp-2">
          {object.description}
        </p>

        <div className="flex items-center gap-1 text-xs text-slate-400">
          <Calendar className="w-3 h-3" />
          {formatDate(object.createdAt)}
        </div>

        <div className="flex gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => router.push(`/objects/${object._id}`)}
          >
            <Eye className="w-4 h-4 mr-1" />
            Voir
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => onDelete(object._id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
