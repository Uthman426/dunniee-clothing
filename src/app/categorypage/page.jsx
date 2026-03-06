import { connectDB } from "@/lib/mongodb";
import Category from "@/models/Category";
import Link from "next/link";

export default async function CategoriesPage() {
  await connectDB();

  const categories = await Category.find();

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">

      {categories.map(cat => (
        <Link key={cat._id} href={`/category/${cat.slug}`}>

          <div className="cursor-pointer group">

            <div className="overflow-hidden">
              <img
                src={cat.image}
                className="w-full h-[300px] object-cover group-hover:scale-105 transition"
              />
            </div>

            <h2 className="mt-2 text-center font-medium">
              {cat.name}
            </h2>

          </div>

        </Link>
      ))}

    </div>
  );
}