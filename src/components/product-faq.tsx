import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { movexProduct, movexStore, formatPrice } from "@/lib/movex-product";

const questions = [
  {
    question: "Vem 1 ou 2 unidades?",
    answer: `Você recebe 1 par com ${movexProduct.units} joelheiras, uma para cada joelho.`,
  },
  {
    question: "Qual é o tamanho?",
    answer: "É tamanho único ajustável. As duas tiras com velcro de cada joelheira permitem regular o encaixe conforme o seu conforto.",
  },
  {
    question: "Como ajusto as tiras?",
    answer: "Posicione a joelheira sobre o joelho, envolva as duas tiras e prenda o velcro. Regule a compressão aos poucos, buscando firmeza sem apertar em excesso nem limitar seus movimentos.",
  },
  {
    question: "Qual é o valor?",
    answer: `O par com 2 unidades custa ${formatPrice(movexProduct.priceInCents)}. ${movexProduct.deliveryInfo}.`,
  },
  {
    question: "Quais são as formas de pagamento?",
    answer: `Você pode pagar com Pix, com aprovação imediata, ou cartão de crédito em até ${movexProduct.cardInstallments}x. O parcelamento tem juros; consulte as condições apresentadas no checkout.`,
  },
  {
    question: "Qual é o prazo de entrega?",
    answer: `${movexProduct.deliveryInfo}. Informe o CEP no checkout para consultar as opções disponíveis para o seu endereço.`,
  },
  {
    question: "Existe garantia ou troca?",
    answer: `Você pode solicitar a devolução em até ${movexProduct.returnWindowDays} dias após o recebimento, conforme a política de troca e devolução da loja.`,
  },
  {
    question: "Como falo com a loja?",
    answer: `Fale com a ${movexStore.name} pelo WhatsApp ${movexStore.whatsappDisplay}. O link de atendimento está no rodapé da página.`,
  },
];

export function ProductFaq() {
  return (
    <section className="content-section faq-section" aria-labelledby="faq-title">
      <div className="page-width faq-grid">
        <div className="section-copy"><span className="section-index" aria-hidden="true">08 / PERGUNTAS FREQUENTES</span><h2 id="faq-title">Perguntas frequentes</h2></div>
        <Accordion type="single" collapsible className="product-faq">
          {questions.map(({ question, answer }, index) => (
            <AccordionItem key={question} value={`question-${index}`}>
              <AccordionTrigger className="faq-trigger">{question}</AccordionTrigger>
              <AccordionContent className="faq-answer">{answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
