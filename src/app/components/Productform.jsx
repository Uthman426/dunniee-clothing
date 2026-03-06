"use client";
import { useState } from "react";

export default function ProductForm({ categories, isJustIn }) {
  const [images, setImages] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    description: "",
    category: "",
  });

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

    if (images.length < 3) {
      alert("Minimum 3 images required");
      return;
    }

    await fetch("/api/product", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        images,
        isJustIn,
      }),
    });

    alert("Product Created");
  }

  async function handleImageChange(e) {
    const files = Array.from(e.target.files);

    const uploadedImages = [];

    for (let file of files) {
      const url = await uploadImage(file);
      uploadedImages.push(url);
    }

    setImages(uploadedImages);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-6">

      <input
        placeholder="Cloth Name"
        className="border p-2 w-full"
        onChange={e => setForm({...form, name: e.target.value})}
      />

      <input
        placeholder="Price"
        className="border p-2 w-full"
        onChange={e => setForm({...form, price: e.target.value})}
      />

      <textarea
        placeholder="Description"
        className="border p-2 w-full"
        onChange={e => setForm({...form, description: e.target.value})}
      />

      {!isJustIn && (
        <select
          className="border p-2 w-full"
          onChange={e => setForm({...form, category: e.target.value})}
        >
          <option>Select Category</option>
          {categories.map(cat => (
            <option key={cat._id} value={cat._id}>
              {cat.name}
            </option>
          ))}
        </select>
      )}

      <input
        type="file"
        multiple
        className="border p-2 w-full"
        onChange={handleImageChange}
      />

      <button className="bg-black text-white px-4 py-2">
        Submit
      </button>
    </form>
  );
}