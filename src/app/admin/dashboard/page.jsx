"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation"; // App router
import CategoryForm from "@/app/components/Categoryform";
import ProductForm from "@/app/components/Productform";

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [categories, setCategories] = useState([]);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  const [showProductForm, setShowProductForm] = useState(false);
  const [isJustIn, setIsJustIn] = useState(false);

  // Redirect if not authenticated or not admin
  useEffect(() => {
    if (status === "unauthenticated") {
      router.replace("/auth/login");} // or your login page
    // } else if (status === "authenticated" && !session.user.isAdmin) {
    //   router.replace("/"); // redirect non-admins
    // }
  }, [status, router]);
  // when i later get admin, i will add "session" to the useeffect

  useEffect(() => {
    fetch("/api/category")
      .then((res) => res.json())
      .then((data) => setCategories(data));
  }, []);

  if (status === "loading") return <p>Loading...</p>;

  return (
    <div className="p-10 space-y-6">
      <button
        onClick={() => setShowCategoryForm(true)}
        className="bg-black text-white px-6 py-2"
      >
        Create New Category
      </button>

      <button
        onClick={() => {
          setShowProductForm(true);
          setIsJustIn(false);
        }}
        className="bg-black text-white px-6 py-2"
      >
        Add To Category
      </button>

      <button
        onClick={() => {
          setShowProductForm(true);
          setIsJustIn(true);
        }}
        className="bg-black text-white px-6 py-2"
      >
        Add To Just In
      </button>

      {/* CATEGORY FORM */}
      {showCategoryForm && <CategoryForm />}

      {/* PRODUCT FORM */}
      {showProductForm && (
        <ProductForm categories={categories} isJustIn={isJustIn} />
      )}
    </div>
  );
}