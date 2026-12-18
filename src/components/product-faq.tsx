import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { config, formatBRL } from "@/config";
const questions = [
 {question:"Vem 1 ou 2 unidades?",answer:`Você escolhe: o par vem com 2 joelheiras, uma para cada joelho, e também vendemos 1 unidade.`},
 {question:"Qual é o tamanho?",answer:"Tamanho único, com ajuste feito pelas tiras de velcro."},
 {question:"Como ajusto as tiras?",answer:"Posicione a joelheira, envolva as duas tiras e prenda o velcro. Regule aos poucos, buscando firmeza sem apertar em excesso."},
 {question:"Qual é o valor?",answer:`O par com 2 unidades custa ${formatBRL(config.PRECO_PAR)} e a unidade custa ${formatBRL(config.PRECO_UNIDADE)}. O par sai mais em conta por joelheira.`},
 {question:"Quais as formas de pagamento?",answer:`Pix com aprovação imediata ou cartão de crédito em até ${config.product.PARCELAS}x, com juros e condições mostrados no checkout.`},
 {question:"Qual é o prazo de entrega?",answer:`${config.PRAZO_ENTREGA.startsWith("[PREENCHER") ? "Consulte o prazo estimado no checkout informando seu CEP" : config.PRAZO_ENTREGA}. O frete é grátis para todo o Brasil.`},
 {question:"Existe garantia ou troca?",answer:`Devolução em até ${config.product.returnDays} dias após o recebimento, conforme a política da loja.`},
 {question:"Como falo com a loja?",answer:`Pelo WhatsApp: ${config.brand.whatsappDisplay}.`},
];
export function ProductFaq() {
 const jsonLd = {"@context":"https://schema.org","@type":"FAQPage","mainEntity":questions.map(q=>({"@type":"Question",name:q.question,acceptedAnswer:{"@type":"Answer",text:q.answer}}))};
 return <section className="content-section faq-section" aria-labelledby="faq-title"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,"\\u003c")}}/><div className="page-width faq-grid"><div className="section-copy"><h2 id="faq-title">Perguntas frequentes</h2></div><Accordion type="single" collapsible className="product-faq">{questions.map((q,i)=><AccordionItem key={q.question} value={`question-${i}`}><AccordionTrigger className="faq-trigger">{q.question}</AccordionTrigger><AccordionContent className="faq-answer">{q.answer}</AccordionContent></AccordionItem>)}</Accordion></div></section>;
}
