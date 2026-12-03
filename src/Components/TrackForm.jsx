import { useEffect, useState } from "react";
import { Plus, Save, X, Star, Sparkles } from "lucide-react";
import {
  createTrack,
  GENRE_OPTIONS,
  normalizeDuration,
} from "../Interfaces/trackData";

const EMPTY_FORM = {
  title: "",
  artist: "",
  album: "",
  genre: "Pop",
  duration: "03:30",
  rating: 5,
  isFavorite: false,
};

export default function TrackForm({ editingTrack, onSaveTrack, onCancelEdit }) {
  const [formData, setFormData] = useState(EMPTY_FORM);

  useEffect(() => {
    if (editingTrack) {
      setFormData({
        title: editingTrack.title,
        artist: editingTrack.artist,
        album: editingTrack.album,
        genre: editingTrack.genre,
        duration: normalizeDuration(editingTrack.duration),
        rating: editingTrack.rating,
        isFavorite: editingTrack.isFavorite,
      });
    } else {
      setFormData(EMPTY_FORM);
    }
  }, [editingTrack]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleDurationBlur = () => {
    setFormData((prev) => ({
      ...prev,
      duration: normalizeDuration(prev.duration),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title.trim() || !formData.artist.trim()) return;

    const nowIso = new Date().toISOString();
    const preparedTrack = createTrack({
      ...formData,
      id: editingTrack ? editingTrack.id : Date.now().toString(),
      title: formData.title.trim(),
      artist: formData.artist.trim(),
      album: formData.album.trim() || "Single",
      duration: normalizeDuration(formData.duration),
      createdAt: editingTrack ? editingTrack.createdAt : Date.now(),
      addedDate: editingTrack
        ? editingTrack.addedDate || editingTrack.createdAt || nowIso
        : nowIso,
    });

    onSaveTrack(preparedTrack, Boolean(editingTrack));
    if (!editingTrack) {
      setFormData(EMPTY_FORM);
    }
  };

  return (
    <section
      className={`rounded-2xl p-5 border shadow-2xl backdrop-blur-md transition ${
        editingTrack
          ? "bg-gradient-to-b from-violet-950/60 to-[#110f24]/95 border-violet-400/50"
          : "bg-[#110f24]/90 border-white/10"
      }`}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-fuchsia-400" />
          <h2 className="text-base font-semibold text-white">
            {editingTrack ? "Sarkiyi Guncelle" : "Yeni Sarki Ekle"}
          </h2>
        </div>

        {editingTrack && (
          <button
            type="button"
            onClick={onCancelEdit}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 transition cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
            <span>Iptal</span>
          </button>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">
            Sarki Adi *
          </label>
          <input
            type="text"
            name="title"
            required
            value={formData.title}
            onChange={handleChange}
            placeholder="Orn: Bohemian Rhapsody"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#090814]/85 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-violet-400 transition"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-300 mb-1.5">
            Sanatci *
          </label>
          <input
            type="text"
            name="artist"
            required
            value={formData.artist}
            onChange={handleChange}
            placeholder="Orn: Queen"
            className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#090814]/85 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-violet-400 transition"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Album
            </label>
            <input
              type="text"
              name="album"
              value={formData.album}
              onChange={handleChange}
              placeholder="Orn: A Night at the Opera"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#090814]/85 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-violet-400 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Tur
            </label>
            <select
              name="genre"
              value={formData.genre}
              onChange={handleChange}
              className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#090814]/85 border border-white/10 text-white focus:outline-none focus:border-violet-400 transition"
            >
              {GENRE_OPTIONS.map((genre) => (
                <option key={genre} value={genre}>
                  {genre}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Sure (mm:ss veya sn)
            </label>
            <input
              type="text"
              name="duration"
              value={formData.duration}
              onChange={handleChange}
              onBlur={handleDurationBlur}
              placeholder="03:45 veya 225"
              className="w-full px-3.5 py-2.5 text-sm rounded-xl bg-[#090814]/85 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-violet-400 transition"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-1.5">
              Puan ({formData.rating}/5)
            </label>
            <div className="flex items-center gap-1 px-3 py-2 rounded-xl bg-[#090814]/85 border border-white/10">
              {[1, 2, 3, 4, 5].map((starValue) => {
                const active = starValue <= Number(formData.rating);
                return (
                  <button
                    key={starValue}
                    type="button"
                    onClick={() =>
                      setFormData((prev) => ({ ...prev, rating: starValue }))
                    }
                    aria-label={`${starValue} yildiz ver`}
                    className="p-0.5 transition cursor-pointer"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        active
                          ? "fill-amber-400 text-amber-400"
                          : "text-slate-600 hover:text-slate-400"
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <label className="flex items-center gap-2.5 pt-1 text-sm text-slate-300 cursor-pointer select-none">
          <input
            type="checkbox"
            name="isFavorite"
            checked={formData.isFavorite}
            onChange={handleChange}
            className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-violet-500 focus:ring-0"
          />
          <span>Favorilere ekle</span>
        </label>

        <button
          type="submit"
          className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold rounded-xl bg-gradient-to-r from-violet-600 via-indigo-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white shadow-lg shadow-violet-950/60 transition cursor-pointer"
        >
          {editingTrack ? (
            <>
              <Save className="w-4 h-4" />
              <span>Degisiklikleri Kaydet</span>
            </>
          ) : (
            <>
              <Plus className="w-4 h-4" />
              <span>Arsive Ekle</span>
            </>
          )}
        </button>
      </form>
    </section>
  );
}