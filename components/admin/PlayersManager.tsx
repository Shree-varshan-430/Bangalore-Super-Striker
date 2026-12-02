"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Users,
  Plus,
  Trash2,
  Edit3,
  Search,
  Filter,
  Upload,
  CheckCircle2,
  ShieldCheck,
  Shirt,
  X,
  AlertCircle,
  Shield,
  Compass,
  Flame,
} from "lucide-react";
import {
  getPositionCategory,
  POSITION_CATEGORIES,
  PositionCategory,
} from "@/lib/positions";

export type PlayerRecord = {
  id: number;
  name: string;
  number: string;
  isCaptain?: boolean;
  squadTier: string;
  category: "SENIOR SQUAD" | "DEVELOPMENT SQUAD" | "YOUTH ACADEMY";
  position: string;
  bio: string;
  nationality: string;
  dob?: string;
  image: string;
};

interface PlayersManagerProps {
  players: PlayerRecord[];
  onRefresh: () => void;
  showStatus: (msg: string, type?: "success" | "error") => void;
}

const tierColors: Record<string, string> = {
  "Senior First Team": "#1B4193",
  "Development Squad": "#16a34a",
  "Youth Academy": "#b45309",
};

export default function PlayersManager({
  players,
  onRefresh,
  showStatus,
}: PlayersManagerProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [selectedPosition, setSelectedPosition] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPlayer, setEditingPlayer] = useState<PlayerRecord | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState<{
    name: string;
    number: string;
    isCaptain: boolean;
    squadTier: string;
    category: "SENIOR SQUAD" | "DEVELOPMENT SQUAD" | "YOUTH ACADEMY";
    position: string;
    bio: string;
    nationality: string;
    dob: string;
    image: string;
  }>({
    name: "",
    number: "",
    isCaptain: false,
    squadTier: "Senior First Team",
    category: "SENIOR SQUAD",
    position: "",
    bio: "",
    nationality: "India",
    dob: "",
    image: "/assets/imgs/clubs/Player1.jpeg",
  });

  const handleOpenAdd = () => {
    setEditingPlayer(null);
    setForm({
      name: "",
      number: "",
      isCaptain: false,
      squadTier: "Senior First Team",
      category: "SENIOR SQUAD",
      position: "",
      bio: "Registered Bangalore Super Strikers FC athlete developing through structured squad training and competitive match circuits.",
      nationality: "India",
      dob: "",
      image: "/assets/imgs/clubs/Player1.jpeg",
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (player: PlayerRecord) => {
    setEditingPlayer(player);
    setForm({
      name: player.name || `Player #${player.number}`,
      number: player.number,
      isCaptain: Boolean(player.isCaptain),
      squadTier: player.squadTier,
      category: player.category,
      position: player.position || "",
      bio: player.bio || "",
      nationality: player.nationality || "India",
      dob: player.dob || "",
      image: player.image || "/assets/imgs/clubs/Player1.jpeg",
    });
    setModalOpen(true);
  };

  const handleToggleCaptain = async (player: PlayerRecord) => {
    const nextState = !player.isCaptain;
    try {
      const res = await fetch("/api/admin/players", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: player.id,
          isCaptain: nextState,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update captain");
      showStatus(
        nextState
          ? `${player.name || `Player #${player.number}`} set as ${player.category} Captain (centered on Teams page)!`
          : `Removed captain status from ${player.name || `Player #${player.number}`}`
      );
      onRefresh();
    } catch (err: any) {
      showStatus(err.message || "Failed to toggle captain", "error");
    }
  };

  const handleImageUpload = async (file: File) => {
    setUploadingImage(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Upload failed");
      setForm((prev) => ({ ...prev, image: data.url }));
      showStatus("Player photo uploaded successfully!");
    } catch (err: any) {
      showStatus(err.message || "Failed to upload photo", "error");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.number.trim()) {
      showStatus("Please provide a jersey number", "error");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...form,
        id: editingPlayer?.id,
      };

      const res = await fetch("/api/admin/players", {
        method: editingPlayer ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save player");

      showStatus(
        editingPlayer
          ? `Player #${form.number} profile updated!`
          : `New Player #${form.number} added to squad roster!`
      );
      setModalOpen(false);
      setEditingPlayer(null);
      onRefresh();
    } catch (err: any) {
      showStatus(err.message || "Error saving player profile", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (player: PlayerRecord) => {
    const confirmName = player.name || `Player #${player.number}`;
    if (!confirm(`Are you sure you want to remove ${confirmName} (#${player.number}) from the roster?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/players?id=${player.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete player");
      showStatus(`Player #${player.number} removed from roster`);
      onRefresh();
    } catch (err: any) {
      showStatus(err.message || "Error deleting player", "error");
    }
  };

  const filteredPlayers = players.filter((p) => {
    const matchCategory =
      selectedCategory === "ALL" || p.category === selectedCategory;
    const matchPosition =
      selectedPosition === "ALL" ||
      getPositionCategory(p.position) === selectedPosition;
    const q = searchQuery.toLowerCase().trim();
    const matchSearch =
      !q ||
      p.number.toLowerCase().includes(q) ||
      (p.name && p.name.toLowerCase().includes(q)) ||
      (p.position && p.position.toLowerCase().includes(q)) ||
      (p.squadTier && p.squadTier.toLowerCase().includes(q));
    return matchCategory && matchPosition && matchSearch;
  });

  const categoryFiltered =
    selectedCategory === "ALL"
      ? players
      : players.filter((p) => p.category === selectedCategory);

  const counts = {
    ALL: players.length,
    "SENIOR SQUAD": players.filter((p) => p.category === "SENIOR SQUAD").length,
    "DEVELOPMENT SQUAD": players.filter((p) => p.category === "DEVELOPMENT SQUAD").length,
    "YOUTH ACADEMY": players.filter((p) => p.category === "YOUTH ACADEMY").length,
  };

  const posCounts: Record<string, number> = {
    ALL: categoryFiltered.length,
    Goalkeeper: categoryFiltered.filter((p) => getPositionCategory(p.position) === "Goalkeeper").length,
    Defender: categoryFiltered.filter((p) => getPositionCategory(p.position) === "Defender").length,
    Midfielder: categoryFiltered.filter((p) => getPositionCategory(p.position) === "Midfielder").length,
    Striker: categoryFiltered.filter((p) => getPositionCategory(p.position) === "Striker").length,
  };

  return (
    <div className="space-y-6">
      {/* Header Box */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#1B4193] text-white">
              SQUAD ROSTER
            </span>
            <span className="text-xs text-gray-500 font-semibold">
              {players.length} Registered Players
            </span>
          </div>
          <h2 className="font-display font-black text-xl uppercase tracking-tight text-[#11123c]">
            Players Profile Manager
          </h2>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl leading-relaxed">
            Manage player names, jersey numbers, squad tiers, positions, bio details, and photos. Updates reflect instantly on the <strong>Players Roster Page</strong> (<code>/players</code>).
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#e9d319] text-[#11123c] hover:bg-[#1B4193] hover:text-white font-display font-black text-xs uppercase tracking-wider transition-colors shadow-md cursor-pointer shrink-0"
        >
          <Plus size={16} />
          <span>Add New Player</span>
        </button>
      </div>

      {/* Filter Tabs & Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-xs space-y-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {(["ALL", "SENIOR SQUAD", "DEVELOPMENT SQUAD", "YOUTH ACADEMY"] as const).map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                  }}
                  className={`px-3 py-1.5 text-xs font-black uppercase rounded-lg transition-all cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-[#11123c] text-white shadow-xs"
                      : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                  }`}
                >
                  {cat === "ALL" ? "All Squads" : cat}
                  <span className="ml-1.5 text-[10px] opacity-70">
                    ({counts[cat]})
                  </span>
                </button>
              )
            )}
          </div>

          {/* Search */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search name, jersey #, position..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193] focus:bg-white"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-gray-400 hover:text-gray-700 cursor-pointer"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Position Filter Row */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-gray-100">
          <span className="text-[10px] font-black uppercase tracking-wider text-gray-400 mr-1">
            Position:
          </span>
          <button
            onClick={() => setSelectedPosition("ALL")}
            className={`px-2.5 py-1 text-[11px] font-black uppercase rounded-md transition-all cursor-pointer ${
              selectedPosition === "ALL"
                ? "bg-[#1B4193] text-white"
                : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
            }`}
          >
            All Positions ({posCounts["ALL"]})
          </button>
          {POSITION_CATEGORIES.map((cat) => {
            const count = posCounts[cat.key] || 0;
            const isPosActive = selectedPosition === cat.key;
            return (
              <button
                key={cat.key}
                onClick={() => setSelectedPosition(cat.key)}
                className={`px-2.5 py-1 text-[11px] font-black uppercase rounded-md transition-all cursor-pointer flex items-center gap-1.5 ${
                  isPosActive
                    ? "bg-[#1B4193] text-white shadow-xs"
                    : "bg-gray-50 text-gray-600 hover:bg-gray-100 border border-gray-200"
                }`}
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: isPosActive ? "#e9d319" : cat.accentColor }}
                />
                <span>{cat.singular}</span>
                <span className={`text-[10px] ${isPosActive ? "opacity-80" : "text-gray-400"}`}>
                  ({count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Players Cards Grid */}
      {filteredPlayers.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
          <Shirt className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="font-display font-black text-lg uppercase text-gray-700 mb-1">
            No Players Found
          </h3>
          <p className="text-xs text-gray-400 max-w-md mx-auto mb-6">
            No player profiles match your active filters. Try searching with a different term or add a new squad member.
          </p>
          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1B4193] text-white text-xs font-black uppercase rounded-lg hover:bg-[#11123c] transition-colors"
          >
            <Plus size={14} />
            <span>Add Player</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredPlayers.map((player) => (
            <div
              key={player.id}
              className="group bg-white rounded-xl border border-gray-200 shadow-xs hover:shadow-md transition-all flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Photo Header */}
                <div className="relative aspect-[3/3.8] w-full bg-gray-100 overflow-hidden">
                  <Image
                    src={player.image}
                    alt={player.name || `Player #${player.number}`}
                    fill
                    className="object-cover object-top"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  {/* Position Badge Top Left */}
                  {(() => {
                    const posCat = getPositionCategory(player.position);
                    const catMeta = POSITION_CATEGORIES.find((c) => c.key === posCat);
                    return catMeta ? (
                      <div className="absolute top-2 left-2">
                        <span
                          className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded shadow-sm inline-block font-sans text-white"
                          style={{ backgroundColor: catMeta.accentColor }}
                        >
                          {catMeta.badgeCode}
                        </span>
                      </div>
                    ) : null;
                  })()}

                  {/* Jersey number */}
                  <div className="absolute top-2 right-2 bg-black/60 backdrop-blur-xs text-[#e9d319] font-display font-black text-xl px-2.5 py-0.5 rounded-lg border border-white/10">
                    #{player.number}
                  </div>

                  {/* Tier & Captain Pills */}
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between gap-1">
                    <span
                      className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded text-white shadow-xs"
                      style={{
                        background: tierColors[player.squadTier] || "#1B4193",
                      }}
                    >
                      {player.squadTier}
                    </span>
                    {player.isCaptain && (
                      <span className="text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-[#e9d319] text-[#11123c] shadow-xs">
                        CAPTAIN (C)
                      </span>
                    )}
                  </div>
                </div>

                {/* Details */}
                <div className="p-4">
                  <p className="text-[10px] font-bold text-[#1B4193] uppercase tracking-wider mb-0.5">
                    {player.position || "Squad Athlete"}
                  </p>
                  <h4 className="font-display font-black text-base uppercase text-[#11123c] mb-1 truncate">
                    {player.name || `Player #${player.number}`}
                  </h4>
                  {player.dob && (
                    <p className="text-[11px] font-bold text-gray-500 mb-1">
                      DOB: <span className="text-[#11123c]">{player.dob}</span>{" "}
                      <span className="text-[9px] uppercase tracking-wider text-gray-400">(Admin Only)</span>
                    </p>
                  )}
                  <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed">
                    {player.bio}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-3 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => handleToggleCaptain(player)}
                  className={`px-2.5 py-1 rounded-md text-[10px] font-black uppercase tracking-wider transition-all cursor-pointer ${
                    player.isCaptain
                      ? "bg-[#e9d319] text-[#11123c] shadow-xs hover:bg-[#d4bf12]"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-[#11123c] hover:text-[#11123c]"
                  }`}
                  title={player.isCaptain ? "Remove Captain" : `Set as ${player.category} Captain`}
                >
                  {player.isCaptain ? "★ Captain" : "Set Captain"}
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleOpenEdit(player)}
                    className="p-1.5 rounded-lg text-gray-600 hover:text-[#1B4193] hover:bg-white transition-colors cursor-pointer"
                    title="Edit Player Details"
                  >
                    <Edit3 size={15} />
                  </button>
                  <button
                    onClick={() => handleDelete(player)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-white transition-colors cursor-pointer"
                    title="Delete Player"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ================= MODAL: ADD / EDIT PLAYER ================= */}
      {modalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-start sm:items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-gray-100 my-auto max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-gray-150">
              <div className="flex items-center gap-2">
                <Shirt className="text-[#1B4193] w-5 h-5" />
                <h3 className="font-display font-black text-lg uppercase text-[#11123c]">
                  {editingPlayer ? `Edit Player #${editingPlayer.number}` : "Add New Player Profile"}
                </h3>
              </div>
              <button
                onClick={() => setModalOpen(false)}
                className="text-gray-400 hover:text-gray-700 p-1 cursor-pointer"
              >
                <X size={18} />
              </button>
            </div>

            <form onSubmit={handleSave} className="space-y-4 pt-4">
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                {/* Jersey Number */}
                <div className="sm:col-span-4">
                  <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                    Jersey Number *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={3}
                    placeholder="09"
                    value={form.number}
                    onChange={(e) => setForm({ ...form, number: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-bold text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                  />
                  <span className="text-[10px] text-gray-400">e.g. 07, 10, 99</span>
                </div>

                {/* Player Name */}
                <div className="sm:col-span-8">
                  <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                    Player Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Full Player Name (or Squad Player #01)"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-bold text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Squad Category */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                    Squad Category *
                  </label>
                  <select
                    value={form.category}
                    onChange={(e) => {
                      const cat = e.target.value as "SENIOR SQUAD" | "DEVELOPMENT SQUAD" | "YOUTH ACADEMY";
                      const defaultTier =
                        cat === "SENIOR SQUAD"
                          ? "Senior First Team"
                          : cat === "YOUTH ACADEMY"
                          ? "Youth Academy"
                          : "Development Squad";
                      setForm({ ...form, category: cat, squadTier: defaultTier });
                    }}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                  >
                    <option value="SENIOR SQUAD">SENIOR SQUAD</option>
                    <option value="DEVELOPMENT SQUAD">DEVELOPMENT SQUAD</option>
                    <option value="YOUTH ACADEMY">YOUTH ACADEMY</option>
                  </select>
                </div>

                {/* Squad Tier Label */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                    Squad Tier Label *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Senior First Team / Youth Academy"
                    value={form.squadTier}
                    onChange={(e) => setForm({ ...form, squadTier: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Position */}
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <label className="block text-xs font-black uppercase tracking-wider text-gray-700">
                      Position / Role *
                    </label>
                    <span className="text-[10px] text-gray-400">Canonical: {getPositionCategory(form.position)}</span>
                  </div>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Defender, Goalkeeper, Midfielder, Striker"
                    value={form.position}
                    onChange={(e) => setForm({ ...form, position: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                  />
                  {/* Quick Preset Buttons */}
                  <div className="flex flex-wrap items-center gap-1.5 mt-2">
                    {POSITION_CATEGORIES.map((cat) => (
                      <button
                        key={cat.key}
                        type="button"
                        onClick={() => setForm({ ...form, position: cat.singular })}
                        className={`px-2 py-0.5 text-[10px] font-black uppercase rounded cursor-pointer transition-colors ${
                          getPositionCategory(form.position) === cat.key
                            ? "bg-[#1B4193] text-white"
                            : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                        }`}
                      >
                        {cat.singular}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Nationality & Date of Birth (Admin Only) */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                      Nationality
                    </label>
                    <input
                      type="text"
                      placeholder="India"
                      value={form.nationality}
                      onChange={(e) => setForm({ ...form, nationality: e.target.value })}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                      Date of Birth <span className="text-[10px] font-bold text-amber-600">(Admin Only)</span>
                    </label>
                    <input
                      type="date"
                      value={form.dob}
                      onChange={(e) => setForm({ ...form, dob: e.target.value })}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                    />
                    <span className="text-[10px] text-gray-400">Hidden on the live Teams page</span>
                  </div>
                </div>
              </div>

              {/* Photo Upload & Path */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                  Player Photo
                </label>
                <div className="flex items-center gap-3 mb-2">
                  <div className="relative w-16 h-20 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 shrink-0">
                    {form.image ? (
                      <Image
                        src={form.image}
                        alt="Preview"
                        fill
                        className="object-cover object-top"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-300">
                        <Shirt size={20} />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="/assets/imgs/players/... or uploaded URL"
                      value={form.image}
                      onChange={(e) => setForm({ ...form, image: e.target.value })}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193] mb-1.5"
                    />
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-100 text-gray-700 hover:bg-gray-200 text-xs font-bold uppercase tracking-wider cursor-pointer">
                      <Upload size={12} />
                      <span>{uploadingImage ? "Uploading..." : "Upload New Photo"}</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) handleImageUpload(file);
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* Bio */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                  Player Bio / Profile Summary
                </label>
                <textarea
                  rows={3}
                  placeholder="Player profile description, tactical attributes, and competition highlights..."
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193] resize-none"
                />
              </div>

              {/* Captain Toggle inside Modal */}
              <label className="flex items-center gap-3 p-3 rounded-xl bg-[#F8F9FC] border border-gray-200 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.isCaptain}
                  onChange={(e) => setForm({ ...form, isCaptain: e.target.checked })}
                  className="w-4 h-4 accent-[#11123c] cursor-pointer"
                />
                <div>
                  <span className="block text-xs font-black uppercase text-[#11123c]">
                    Squad Captain (C)
                  </span>
                  <span className="block text-[11px] text-gray-500">
                    Automatically centers this player on the Teams page first frame for their squad.
                  </span>
                </div>
              </label>

              {/* Submit Buttons */}
              <div className="pt-4 border-t border-gray-150 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 rounded-xl text-xs font-bold uppercase text-gray-600 hover:bg-gray-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2.5 rounded-xl bg-[#1B4193] text-white hover:bg-[#11123c] font-display font-black text-xs uppercase tracking-wider transition-colors shadow-sm disabled:opacity-50 cursor-pointer"
                >
                  {saving ? "Saving..." : editingPlayer ? "Update Player Profile" : "Add Player"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
