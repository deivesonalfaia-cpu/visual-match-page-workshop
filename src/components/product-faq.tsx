import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { movexProduct, formatPrice } from "@/lib/movex-product";

const questions = [
  { question: "Quantas unidades vêm na embalagem?", answer: `A oferta inclui 1 par, totalizando ${movexProduct.units} joelheiras.` },
  { question: "Qual é o tamanho?", answer: "O produto é anunciado como tamanho único. As medidas de referência e a faixa de ajuste aguardam confirmação do fornecedor." },
  { question: "As joelheiras são ajustáveis?", answer: "Sim. O produto possui tiras ajustáveis." },
  { question: "Qual é a cor?", answer: "Preto e verde, conforme as fotos reais do produto." },
  { question: "Qual é o valor?", answer: `O par custa ${formatPrice(movexProduct.priceInCents)}.` },
  { question: "Qual é o prazo de entrega?", answer: "O prazo de entrega será informado no checkout, conforme o endereço do comprador. As condições de entrega aguardam confirmação." },
  { question: "Quais são as formas de pagamento?", answer: "As formas de pagamento aguardam confirmação. Serão disponibilizadas somente as opções efetivamente habilitadas no checkout." },
  { question: "Qual é a garantia?", answer: "As condições de garantia e devolução aguardam confirmação do responsável pela loja." },
];

export function ProductFaq() {
  return (
    <section className="content-section faq-section" aria-labelledby="faq-title">
      <div className="page-width faq-grid">
        <div className="section-copy"><span className="section-index" aria-hidden="true">07 / PERGUNTAS FREQUENTES</span><h2 id="faq-title">Perguntas frequentes</h2></div>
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