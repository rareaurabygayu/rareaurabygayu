import { NextResponse } from "next/server";
import { bucket } from "@/lib/firebaseAdmin";

export async function GET() {
  try {
    // Note: getFiles can be slow if there are thousands of files.
    // For large buckets, you'd want to use Cloud Monitoring API or cache this.
    const [files] = await bucket.getFiles();
    
    let totalBytes = 0;
    files.forEach(file => {
      const size = parseInt(file.metadata.size as string || "0", 10);
      totalBytes += size;
    });

    const limitBytes = 5 * 1024 * 1024 * 1024; // 5GB Free Tier limit
    const usedPercentage = Math.min((totalBytes / limitBytes) * 100, 100);

    return NextResponse.json({
      totalBytes,
      limitBytes,
      usedPercentage,
      fileCount: files.length,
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
