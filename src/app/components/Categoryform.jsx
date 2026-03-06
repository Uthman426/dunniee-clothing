"use client";
import { useState } from "react";

export default function CategoryForm() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");

  async function uploadImage(file) {
    const data = new FormData();
    data.append("file", file);

    const res = await fetch("/api/upload", {
      method: "POST",
      body: data,
    });

    const result = await res.json();
    return result.url;
  }

  async function handleSubmit(e) {
    e.preventDefault();

    await fetch("/api/category", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, image }),
    });

    alert("Category Created");
  }

  async function handleFileChange(e) {
    const file = e.target.files[0];
    const url = await uploadImage(file);
    setImage(url);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-6">

      <input
        placeholder="Category Name"
        className="border p-2 w-full"
        onChange={e => setName(e.target.value)}
      />

      <input
        type="file"
        className="border p-2 w-full"
        onChange={handleFileChange}
      />

      <button className="bg-black text-white px-4 py-2">
        Create
      </button>
    </form>
  );
}