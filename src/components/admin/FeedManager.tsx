"use client";

import { useState, useEffect } from "react";
import styles from "../../app/admin/admin.module.css";

type Feed = {
  id: string;
  url: string;
  embedCode: string | null;
  videoUrl: string | null;
  createdAt: string;
};

export default function FeedManager() {
  const [feeds, setFeeds] = useState<Feed[]>([]);
  const [embedCode, setEmbedCode] = useState("");
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);

  const fetchFeeds = async () => {
    try {
      const res = await fetch("/api/feeds");
      const data = await res.json();
      setFeeds(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeeds();
  }, []);

  const extractUrlFromEmbed = (html: string) => {
    const match = html.match(/data-instgrm-permalink="(.*?)"/);
    if (match && match[1]) {
      return match[1];
    }
    // Fallback if they just pasted a URL
    if (html.startsWith("http")) return html;
    return "Unknown URL";
  };

  const handleAddFeed = async (e: React.FormEvent) => {
    e.preventDefault();
    const input = embedCode.trim();
    if (!input && !videoFile) return;
    
    setLoading(true);
    let url = input ? extractUrlFromEmbed(input) : "";
    let finalEmbed = input;
    let videoUrl = null;
    
    // If the input is just a URL, generate an iframe for it
    if (input && input.startsWith("http") && !input.includes("<")) {
      url = input;
      const cleanUrl = url.split("?")[0].replace(/\/$/, "");
      
      if (cleanUrl.includes("youtube.com/shorts/")) {
        const videoId = cleanUrl.split("shorts/")[1];
        finalEmbed = `<iframe src="https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&loop=1&playlist=${videoId}" width="100%" height="480" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;
      } else {
        // Instagram fallback - Instagram doesn't officially support iframe autoplay but we try
        finalEmbed = `<iframe src="${cleanUrl}/embed" width="100%" height="480" frameborder="0" scrolling="no" allowtransparency="true" allow="autoplay; fullscreen"></iframe>`;
      }
    }
    
    try {
      if (videoFile) {
        setIsUploading(true);
        const form = new FormData();
        form.append("file", videoFile);
        const uploadRes = await fetch("/api/admin/upload", { method: "POST", body: form });
        const uploadData = await uploadRes.json();
        if (!uploadRes.ok) throw new Error(uploadData.error || "Video upload failed");
        videoUrl = uploadData.url;
        if (!url) url = videoUrl;
      }

      await fetch("/api/feeds", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url, embedCode: finalEmbed || null, videoUrl }),
      });
      setEmbedCode("");
      setVideoFile(null);
      
      const fileInput = document.getElementById("videoUpload") as HTMLInputElement;
      if (fileInput) fileInput.value = "";
      
      await fetchFeeds();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
      setIsUploading(false);
    }
  };

  const handleDeleteFeed = async (id: string) => {
    if (!confirm("Are you sure you want to delete this feed?")) return;
    setLoading(true);
    try {
      await fetch(`/api/feeds/${id}`, { method: "DELETE" });
      await fetchFeeds();
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  };

  return (
    <div className={styles.panel}>
      <div className={styles.panelHeader}>
        <div>
          <h2>Manage Social Feeds</h2>
          <p style={{ color: "rgba(255,255,255,0.5)", margin: "4px 0 0 0", fontSize: "13px" }}>
            Paste the Instagram post URL or embed code below to add it to the Watch & Buy section.
          </p>
        </div>
      </div>
      
      <form onSubmit={handleAddFeed} style={{ display: "flex", flexDirection: "column", gap: "12px", marginBottom: "24px" }}>
        <div style={{ display: "flex", gap: "12px" }}>
          <textarea
            value={embedCode}
            onChange={(e) => setEmbedCode(e.target.value)}
            placeholder="Paste Instagram URL or <blockquote class='instagram-media'... here"
            style={{
              flex: 1,
              background: "rgba(255, 255, 255, 0.05)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "8px",
              padding: "12px",
              color: "#fff",
              fontFamily: "monospace",
              minHeight: "80px",
              resize: "vertical"
            }}
          />
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            <div style={{ 
              background: "rgba(255, 255, 255, 0.05)", 
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "8px",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "8px"
            }}>
              <label style={{ fontSize: "12px", color: "rgba(255,255,255,0.7)" }}>Or upload MP4 for autoplay:</label>
              <input 
                id="videoUpload"
                type="file" 
                accept="video/mp4,video/webm" 
                onChange={(e) => setVideoFile(e.target.files?.[0] || null)}
                style={{ fontSize: "12px" }}
              />
            </div>
            
            <button 
              type="submit" 
              className={styles.primaryBtn} 
              disabled={loading || isUploading || (!embedCode.trim() && !videoFile)}
              style={{ height: "40px" }}
            >
              {isUploading ? "Uploading..." : loading ? "Adding..." : "Add Feed"}
            </button>
          </div>
        </div>
      </form>

      <div className={styles.tableWrapper}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Instagram URL</th>
              <th>Date Added</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {loading && feeds.length === 0 ? (
              <tr><td colSpan={4} style={{ textAlign: "center" }}>Loading feeds...</td></tr>
            ) : feeds.length === 0 ? (
              <tr><td colSpan={4} style={{ textAlign: "center", color: "rgba(255,255,255,0.5)" }}>No feeds found. Add one above.</td></tr>
            ) : (
              feeds.map(feed => (
                <tr key={feed.id}>
                  <td style={{ opacity: 0.7, fontSize: "12px" }}>{feed.id.slice(-6)}</td>
                  <td style={{ maxWidth: "300px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {feed.videoUrl ? (
                       <span style={{ color: "#d4af37" }}>Video Upload: {feed.videoUrl}</span>
                    ) : (
                      <a href={feed.url} target="_blank" rel="noreferrer" style={{ color: "#3897f0", textDecoration: "none" }}>
                        {feed.url}
                      </a>
                    )}
                  </td>
                  <td>{new Date(feed.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button 
                      onClick={() => handleDeleteFeed(feed.id)}
                      style={{
                        background: "rgba(255, 59, 48, 0.1)",
                        border: "1px solid rgba(255, 59, 48, 0.3)",
                        color: "#ff3b30",
                        padding: "4px 12px",
                        borderRadius: "4px",
                        cursor: "pointer",
                        fontSize: "12px"
                      }}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
