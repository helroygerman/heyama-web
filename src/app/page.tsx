// app/objects/page.tsx
"use client";

import { useEffect, useMemo, useState } from "react";
import { io, Socket } from "socket.io-client";
import {
  API_BASE_URL,
  ObjectItem,
  fetchObjects,
  deleteObject,
} from "@/lib/api";
import { ObjectForm } from "@/components/object-form";
import { ObjectCard } from "@/components/object-card";
import { LoadingSpinner } from "@/components/loading-spinner";
import { Package, Plus, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

let socket: Socket | null = null;

export default function ObjectsPage() {
  const [objects, setObjects] = useState<ObjectItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [wsConnected, setWsConnected] = useState(false);
  const [openCreate, setOpenCreate] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Stats dérivées
  const stats = useMemo(() => {
    const total = objects.length;
    const withImage = objects.filter((o) => !!o.imageUrl).length;
    const last =
      objects.length > 0
        ? new Date(objects[0].createdAt).toLocaleString()
        : "—";
    return {
      total,
      withImage,
      last,
    };
  }, [objects]);

  // Fetch initial
  const loadObjects = async () => {
    try {
      if (!refreshing) setLoading(true);
      const data = await fetchObjects();
      setObjects(data);
    } catch (err) {
      console.error("Failed to fetch objects", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadObjects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Socket.IO
  useEffect(() => {
    socket = io(API_BASE_URL, {
      transports: ["websocket", "polling"],
    });

    socket.on("connect", () => {
      console.log("✅ WebSocket connected", socket.id);
      setWsConnected(true);
    });

    socket.on("disconnect", () => {
      console.log("❌ WebSocket disconnected");
      setWsConnected(false);
    });

    socket.on("objectCreated", (obj: ObjectItem) => {
      setObjects((prev) => [obj, ...prev]);
    });

    return () => {
      socket?.disconnect();
    };
  }, []);

  const handleDelete = async (id: string) => {
    try {
      await deleteObject(id);
      setObjects((prev) => prev.filter((o) => o._id !== id));
    } catch (err) {
      console.error("Failed to delete", err);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    await loadObjects();
  };

  return (
    <main className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Package className="w-8 h-8" />
            <div>
              <h1 className="text-3xl font-bold">Heyama Objects</h1>
              <p className="text-sm text-white/80">
                Web dashboard — gestion en temps réel des Objects
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Statut temps réel */}
            <Badge
              variant={wsConnected ? "default" : "destructive"}
              className="flex items-center gap-1"
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  wsConnected ? "bg-green-400" : "bg-red-400"
                }`}
              />
              {wsConnected ? "Temps réel actif" : "WS déconnecté"}
            </Badge>

            {/* Bouton Refresh */}
            <Button
              variant="outline"
              size="icon"
              onClick={handleRefresh}
              disabled={refreshing}
              className="border-white/40 text-white hover:bg-white/10"
            >
              <RefreshCw
                className={`w-4 h-4 ${
                  refreshing ? "animate-spin" : ""
                }`}
              />
            </Button>

            {/* Bouton ouvrir modal */}
            <Dialog open={openCreate} onOpenChange={setOpenCreate}>
              <DialogTrigger asChild>
                <Button
                  variant="secondary"
                  size="lg"
                  className="font-semibold"
                >
                  <Plus className="w-4 h-4 mr-1" />
                  Nouvel Object
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle></DialogTitle>
                  
                </DialogHeader>
                <ObjectForm onSuccess={() => setOpenCreate(false)} />
              </DialogContent>
            </Dialog>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {/* Stats */}
        <section className="grid gap-4 md:grid-cols-3">
          <div className="bg-white rounded-xl shadow-sm p-4 border border-slate-100">
            <p className="text-sm text-slate-500">Total Objects</p>
            <p className="text-3xl font-bold mt-1">{stats.total}</p>
            <p className="text-xs text-slate-400 mt-1">
              Inclut toutes les entrées stockées dans MongoDB.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 border border-slate-100">
            <p className="text-sm text-slate-500">Avec image</p>
            <p className="text-3xl font-bold mt-1">{stats.withImage}</p>
            <p className="text-xs text-slate-400 mt-1">
              Objets disposant d’une image B2 valide.
            </p>
          </div>
          <div className="bg-white rounded-xl shadow-sm p-4 border border-slate-100">
            <p className="text-sm text-slate-500">Dernière création</p>
            <p className="text-lg font-semibold mt-1">{stats.last}</p>
            <p className="text-xs text-slate-400 mt-1">
              Se base sur le champ <code>createdAt</code>.
            </p>
          </div>
        </section>

        <Separator />

        {/* Liste */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold">
              Liste des Objects ({objects.length})
            </h2>
            {!loading && (
              <span className="text-xs text-slate-500">
                Auto‑mise à jour via Socket.IO
              </span>
            )}
          </div>

          {loading ? (
            <LoadingSpinner className="py-12" />
          ) : objects.length === 0 ? (
            <div className="text-center py-12 text-slate-500">
              Aucun object pour le moment. Cliquez sur{" "}
              <span className="font-semibold">“Nouvel Object”</span> pour
              commencer.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {objects.map((obj) => (
                <ObjectCard
                  key={obj._id}
                  object={obj}
                  onDelete={handleDelete}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
