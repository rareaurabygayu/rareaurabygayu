async function main() {
  const url = "https://www.instagram.com/p/DbDNC8GNUrB/";
  const embedCode = `<iframe src="${url}embed" width="100%" height="480" frameborder="0" scrolling="no" allowtransparency="true"></iframe>`;
  
  const res = await fetch("http://localhost:3001/api/feeds", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ url, embedCode })
  });
  const data = await res.json();
  console.log("Response:", data);
}

main().catch(console.error);
