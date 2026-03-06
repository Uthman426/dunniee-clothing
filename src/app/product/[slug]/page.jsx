import Product from "@/models/Products";
import { connectDB } from "@/lib/mongodb";

export default async function ProductPage({ params }) {
  await connectDB();

  const product = await Product.findOne({ slug: params.slug });

  return (
    <div className="grid md:grid-cols-2 gap-10 p-10">

      <div>
        {product.images.map((img, i) => (
          <img key={i} src={img} className="mb-4" />
        ))}
      </div>

      <div>
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="text-xl mt-4">₦{product.price}</p>
        <p className="mt-6">{product.description}</p>

        {isAdmin && (
  <div className="mt-6 flex gap-4">
    <Link
      href={`/admin/edit/${product._id}`}
      className="bg-blue-600 text-white px-4 py-2"
    >
      Edit
    </Link>

    <form action={`/api/product/${product._id}`} method="DELETE">
      <button
        onClick={async () => {
          await fetch(`/api/product/${product._id}`, {
            method: "DELETE",
          });
          window.location.href = "/";
        }}
        className="bg-red-600 text-white px-4 py-2"
      >
        Delete
      </button>
    </form>
  </div>
)}
      </div>

    </div>
  );
}