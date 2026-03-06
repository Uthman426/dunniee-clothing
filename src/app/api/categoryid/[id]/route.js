import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { connectDB } from "@/lib/mongodb";
import Category from "@/models/Category";

// GET single category
export async function GET(req, { params }) {
  await connectDB();

  const category = await Category.findById(params.id);

  if (!category) {
    return Response.json({ error: "Not found" }, { status: 404 });
  }

  return Response.json(category);
}

// UPDATE category (Admin only)
export async function PUT(req, { params }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();
  const body = await req.json();

  const updated = await Category.findByIdAndUpdate(
    params.id,
    body,
    { new: true }
  );

  return Response.json(updated);
}

// DELETE category (Admin only)
export async function DELETE(req, { params }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  await connectDB();

  await Category.findByIdAndDelete(params.id);

  return Response.json({ message: "Deleted successfully" });
}