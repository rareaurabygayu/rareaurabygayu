import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function GET() {
  try {
    const usage = await cloudinary.api.usage();
    
    // Cloudinary returns usage in bytes in usage.storage.usage
    const totalBytes = usage.storage?.usage || 0;
    // The limit in usage.storage.limit, but if missing we assume 25GB
    const limitBytes = usage.storage?.limit || (25 * 1024 * 1024 * 1024);
    
    const usedPercentage = Math.min((totalBytes / limitBytes) * 100, 100);

    return NextResponse.json({
      totalBytes,
      limitBytes,
      usedPercentage,
      // Cloudinary usage doesn't easily expose a total file count without a separate search query
      // For now we omit file count or set it to "N/A"
      fileCount: "N/A", 
      configured: true,
    });
  } catch (error) {
    console.error("Storage stats error:", error);
    return NextResponse.json({ 
      error: "Failed to fetch storage stats",
      configured: false
    }, { status: 500 });
  }
}
