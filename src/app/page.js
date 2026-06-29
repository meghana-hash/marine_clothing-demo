"use client";

import { useEffect, useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import ProductGrid from "@/components/ProductGrid";
import WhatsAppFeature from "@/components/WhatsAppFeature";
import Reviews from "@/components/Reviews";
import Footer from "@/components/Footer";
import OrderModal from "@/components/OrderModal";
import AdminPanel from "@/components/AdminPanel";
import {
  loadProducts,
  saveProducts,
  loadReviews,
  saveReviews,
  SEED_PRODUCTS,
  SEED_REVIEWS,
} from "@/lib/data";

export default function Home() {
  const [products, setProducts] = useState(SEED_PRODUCTS);
  const [reviews, setReviews] = useState(SEED_REVIEWS);
  const [hydrated, setHydrated] = useState(false);

  const [orderProduct, setOrderProduct] = useState(null);
  const [adminOpen, setAdminOpen] = useState(false);

  // Hydrate from localStorage on mount (admin's previous edits, if any)
  useEffect(() => {
    setProducts(loadProducts());
    setReviews(loadReviews());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) saveProducts(products);
  }, [products, hydrated]);

  useEffect(() => {
    if (hydrated) saveReviews(reviews);
  }, [reviews, hydrated]);

  return (
    <>
      <Header onUnlockAdmin={() => setAdminOpen(true)} />

      <main>
        <Hero />
        <ProductGrid products={products} onOrder={setOrderProduct} />
        <WhatsAppFeature />
        <Reviews reviews={reviews} />
      </main>

      <Footer />

      <OrderModal product={orderProduct} onClose={() => setOrderProduct(null)} />

      <AdminPanel
        open={adminOpen}
        onClose={() => setAdminOpen(false)}
        products={products}
        setProducts={setProducts}
        reviews={reviews}
        setReviews={setReviews}
      />
    </>
  );
}
