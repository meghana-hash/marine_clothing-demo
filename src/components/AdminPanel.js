"use client";

import { useState } from "react";
import { uid } from "@/lib/data";

// Demo password — change this before sharing the build with the client.
const ADMIN_PASSWORD = "ssmb@78";

const EMPTY_PRODUCT = { name: "", price: "", description: "", image: "", accent: "sand" };
const EMPTY_REVIEW = { name: "", review: "" };

export default function AdminPanel({
  open,
  onClose,
  products,
  setProducts,
  reviews,
  setReviews,
}) {
  const [authed, setAuthed] = useState(false);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [tab, setTab] = useState("products");
  const [productForm, setProductForm] = useState(EMPTY_PRODUCT);
  const [reviewForm, setReviewForm] = useState(EMPTY_REVIEW);

  if (!open) return null;

  function handleLogin(e) {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      setAuthed(true);
      setError("");
    } else {
      setError("That password isn't right. Try again.");
    }
  }

  function handleClose() {
    onClose();
    setPassword("");
    setError("");
    // keep `authed` true so re-opening this session doesn't ask again
  }

  function handleAddProduct(e) {
    e.preventDefault();
    if (!productForm.name.trim() || !productForm.description.trim()) return;
    setProducts((prev) => [...prev, { id: uid("p"), ...productForm }]);
    setProductForm(EMPTY_PRODUCT);
  }

  function handleRemoveProduct(id) {
    setProducts((prev) => prev.filter((p) => p.id !== id));
  }

  function handleImageUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setProductForm((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  }

  function handleAddReview(e) {
    e.preventDefault();
    if (!reviewForm.name.trim() || !reviewForm.review.trim()) return;
    setReviews((prev) => [...prev, { id: uid("r"), ...reviewForm }]);
    setReviewForm(EMPTY_REVIEW);
  }

  function handleRemoveReview(id) {
    setReviews((prev) => prev.filter((r) => r.id !== id));
  }

  return (
    <div className="fixed inset-0 z-[60] flex justify-end fade-in">
      <div className="absolute inset-0 bg-[var(--ink)]/55 backdrop-blur-sm" onClick={handleClose} />

      <div className="drawer-in relative w-full max-w-md h-full bg-[var(--sand)] shadow-2xl flex flex-col">
        <div className="flex items-center justify-between px-6 py-5 border-b border-black/10">
          <p className="font-[var(--font-display)] text-xl text-[var(--marine-deep)]">
            Admin · Marina
          </p>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close admin panel"
            className="text-[var(--ink)]/50 hover:text-[var(--ink)] transition-colors"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {!authed ? (
          <form onSubmit={handleLogin} className="flex-1 flex flex-col justify-center px-8 gap-4">
            <p className="text-sm text-[var(--ink)]/60 mb-2">
              This area is private. Enter the admin password to continue.
            </p>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Admin password"
              autoFocus
              className="w-full rounded-xl border border-black/10 bg-white/70 px-4 py-3 text-sm focus:border-[var(--marine)]/50"
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              className="bg-[var(--marine)] text-[var(--sand)] font-semibold px-5 py-3 rounded-full hover:bg-[var(--marine-deep)] transition-colors"
            >
              Unlock
            </button>
          </form>
        ) : (
          <div className="flex-1 overflow-y-auto">
            <div className="flex border-b border-black/10 px-6 sticky top-0 bg-[var(--sand)] z-10">
              {["products", "reviews"].map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTab(t)}
                  className={`px-4 py-4 text-sm font-semibold capitalize border-b-2 transition-colors ${
                    tab === t
                      ? "border-[var(--marine)] text-[var(--marine-deep)]"
                      : "border-transparent text-[var(--ink)]/45 hover:text-[var(--ink)]/70"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {tab === "products" && (
              <div className="p-6 flex flex-col gap-8">
                <form onSubmit={handleAddProduct} className="flex flex-col gap-3">
                  <p className="text-sm font-semibold text-[var(--marine-deep)] mb-1">
                    Add a new product
                  </p>
                  <input
                    value={productForm.name}
                    onChange={(e) => setProductForm((p) => ({ ...p, name: e.target.value }))}
                    placeholder="Product name"
                    className="rounded-xl border border-black/10 bg-white/70 px-4 py-2.5 text-sm focus:border-[var(--marine)]/50"
                  />
                  <input
                    value={productForm.price}
                    onChange={(e) => setProductForm((p) => ({ ...p, price: e.target.value }))}
                    placeholder="Price (e.g. ₹2,450)"
                    className="rounded-xl border border-black/10 bg-white/70 px-4 py-2.5 text-sm focus:border-[var(--marine)]/50"
                  />
                  <textarea
                    value={productForm.description}
                    onChange={(e) =>
                      setProductForm((p) => ({ ...p, description: e.target.value }))
                    }
                    placeholder="Description"
                    rows={3}
                    className="rounded-xl border border-black/10 bg-white/70 px-4 py-2.5 text-sm resize-none focus:border-[var(--marine)]/50"
                  />

                  <label className="text-sm font-medium text-[var(--ink)]/70">
                    Product image (optional)
                  </label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="text-sm"
                  />
                  {productForm.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={productForm.image}
                      alt="Preview"
                      className="w-full h-40 object-cover rounded-xl border border-black/10"
                    />
                  )}

                  <label className="text-sm font-medium text-[var(--ink)]/70 mt-1">
                    Accent (used when no image is uploaded)
                  </label>
                  <div className="flex gap-2">
                    {["sand", "sky", "marine", "clay"].map((a) => (
                      <button
                        type="button"
                        key={a}
                        onClick={() => setProductForm((p) => ({ ...p, accent: a }))}
                        className={`w-9 h-9 rounded-full border-2 ${
                          productForm.accent === a ? "border-[var(--marine-deep)]" : "border-transparent"
                        }`}
                        style={{
                          background:
                            a === "sand"
                              ? "var(--sand)"
                              : a === "sky"
                              ? "var(--sky)"
                              : a === "marine"
                              ? "var(--marine)"
                              : "var(--clay)",
                        }}
                        aria-label={`Accent ${a}`}
                      />
                    ))}
                  </div>

                  <button
                    type="submit"
                    className="mt-2 bg-[var(--marine)] text-[var(--sand)] font-semibold px-5 py-3 rounded-full hover:bg-[var(--marine-deep)] transition-colors"
                  >
                    Add product
                  </button>
                </form>

                <div className="flex flex-col gap-3">
                  <p className="text-sm font-semibold text-[var(--marine-deep)]">
                    Current products ({products.length})
                  </p>
                  {products.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-3 bg-white/60 border border-black/10 rounded-xl p-3"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm truncate">{p.name}</p>
                        <p className="text-xs text-[var(--ink)]/55">{p.price}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveProduct(p.id)}
                        className="text-xs font-semibold text-red-600 hover:text-red-700 px-3 py-1.5"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {tab === "reviews" && (
              <div className="p-6 flex flex-col gap-8">
                <form onSubmit={handleAddReview} className="flex flex-col gap-3">
                  <p className="text-sm font-semibold text-[var(--marine-deep)] mb-1">
                    Add a new review
                  </p>
                  <input
                    value={reviewForm.name}
                    onChange={(e) => setReviewForm((r) => ({ ...r, name: e.target.value }))}
                    placeholder="Customer name (e.g. Ananya R.)"
                    className="rounded-xl border border-black/10 bg-white/70 px-4 py-2.5 text-sm focus:border-[var(--marine)]/50"
                  />
                  <textarea
                    value={reviewForm.review}
                    onChange={(e) => setReviewForm((r) => ({ ...r, review: e.target.value }))}
                    placeholder="Review text"
                    rows={3}
                    className="rounded-xl border border-black/10 bg-white/70 px-4 py-2.5 text-sm resize-none focus:border-[var(--marine)]/50"
                  />
                  <button
                    type="submit"
                    className="mt-1 bg-[var(--marine)] text-[var(--sand)] font-semibold px-5 py-3 rounded-full hover:bg-[var(--marine-deep)] transition-colors"
                  >
                    Add review
                  </button>
                </form>

                <div className="flex flex-col gap-3">
                  <p className="text-sm font-semibold text-[var(--marine-deep)]">
                    Current reviews ({reviews.length})
                  </p>
                  {reviews.map((r) => (
                    <div
                      key={r.id}
                      className="flex items-start gap-3 bg-white/60 border border-black/10 rounded-xl p-3"
                    >
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-sm">{r.name}</p>
                        <p className="text-xs text-[var(--ink)]/60 line-clamp-2">{r.review}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveReview(r.id)}
                        className="text-xs font-semibold text-red-600 hover:text-red-700 px-3 py-1.5 shrink-0"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
