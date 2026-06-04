import pool from "@/lib/db";

export async function POST(request) {
  try {
    const body = await request.json();

    await pool.query(
      "INSERT INTO office_data (datetime, data) VALUES (NOW(), ?)",
      [JSON.stringify(body)]
    );

    return Response.json({ success: true, message: "Veri kaydedildi" });
  } catch (error) {
    console.log(error);

    return Response.json(
      { success: false, message: "Kayıt sırasında hata oluştu" },
      { status: 500 }
    );
  }
}