"use server";

const STRAPI_URL = process.env.STRAPI_URL ?? "http://localhost:1337";

export type ResultadoPedido = { ok: true } | { ok: false; erro: string };

export async function enviarPedidoMissa(
  _prevState: ResultadoPedido | null,
  formData: FormData
): Promise<ResultadoPedido> {
  const nomeSolicitante = String(formData.get("nomeSolicitante") ?? "").trim();
  const telefone = String(formData.get("telefone") ?? "").trim();
  const intencao = String(formData.get("intencao") ?? "").trim();
  const dataDesejada = String(formData.get("dataDesejada") ?? "").trim();
  const observacao = String(formData.get("observacao") ?? "").trim();

  if (!nomeSolicitante || !telefone || !intencao) {
    return { ok: false, erro: "Preencha nome, telefone e a intenção da missa." };
  }

  try {
    const res = await fetch(`${STRAPI_URL}/api/pedidos-missa`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        data: {
          nomeSolicitante,
          telefone,
          intencao,
          dataDesejada: dataDesejada || undefined,
          observacao: observacao || undefined,
        },
      }),
    });

    if (!res.ok) {
      return { ok: false, erro: "Não foi possível enviar seu pedido agora. Tente novamente em instantes." };
    }
    return { ok: true };
  } catch {
    return { ok: false, erro: "Não foi possível enviar seu pedido agora. Tente novamente em instantes." };
  }
}
