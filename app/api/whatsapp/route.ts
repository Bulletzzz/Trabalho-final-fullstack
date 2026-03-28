import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { telefone, nome } = body;

    const token = process.env.WHATSAPP_TOKEN;
    const phoneId = process.env.WHATSAPP_PHONE_ID;

    const url = `https://graph.facebook.com/v21.0/${phoneId}/messages`;

    const data = {
      messaging_product: "whatsapp",
      recipient_type: "individual",
      to: telefone,
      type: "text",
      text: {
        preview_url: false,
        body: `Olá ${nome}, sua viagem com a BusCall foi confirmada com sucesso!`
      }
    };

    const response = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = await response.json();
    
    console.log("RESPOSTA DA META:", JSON.stringify(result, null, 2));

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json({ error: "Erro ao enviar" }, { status: 500 });
  }
}