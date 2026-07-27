"use client";

import { useActionState } from "react";
import { enviarPedidoMissa, type ResultadoPedido } from "./actions";

const estadoInicial: ResultadoPedido | null = null;

export function PedidoMissaForm() {
  const [estado, action, pendente] = useActionState(enviarPedidoMissa, estadoInicial);

  if (estado?.ok) {
    return (
      <div className="rounded-2xl border border-verde-claro bg-verde-suave p-6 text-center">
        <p className="text-verde-escuro font-semibold text-lg">
          Pedido enviado com sucesso!
        </p>
        <p className="mt-2 text-sm text-tinta-suave">
          A secretaria paroquial vai entrar em contato para confirmar a data e
          os detalhes da sua intenção.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <Campo label="Seu nome" name="nomeSolicitante" required />
        <Campo label="Telefone / WhatsApp" name="telefone" required />
      </div>
      <Campo
        label="Intenção da missa"
        name="intencao"
        as="textarea"
        placeholder="Ex.: em ação de graças, por um ente querido falecido, por uma cura..."
        required
      />
      <div className="grid sm:grid-cols-2 gap-4">
        <Campo label="Data desejada (opcional)" name="dataDesejada" type="date" />
        <Campo label="Observação (opcional)" name="observacao" />
      </div>

      {estado && !estado.ok && (
        <p className="text-sm text-vermelho font-medium">{estado.erro}</p>
      )}

      <button
        type="submit"
        disabled={pendente}
        className="w-full sm:w-auto rounded-full bg-verde px-8 py-3 text-sm font-semibold text-white hover:bg-verde-escuro transition-colors disabled:opacity-60"
      >
        {pendente ? "Enviando..." : "Enviar pedido"}
      </button>
    </form>
  );
}

function Campo({
  label,
  name,
  as = "input",
  type = "text",
  placeholder,
  required = false,
}: {
  label: string;
  name: string;
  as?: "input" | "textarea";
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  const baseClass =
    "mt-1.5 w-full rounded-xl border border-linha px-4 py-2.5 text-sm text-tinta focus:outline-none focus:ring-2 focus:ring-verde/40 focus:border-verde";
  return (
    <label className="block text-sm font-medium text-tinta-suave">
      {label}
      {required && <span className="text-vermelho"> *</span>}
      {as === "textarea" ? (
        <textarea name={name} required={required} placeholder={placeholder} rows={3} className={baseClass} />
      ) : (
        <input name={name} type={type} required={required} placeholder={placeholder} className={baseClass} />
      )}
    </label>
  );
}
