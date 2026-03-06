
import Category from "@/models/Category";
import Product from "@/models/Products";
import { connectDB } from "@/lib/mongodb";

export default async function CategoryPage({ params }) {
  await connectDB();

  const category = await Category.findOne({ slug: params.slug });

if (!category) return <div>Category Not Found</div>;

const products = await Product.find({
  category: category._id
});

  return (
     <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-6">

      {products.map(product => (
        <div key={product._id}>

          <img
            src={product.images[0]}
            className="w-full h-[300px] object-cover"
          />

          <h2>{product.name}</h2>
          <p>₦{product.price}</p>

        </div>
      ))}

    </div>
  );
}