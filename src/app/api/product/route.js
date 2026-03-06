import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import slugify from "slugify";
import { getServerSession } from "next-auth";
import { authOptions } from "../uploads/auth/[...nextauth]/route";

export async function POST(req) {
    const session = await getServerSession(authOptions);

  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }
  await connectDB();

  const body = await req.json();

  const slug = slugify(body.name, { lower: true });

  const product = await Product.create({
    ...body,
    slug,
  });

  return Response.json(product);
}
export async function GET() {
  await connectDB();
  const products = await Product.find().populate("category");
  return Response.json(products);
}