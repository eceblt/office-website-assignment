"use client";

import { useState } from "react";

export default function Page() {
  const [baslik, setBaslik] = useState("");
  const [icerik, setIcerik] = useState("");

  const kaydet = async () => {
    const veri = {
      baslik,
      icerik,
      tarih: new Date(),
    };

    const response = await fetch("/api/save", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(veri),
    });

    const result = await response.json();

    alert(result.message);
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>Doküman Kayıt ve Arşiv Sistemi</h1>

      <p>
        Veriler JSON formatında MySQL veritabanına kaydedilir.
      </p>

      <input
        type="text"
        placeholder="Doküman başlığı"
        value={baslik}
        onChange={(e) => setBaslik(e.target.value)}
        style={{
          display: "block",
          marginTop: "20px",
          marginBottom: "10px",
          padding: "10px",
          width: "300px",
          color: "black",
        }}
      />

      <textarea
        placeholder="Doküman içeriği"
        value={icerik}
        onChange={(e) => setIcerik(e.target.value)}
        style={{
          display: "block",
          marginBottom: "10px",
          padding: "10px",
          width: "300px",
          height: "120px",
          color: "black",
        }}
      />

      <button
        onClick={kaydet}
        style={{
          padding: "10px 20px",
          backgroundColor: "blue",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Kaydet
      </button>
    </div>
  );
}