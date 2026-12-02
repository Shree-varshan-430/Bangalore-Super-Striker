"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Users,
  Plus,
  Trash2,
  Edit3,
  Search,
  Upload,
  Award,
  ShieldCheck,
  X,
  ArrowUp,
  ArrowDown,
  ArrowUpDown,
  GraduationCap,
} from "lucide-react";

export type CoachRecord = {
  id: number;
  name: string;
  role: string;
  department: string;
  credential: string;
  image: string;
  bio: string;
  order: number;
};

interface CoachesManagerProps {
  coaches: CoachRecord[];
  onRefresh: () => void;
  showStatus: (msg: string, type?: "success" | "error") => void;
}

export default function CoachesManager({
  coaches,
  onRefresh,
  showStatus,
}: CoachesManagerProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingCoach, setEditingCoach] = useState<CoachRecord | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [saving, setSaving] = useState(false);
  const [reorderingId, setReorderingId] = useState<number | null>(null);

  const [form, setForm] = useState<{
    name: string;
    role: string;
    department: string;
    credential: string;
    image: string;
    bio: string;
    order: number;
  }>({
    name: "",
    role: "",
    department: "COACHING FACULTY",
    credential: "AIFF Certified Coach",
    image: "/assets/imgs/coaches/coach-1.png",
    bio: "Dedicated coaching mentor guiding technical and athletic development for academy athletes.",
    order: 1,
  });

  const handleOpenAdd = () => {
    setEditingCoach(null);
    setForm({
      name: "",
      role: "",
      department: "YOUTH ACADEMY",
      credential: "AIFF / AFC Certified Coach",
      image: "/assets/imgs/coaches/coach-1.png",
      bio: "Dedicated BSSFC coaching mentor guiding technical and athletic development for academy athletes.",
      order: coaches.length + 1,
    });
    setModalOpen(true);
  };

  const handleOpenEdit = (coach: CoachRecord) => {
    setEditingCoach(coach);
    setForm({
      name: coach.name,
      role: coach.role,
      department: coach.department || "COACHING FACULTY",
      credential: coach.credential || "AIFF Certified Coach",
      image: coach.image || "/assets/imgs/coaches/coach-1.png",
      bio: coach.bio || "",
      order: coach.order || 1,
    });
    setModalOpen(true);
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
      showStatus("Coach photo uploaded successfully!");
    } catch (err: any) {
      showStatus(err.message || "Failed to upload photo", "error");
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      showStatus("Please provide a coach name", "error");
      return;
    }
    if (!form.role.trim()) {
      showStatus("Please provide a coach role (e.g. Under 17 Coach)", "error");
      return;
    }

    setSaving(true);
    try {
      const payload = {
        ...form,
        id: editingCoach?.id,
        order: Math.max(1, Number(form.order) || 1),
      };

      const res = await fetch("/api/admin/coaches", {
        method: editingCoach ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to save coach");

      showStatus(
        editingCoach
          ? `Coach ${form.name} profile updated!`
          : `New Coach ${form.name} added to technical team!`
      );
      setModalOpen(false);
      setEditingCoach(null);
      onRefresh();
    } catch (err: any) {
      showStatus(err.message || "Error saving coach profile", "error");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (coach: CoachRecord) => {
    if (!confirm(`Are you sure you want to remove ${coach.name} (${coach.role}) from the coaching staff?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/coaches?id=${coach.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete coach");
      showStatus(`Coach ${coach.name} removed from technical team`);
      onRefresh();
    } catch (err: any) {
      showStatus(err.message || "Error deleting coach", "error");
    }
  };

  const handleMoveOrder = async (coach: CoachRecord, targetOrder: number) => {
    if (targetOrder < 1 || targetOrder > coaches.length) return;
    setReorderingId(coach.id);
    try {
      const res = await fetch("/api/admin/coaches", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: coach.id, order: targetOrder }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to reorder coach");
      showStatus(`Moved ${coach.name} to position #${targetOrder}`);
      onRefresh();
    } catch (err: any) {
      showStatus(err.message || "Error reordering coach", "error");
    } finally {
      setReorderingId(null);
    }
  };

  const sortedCoaches = [...coaches].sort(
    (a, b) => (Number(a.order) || 999) - (Number(b.order) || 999) || Number(a.id) - Number(b.id)
  );

  const filteredCoaches = sortedCoaches.filter((c) => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      c.role.toLowerCase().includes(q) ||
      (c.department && c.department.toLowerCase().includes(q)) ||
      (c.credential && c.credential.toLowerCase().includes(q))
    );
  });

  return (
    <div className="space-y-6">
      {/* Header Box */}
      <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-[10px] font-black uppercase tracking-widest px-2.5 py-0.5 rounded bg-[#e9d319] text-[#11123c]">
              TECHNICAL STAFF
            </span>
            <span className="text-xs text-gray-500 font-semibold">
              {coaches.length} Mentors &amp; Specialists
            </span>
          </div>
          <h2 className="font-display font-black text-xl uppercase tracking-tight text-[#11123c]">
            Coaches &amp; Technical Faculty Manager
          </h2>
          <p className="text-xs text-gray-500 mt-1 max-w-2xl leading-relaxed">
            Manage coach profiles, age-group assignments (U17 down to U7 &amp; Physio), credentials, bios, and order of hierarchy. Changes appear live on the <strong>Technical Team Page</strong> (<code>/technical_team</code>) and <strong>Players Portal</strong> (<code>/players</code>).
          </p>
        </div>

        <button
          onClick={handleOpenAdd}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#e9d319] text-[#11123c] hover:bg-[#1B4193] hover:text-white font-display font-black text-xs uppercase tracking-wider transition-colors shadow-md cursor-pointer shrink-0"
        >
          <Plus size={16} />
          <span>Add New Coach</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 sm:p-5 rounded-2xl border border-gray-200 shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
          <ArrowUpDown size={15} className="text-[#1B4193]" />
          <span>Ordered category-wise (Hierarchy order 1 to {coaches.length})</span>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search coach name, role, license..."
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

      {/* Coaches Cards Grid */}
      {filteredCoaches.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
          <GraduationCap className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <h3 className="font-display font-black text-lg uppercase text-gray-700 mb-1">
            No Coaches Found
          </h3>
          <p className="text-xs text-gray-400 max-w-md mx-auto mb-6">
            No coaches match your search criteria. Add a new faculty member or clear the search.
          </p>
          <button
            onClick={handleOpenAdd}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#1B4193] text-white text-xs font-black uppercase rounded-lg hover:bg-[#11123c] transition-colors"
          >
            <Plus size={14} />
            <span>Add Coach</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredCoaches.map((coach) => {
            const rank = sortedCoaches.findIndex((c) => c.id === coach.id) + 1;
            return (
            <div
              key={coach.id}
              className="group bg-white rounded-2xl border border-gray-200 shadow-xs hover:shadow-lg hover:border-[#1B4193] transition-all flex flex-col justify-between overflow-hidden"
            >
              <div>
                {/* Photo Header */}
                <div className="relative aspect-[3/3.8] w-full bg-gradient-to-b from-gray-50 via-white to-gray-100 overflow-hidden flex items-end justify-center">
                  <Image
                    src={coach.image}
                    alt={coach.name}
                    fill
                    className="object-contain object-bottom"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-x-0 bottom-0 p-3 bg-black/60 backdrop-blur-xs text-center border-t border-white/10">
                    <span className="text-[10px] font-black uppercase tracking-wider text-[#e9d319] block">
                      {coach.role}
                    </span>
                    <h3 className="font-display font-black text-base uppercase text-white tracking-wide">
                      {coach.name}
                    </h3>
                  </div>

                  {/* Order Badge */}
                  <div className="absolute top-3 left-3 bg-[#11123c] text-white font-display font-black text-xs px-2 py-0.5 rounded-md border border-white/10 shadow-xs">
                    #{coach.order || coach.id}
                  </div>
                </div>

                {/* Details */}
                <div className="p-5">
                  <div className="inline-flex items-center gap-1.5 text-xs text-[#8c7800] mb-2 font-black">
                    <Award size={14} className="text-[#e9d319]" />
                    <span>{coach.credential || "AIFF Certified Coach"}</span>
                  </div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#1B4193] mb-2">
                    {coach.department || "COACHING FACULTY"}
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                    {coach.bio}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-3 bg-gray-50 border-t border-gray-150 flex items-center justify-between gap-2">
                <div className="flex items-center gap-1">
                  <span className="text-[11px] font-bold text-gray-500 mr-1">
                    #{rank}
                  </span>
                  <button
                    type="button"
                    disabled={reorderingId === coach.id || rank <= 1}
                    onClick={() => handleMoveOrder(coach, rank - 1)}
                    className="p-1 rounded bg-white border border-gray-200 text-gray-600 hover:text-[#1B4193] hover:border-[#1B4193] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    title="Move Up"
                  >
                    <ArrowUp size={12} />
                  </button>
                  <button
                    type="button"
                    disabled={reorderingId === coach.id || rank >= sortedCoaches.length}
                    onClick={() => handleMoveOrder(coach, rank + 1)}
                    className="p-1 rounded bg-white border border-gray-200 text-gray-600 hover:text-[#1B4193] hover:border-[#1B4193] disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    title="Move Down"
                  >
                    <ArrowDown size={12} />
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => handleOpenEdit(coach)}
                    className="px-3 py-1.5 rounded-lg bg-white border border-gray-200 text-gray-700 hover:text-[#1B4193] hover:border-[#1B4193] text-xs font-bold uppercase transition-colors flex items-center gap-1.5 cursor-pointer"
                  >
                    <Edit3 size={13} />
                    <span>Edit</span>
                  </button>
                  <button
                    onClick={() => handleDelete(coach)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-600 hover:bg-white transition-colors cursor-pointer"
                    title="Delete Coach"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      )}

      {/* ================= MODAL: ADD / EDIT COACH ================= */}
      {modalOpen && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl border border-gray-100 my-auto max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-4 border-b border-gray-150">
              <div className="flex items-center gap-2">
                <GraduationCap className="text-[#1B4193] w-5 h-5" />
                <h3 className="font-display font-black text-lg uppercase text-[#11123c]">
                  {editingCoach ? `Edit Coach ${editingCoach.name}` : "Add New Coach Profile"}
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
                {/* Coach Name */}
                <div className="sm:col-span-8">
                  <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                    Coach Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ashwin, Pranesh, Amiyo Halder"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-bold text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                  />
                </div>

                {/* Display Order */}
                <div className="sm:col-span-4">
                  <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                    Sort Order *
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={99}
                    required
                    value={form.order || ""}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        order: e.target.value === "" ? 0 : Math.max(1, Number(e.target.value)),
                      })
                    }
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-bold text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                  />
                  <span className="text-[10px] text-gray-400">1 = Top of list</span>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Role */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                    Role Title *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Under 17 Coach, Team Physio"
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                  />
                </div>

                {/* Department */}
                <div>
                  <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                    Department / Category
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. ELITE YOUTH SQUAD (U17)"
                    value={form.department}
                    onChange={(e) => setForm({ ...form, department: e.target.value })}
                    className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                  />
                </div>
              </div>

              {/* Credential / License */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                  License / Credential Label
                </label>
                <input
                  type="text"
                  placeholder="e.g. Senior Youth Development Coach / AIFF Certified"
                  value={form.credential}
                  onChange={(e) => setForm({ ...form, credential: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193]"
                />
              </div>

              {/* Photo Upload & Path */}
              <div>
                <label className="block text-xs font-black uppercase tracking-wider text-gray-700 mb-1">
                  Coach Photo
                </label>
                <div className="flex items-center gap-3 mb-2">
                  <div className="relative w-16 h-20 bg-gray-100 rounded-lg overflow-hidden border border-gray-200 shrink-0 flex items-end justify-center">
                    {form.image ? (
                      <Image
                        src={form.image}
                        alt="Preview"
                        fill
                        className="object-contain object-bottom"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-300">
                        <GraduationCap size={20} />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <input
                      type="text"
                      placeholder="/assets/imgs/coaches/... or uploaded URL"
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
                  Bio &amp; Coaching Focus
                </label>
                <textarea
                  rows={3}
                  placeholder="Coaching specialization, experience, and development focus..."
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-[#11123c] focus:outline-none focus:ring-2 focus:ring-[#1B4193] resize-none"
                />
              </div>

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
                  {saving ? "Saving..." : editingCoach ? "Update Coach Profile" : "Add Coach"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
