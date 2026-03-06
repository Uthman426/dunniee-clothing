import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";

export async function DELETE(req, { params }) {
  await connectDB();

  await Product.findByIdAndDelete(params.id);

  return Response.json({ message: "Deleted" });
}
export async function PUT(req, { params }) {
  await connectDB();

  const body = await req.json();

  await Product.findByIdAndUpdate(params.id, body);

  return Response.json({ message: "Updated" });
}