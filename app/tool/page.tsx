"use client";

import { useState, useEffect } from "react";
import { MapboxMap } from "@/components/mapbox/MapboxMap";
import { Button } from "@/components/lib-ary/button/Button";
import { Icons } from "@/components/lib-ary/icons/Icons";
import { PaperHeader } from "@/components/PaperHeader";
import { PaperFooter } from "@/components/PaperFooter";

/* ------------------------------------------------------------------ */
/*  Types                                                             */
/* ------------------------------------------------------------------ */
interface Pin {
  id: string;
  lngLat: [number, number];
  photo: string; // data URL
  note: string;
  tag: string;
  mood: string;
  createdAt: string;
}

/* ------------------------------------------------------------------ */
/*  Helpers                                                           */
/* ------------------------------------------------------------------ */
const STORAGE_KEY = "pindrop_pins";

function loadPins(): Pin[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

function savePins(pins: Pin[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(pins));
}

/* ------------------------------------------------------------------ */
/*  Sub‑components                                                    */
/* ------------------------------------------------------------------ */

function PinForm({
  lngLat,
  onSave,
  onCancel,
}: {
  lngLat: [number, number];
  onSave: (pin: Omit<Pin, "id" | "createdAt">) => void;
  onCancel: () => void;
}) {
  const [photo, setPhoto] = useState("");
  const [note, setNote] = useState("");
  const [tag, setTag] = useState("café");
  const [mood, setMood] = useState("happy");

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setPhoto(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    onSave({ lngLat, photo, note: note.trim(), tag, mood });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl border border-border p-6 space-y-5"
    >
      <div className="flex items-center justify-between">
        <h3 className="font-display text-lg font-semibold text-foreground">
          New Pin
        </h3>
        <button
          type="button"
          onClick={onCancel}
          className="text-muted-foreground hover:text-foreground"
          aria-label="Cancel"
        >
          <Icons.X size={20} />
        </button>
      </div>

      {/* File */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">
          Photo
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="block w-full text-sm text-muted-foreground file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-medium file:bg-primary/10 file:text-primary hover:file:bg-primary/20"
        />
        {photo && (
          <img
            src={photo}
            alt="Preview"
            className="mt-3 w-24 h-24 object-cover rounded-lg border border-border"
          />
        )}
      </div>

      {/* Note */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-1.5">
          Note
        </label>
        <textarea
          value={note}
          onChange={(e) => setNote(e.target.value)}
          rows={2}
          className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          placeholder="Why did you love this spot?"
        />
      </div>

      {/* Tag + Mood inline */}
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Tag
          </label>
          <select
            value={tag}
            onChange={(e) => setTag(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            {["café", "viewpoint", "hidden-gem", "food", "museum"].map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-foreground mb-1.5">
            Mood
          </label>
          <select
            value={mood}
            onChange={(e) => setMood(e.target.value)}
            className="w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            {["happy", "peaceful", "excited", "nostalgic"].map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </div>
      </div>

      <Button type="submit" variant="primary" className="w-full">
        Save Pin
      </Button>
    </form>
  );
}

function PinPopup({ pin }: { pin: Pin }) {
  return (
    <div className="text-sm space-y-2 max-w-[220px]">
      {pin.photo && (
        <img
          src={pin.photo}
          alt="Pin"
          className="w-full h-28 object-cover rounded-lg border border-border"
        />
      )}
      <p className="font-medium text-foreground">{pin.note}</p>
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span className="bg-primary/10 text-primary px-2 py-0.5 rounded-full">
          {pin.tag}
        </span>
        <span>{pin.mood}</span>
      </div>
    </div>
  );
}

function PinList({
  pins,
  onDelete,
}: {
  pins: Pin[];
  onDelete: (id: string) => void;
}) {
  return (
    <div className="space-y-3">
      {pins.map((pin) => (
        <div
          key={pin.id}
          className="bg-white rounded-xl border border-border p-4 flex items-start gap-4 group"
        >
          {pin.photo ? (
            <img
              src={pin.photo}
              alt=""
              className="w-14 h-14 object-cover rounded-lg border border-border flex-shrink-0"
            />
          ) : (
            <div className="w-14 h-14 bg-muted rounded-lg flex items-center justify-center flex-shrink-0">
              <Icons.MapPin size={20} className="text-muted-foreground" />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">
              {pin.note}
            </p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                {pin.tag}
              </span>
              <span className="text-xs text-muted-foreground">{pin.mood}</span>
            </div>
          </div>
          <button
            onClick={() => onDelete(pin.id)}
            className="text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
            aria-label="Delete pin"
          >
            <Icons.Trash2 size={16} />
          </button>
        </div>
      ))}
      {pins.length === 0 && (
        <p className="text-sm text-muted-foreground text-center py-8">
          No pins yet. Click on the map to add your first spot.
        </p>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Page                                                              */
/* ------------------------------------------------------------------ */
export default function ToolPage() {
  const [pins, setPins] = useState<Pin[]>([]);
  const [draftLngLat, setDraftLngLat] = useState<[number, number] | null>(null);
  const [filterTag, setFilterTag] = useState("all");
  const [filterMood, setFilterMood] = useState("all");

  useEffect(() => {
    setPins(loadPins());
  }, []);

  useEffect(() => {
    if (pins.length > 0) savePins(pins);
  }, [pins]);

  const handleMapClick = (lngLat: [number, number]) => {
    setDraftLngLat(lngLat);
  };

  const handleSavePin = (data: Omit<Pin, "id" | "createdAt">) => {
    const newPin: Pin = {
      ...data,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setPins((prev) => [...prev, newPin]);
    setDraftLngLat(null);
  };

  const handleDeletePin = (id: string) => {
    setPins((prev) => prev.filter((p) => p.id !== id));
  };

  const filteredPins = pins.filter((p) => {
    if (filterTag !== "all" && p.tag !== filterTag) return false;
    if (filterMood !== "all" && p.mood !== filterMood) return false;
    return true;
  });

  const markers = filteredPins.map((p) => ({
    id: p.id,
    lngLat: p.lngLat,
    color: "#7A9E7E",
    popupHtml: `<div id="pin-popup-${p.id}"></div>`, // We'll handle popups imperatively if needed, but MapboxMap native popup works with plain html
  }));

  // For plain HTML popups we embed the content directly
  const markersWithContent = filteredPins.map((p) => {
    const photoHtml = p.photo
      ? `<img src="${p.photo}" alt="" style="width:100%;height:6rem;object-fit:cover;border-radius:0.5rem;margin-bottom:0.5rem;border:1px solid #d1d5db" />`
      : "";
    return {
      id: p.id,
      lngLat: p.lngLat,
      color: "#7A9E7E",
      popupHtml: `<div style="font-size:0.875rem;max-width:200px">${photoHtml}<p style="font-weight:500;color:#1C1B1A;margin:0 0 0.25rem">${p.note}</p><div style="display:flex;gap:0.5rem;font-size:0.75rem;color:#6b7280"><span style="background:#f0f4f1;color:#7A9E7E;padding:0.125rem 0.5rem;border-radius:9999px">${p.tag}</span><span>${p.mood}</span></div></div>`,
    };
  });

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10">
      <PaperHeader />

      <div className="mt-8 mb-6">
        <h1 className="font-display text-3xl font-semibold text-foreground">
          Your Map
        </h1>
        <p className="text-muted-foreground mt-1">
          Click anywhere on the map to drop a pin.
        </p>
      </div>

      {/* Map — full width, paper card */}
      <div className="bg-white rounded-xl border border-border overflow-hidden mb-8">
        <MapboxMap
          className="h-[60vh] w-full"
          center={[-98.5795, 39.8283]} // Center US
          zoom={3}
          markers={markersWithContent}
          onMapClick={handleMapClick}
        />
      </div>

      {/* Draft pin form */}
      {draftLngLat && (
        <div className="mb-8 max-w-lg mx-auto">
          <PinForm
            lngLat={draftLngLat}
            onSave={handleSavePin}
            onCancel={() => setDraftLngLat(null)}
          />
        </div>
      )}

      {/* Filters + Pin list */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Filters — narrow column */}
        <aside className="space-y-4">
          <h2 className="font-display text-lg font-semibold text-foreground">
            Filters
          </h2>
          <div className="bg-white rounded-xl border border-border p-4 space-y-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Tag
              </label>
              <select
                value={filterTag}
                onChange={(e) => setFilterTag(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option value="all">All</option>
                {["café", "viewpoint", "hidden-gem", "food", "museum"].map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
                Mood
              </label>
              <select
                value={filterMood}
                onChange={(e) => setFilterMood(e.target.value)}
                className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/30"
              >
                <option value="all">All</option>
                {["happy", "peaceful", "excited", "nostalgic"].map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </aside>

        {/* Pin list — editorial paper cards */}
        <div className="lg:col-span-2">
          <h2 className="font-display text-lg font-semibold text-foreground mb-4">
            Your Pins ({filteredPins.length})
          </h2>
          <PinList pins={filteredPins} onDelete={handleDeletePin} />
        </div>
      </section>

      <PaperFooter />
    </div>
  );
}