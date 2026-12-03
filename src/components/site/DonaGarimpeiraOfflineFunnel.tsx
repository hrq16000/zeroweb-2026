import { ArrowUpRight, Instagram } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";

export type DonaGarimpeiraInterest = "comprar" | "vender" | "doar";

const INSTAGRAM_URL = "https://www.instagram.com/donagarimpeirasjp/";
const INTEREST_LABEL: Record<DonaGarimpeiraInterest, string> = {
  comprar: "consultar uma peça",
  vender: "avaliar roupas para venda",
  doar: "conversar sobre doação de roupas",
};

/**
 * Aviso temporário enquanto o contato e o funil próprios seguem sem verificação.
 * Não coleta PII, não persiste leads e não abre destino de WhatsApp não confirmado.
 */
export function DonaGarimpeiraContactNotice({
  interest,
  onClose,
}: {
  interest: DonaGarimpeiraInterest | null;
  onClose: () => void;
}) {
  const intent = interest ? INTEREST_LABEL[interest] : "falar com a loja";
  return (
    <Dialog open={interest !== null} onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent className="w-[calc(100vw-1.5rem)] max-w-lg rounded-2xl border-0 bg-[#faf4e9] p-5 text-[#17392f] shadow-2xl sm:p-7">
        <DialogHeader>
          <DialogTitle className="pr-8 font-serif text-2xl">Atendimento em preparação</DialogTitle>
          <DialogDescription className="text-[#52655a]">
            A opção para {intent} ainda está em validação com a loja. Para proteger seus dados,
            não vamos pedir nome ou telefone nem abrir um WhatsApp antes de confirmar o canal oficial.
          </DialogDescription>
        </DialogHeader>
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#17392f] px-5 py-3 text-sm font-semibold text-white hover:bg-[#285745] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17392f]"
        >
          <Instagram size={17} aria-hidden="true" />
          Acompanhar no Instagram
          <ArrowUpRight size={16} aria-hidden="true" />
        </a>
        <button
          type="button"
          onClick={onClose}
          className="min-h-11 rounded-full border border-[#adbdb3] px-5 py-3 text-sm font-semibold text-[#17392f] hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#17392f]"
        >
          Voltar à página
        </button>
      </DialogContent>
    </Dialog>
  );
}
