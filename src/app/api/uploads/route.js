import cloudinary from "@/lib/Cloudinary";

export async function POST(req) {
  const data = await req.formData();
  const file = data.get("file");

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const upload = await new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream(
      { folder: "fashion" },
      (err, result) => {
        if (err) reject(err);
        resolve(result);
      }
    ).end(buffer);
  });

  return Response.json({ url: upload.secure_url });
}