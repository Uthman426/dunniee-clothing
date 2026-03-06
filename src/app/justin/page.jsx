import Product from "@/models/Product";
import { connectDB } from "@/lib/db";
import Link from "next/link";

export default async function JustInPage() {
  await connectDB();

  const products = await Product.find({ isJustIn: true });

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">
      {products.map(product => (
        <Link key={product._id} href={`/product/${product.slug}`}>
          <div>
            <img src={product.images[0]} />
            <h2>{product.name}</h2>
            <p>₦{product.price}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}