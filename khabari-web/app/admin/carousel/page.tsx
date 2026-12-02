
"use client";

import { useEffect, useState, type FormEvent, type ChangeEvent } from "react";
import axios from "axios";
import Cookies from "js-cookie";

type Slide = {
  id: number;
  title: string;
  title_bn?: string;
  description?: string;
  description_bn?: string;
  image_url: string;
  button_text?: string;
  button_text_bn?: string;
  button_url?: string;
  is_active: number | boolean;
  sort_order: number;
};

const API = (
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const API_ORIGIN = API.replace(/\/api\/?$/, "");

const getImageUrl = (imageUrl?: string | null) => {
  if (!imageUrl) return "";

  const path = imageUrl.trim();

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  return `${API_ORIGIN}/${path.replace(/^\/+/, "")}`;
};

const emptyForm = {
  title: "",
  title_bn: "",
  description: "",
  description_bn: "",
  button_text: "",
  button_text_bn: "",
  button_url: "",
};

export default function AdminCarouselPage() {
  const [slides, setSlides] = useState<Slide[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [image, setImage] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const token = Cookies.get("khabari_token");

  const authConfig = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const loadSlides = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API}/carousel`, authConfig);

      setSlides(
        Array.isArray(response.data)
          ? response.data
          : Array.isArray(response.data?.slides)
            ? response.data.slides
            : []
      );
    } catch (error) {
      console.error(error);
      setMessage("Could not load carousel slides. Check your login and API.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSlides();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const resetForm = () => {
    setForm(emptyForm);
    setImage(null);
    setEditingId(null);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const data = new FormData();

      Object.entries(form).forEach(([key, value]) => {
        data.append(key, value);
      });

      if (image) data.append("image", image);

      if (!editingId && !image) {
        setMessage("Please select an image.");
        setSaving(false);
        return;
      }

      if (editingId) {
        await axios.put(`${API}/carousel/${editingId}`, data, authConfig);
        setMessage("Slide updated successfully.");
      } else {
        await axios.post(`${API}/carousel`, data, authConfig);
        setMessage("Slide created successfully.");
      }

      resetForm();
      await loadSlides();
    } catch (error) {
      console.error(error);
      setMessage("Failed to save slide. Please check the API and image.");
    } finally {
      setSaving(false);
    }
  };

  const editSlide = (slide: Slide) => {
    setEditingId(slide.id);

    setForm({
      title: slide.title || "",
      title_bn: slide.title_bn || "",
      description: slide.description || "",
      description_bn: slide.description_bn || "",
      button_text: slide.button_text || "",
      button_text_bn: slide.button_text_bn || "",
      button_url: slide.button_url || "",
    });

    setImage(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const toggleSlide = async (id: number) => {
    try {
      await axios.patch(`${API}/carousel/${id}/toggle`, {}, authConfig);
      await loadSlides();
    } catch (error) {
      console.error(error);
      setMessage("Could not change slide status.");
    }
  };

  const deleteSlide = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this slide?")) return;

    try {
      await axios.delete(`${API}/carousel/${id}`, authConfig);
      setMessage("Slide deleted successfully.");
      await loadSlides();
    } catch (error) {
      console.error(error);
      setMessage("Could not delete slide.");
    }
  };

  const moveSlide = async (index: number, direction: -1 | 1) => {
    const updated = [...slides];
    const target = index + direction;

    if (target < 0 || target >= updated.length) return;

    [updated[index], updated[target]] = [updated[target], updated[index]];

    const reordered = updated.map((slide, i) => ({
      id: slide.id,
      sort_order: i,
    }));

    setSlides(updated);

    try {
      await axios.patch(
        `${API}/carousel/reorder`,
        { slides: reordered },
        authConfig
      );

      await loadSlides();
    } catch (error) {
      console.error(error);
      setMessage("Could not reorder slides. Check the reorder API.");
      await loadSlides();
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">
            Homepage Carousel
          </h1>
          <p className="mt-2 text-slate-600">
            Manage homepage banners in English and Bangla.
          </p>
        </div>

        {message && (
          <div className="mb-5 rounded-lg bg-blue-50 p-4 text-sm text-blue-800">
            {message}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="mb-10 space-y-5 rounded-2xl border bg-white p-5 shadow-sm md:p-7"
        >
          <h2 className="text-xl font-bold text-slate-800">
            {editingId ? "Edit Slide" : "Create New Slide"}
          </h2>

          <div className="grid gap-4 md:grid-cols-2">
            <label className="space-y-2 text-sm font-medium">
              English Title *
              <input
                required
                name="title"
                value={form.title}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
                placeholder="Fresh food delivered"
              />
            </label>

            <label className="space-y-2 text-sm font-medium">
              Bangla Title
              <input
                name="title_bn"
                value={form.title_bn}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
                placeholder="তাজা খাবার আপনার দোরগোড়ায়"
              />
            </label>

            <label className="space-y-2 text-sm font-medium">
              English Description
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                className="w-full rounded-lg border p-3"
              />
            </label>

            <label className="space-y-2 text-sm font-medium">
              Bangla Description
              <textarea
                name="description_bn"
                value={form.description_bn}
                onChange={handleChange}
                rows={3}
                className="w-full rounded-lg border p-3"
              />
            </label>

            <label className="space-y-2 text-sm font-medium">
              English Button Text
              <input
                name="button_text"
                value={form.button_text}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
                placeholder="Order Now"
              />
            </label>

            <label className="space-y-2 text-sm font-medium">
              Bangla Button Text
              <input
                name="button_text_bn"
                value={form.button_text_bn}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
                placeholder="অর্ডার করুন"
              />
            </label>

            <label className="space-y-2 text-sm font-medium md:col-span-2">
              Button URL
              <input
                name="button_url"
                value={form.button_url}
                onChange={handleChange}
                className="w-full rounded-lg border p-3"
                placeholder="/meals"
              />
            </label>

            <label className="space-y-2 text-sm font-medium md:col-span-2">
              Slide Image {editingId ? "(Optional: choose to replace)" : "*"}
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                required={!editingId}
                onChange={(e) => setImage(e.target.files?.[0] || null)}
                className="block w-full rounded-lg border p-3"
              />
              <span className="block text-xs text-slate-500">
                JPG, PNG or WebP. Maximum upload size: 10 MB. Images are
                automatically converted to WebP.
              </span>
            </label>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={saving}
              className="rounded-lg bg-emerald-600 px-6 py-3 font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Slide"
                  : "Create Slide"}
            </button>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="rounded-lg border px-6 py-3 font-semibold text-slate-700"
              >
                Cancel
              </button>
            )}
          </div>
        </form>

        <section>
          <h2 className="mb-4 text-xl font-bold text-slate-800">
            Existing Slides ({slides.length})
          </h2>

          {loading ? (
            <p className="text-slate-500">Loading slides...</p>
          ) : slides.length === 0 ? (
            <p className="rounded-xl border bg-white p-6 text-slate-500">
              No carousel slides found. Create your first slide above.
            </p>
          ) : (
            <div className="space-y-4">
              {slides.map((slide, index) => (
                <article
                  key={slide.id}
                  className="flex flex-col gap-4 rounded-xl border bg-white p-4 shadow-sm md:flex-row md:items-center"
                >
                  <div className="h-36 w-full shrink-0 overflow-hidden rounded-lg bg-slate-100 md:w-56">
                    {getImageUrl(slide.image_url) ? (
                      <img
                        src={getImageUrl(slide.image_url)}
                        alt={slide.title}
                        className="h-full w-full object-cover"
                        onError={(e) => {
                          console.error(
                            "Carousel image failed:",
                            e.currentTarget.src,
                            "Database path:",
                            slide.image_url
                          );
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-sm text-slate-400">
                        No image
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-bold text-slate-900">
                      {slide.title}
                    </h3>

                    <p className="mt-1 text-sm text-slate-500">
                      {slide.title_bn}
                    </p>

                    <span
                      className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                        Boolean(slide.is_active)
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {Boolean(slide.is_active) ? "Active" : "Inactive"}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2 md:justify-end">
                    <button
                      onClick={() => moveSlide(index, -1)}
                      disabled={index === 0}
                      className="rounded-lg border px-3 py-2 text-sm disabled:opacity-30"
                      title="Move up"
                    >
                      ↑
                    </button>

                    <button
                      onClick={() => moveSlide(index, 1)}
                      disabled={index === slides.length - 1}
                      className="rounded-lg border px-3 py-2 text-sm disabled:opacity-30"
                      title="Move down"
                    >
                      ↓
                    </button>

                    <button
                      onClick={() => editSlide(slide)}
                      className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => toggleSlide(slide.id)}
                      className="rounded-lg bg-amber-50 px-3 py-2 text-sm font-medium text-amber-700"
                    >
                      {Boolean(slide.is_active) ? "Deactivate" : "Activate"}
                    </button>

                    <button
                      onClick={() => deleteSlide(slide.id)}
                      className="rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
