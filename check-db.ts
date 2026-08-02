import { createClient } from "@libsql/client";

const db = createClient({
  url: "libsql://anav-rareaurabygayu.aws-ap-south-1.turso.io",
  authToken: "eyJhbGciOiJFZERTQSIsInR5cCI6IkpXVCJ9.eyJhIjoicnciLCJpYXQiOjE3ODU1NDA1NzgsImlkIjoiMDE5ZmJhODAtZWQwMS03YTM1LWI0MTgtNDNmMTUxNWQyZmJhIiwia2lkIjoiU0ZrMVFNZ2V5TU95NEFSUkVuakV5c2FBMzdrcFVtaTExX3V1UnU2WnZKayIsInJpZCI6ImNkMGM5OTI3LWQ5MjQtNDAyNC1iY2RiLWFjZjFjNmUyNjlkOCJ9.KjkwkZKm1NGFd1OykMUpNz8CQh_4XelXCq6zF6Fw7_1-sgiZCFwjQnyeg82m5O7xWMtst6KLjPzqaQhkqR1jCQ",
});

async function check() {
  try {
    const result = await db.execute("SELECT * FROM Product");
    console.log("Total Products:", result.rows.length);
    if (result.rows.length > 0) {
      console.log("Sample product:", result.rows[0].name);
    }
  } catch (error) {
    console.error("Error querying DB:", error);
  }
}

check();
