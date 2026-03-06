import { connectDB } from "@/lib/mongodb";
import Category from "@/models/Category";
import slugify from "slugify";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";

export async function POST(req) {
     const session = await getServerSession(authOptions);

  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const { name, image } = await req.json();

  const slug = slugify(name, { lower: true });

  const category = await Category.create({
    name,
    image,
    slug,
  });

  return Response.json(category);
}
export async function GET() {
  await connectDB();
  const categories = await Category.find();
  return Response.json(categories);
}