import { NextRequest, NextResponse } from "next/server";
import { bucket } from "@/lib/firebaseAdmin";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Validate type
    const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif", "image/svg+xml", "video/mp4", "video/webm"];
    if (!allowed.includes(file.type)) {
      return NextResponse.json({ error: "Invalid file type. Only JPG, PNG, WebP, GIF, SVG, MP4, WebM allowed." }, { status: 400 });
    }

    // Build unique filename
    const ext = file.name.split(".").pop() || "png";
    const filename = `uploads/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    // Upload to Firebase Storage
    const buffer = Buffer.from(await file.arrayBuffer());
    const fileRef = bucket.file(filename);
    
    await fileRef.save(buffer, {
      metadata: {
        contentType: file.type,
      },
    });

    // Make the file publicly accessible (if bucket isn't public by default)
    // await fileRef.makePublic(); // Firebase Admin SDK on some setups allows this, or use signed URLs. 
    // Usually Firebase Storage allows generating a public URL if the bucket is configured, or we can use getSignedUrl for long-lived access.
    // For simplicity, we can construct the public URL for Firebase Storage (assuming read access is public).
    
    // Construct public URL. Format: https://firebasestorage.googleapis.com/v0/b/[BUCKET_NAME]/o/[URL_ENCODED_PATH]?alt=media
    const bucketName = bucket.name;
    const publicUrl = `https://firebasestorage.googleapis.com/v0/b/${bucketName}/o/${encodeURIComponent(filename)}?alt=media`;

    return NextResponse.json({ url: publicUrl });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Upload failed" }, { status: 500 });
  }
}
