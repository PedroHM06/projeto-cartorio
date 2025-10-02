import React, { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, MessageCircle, Phone, Mail, HelpCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const faqs = [
    {
      category: 'Escritura Pública',
      questions: [
        {
          question: 'Quais documentos preciso para fazer uma escritura de compra e venda?',
          answer: 'Para escritura de compra e venda você precisa: RG e CPF de vendedor e comprador, certidão de matrícula atualizada do imóvel, ITBI quitado, comprovante de renda do comprador, certidões negativas de débitos do vendedor, e procuração (se aplicável).'
        },
        {
          question: 'Quanto tempo demora para fazer uma escritura?',
          answer: 'O tempo médio para elaboração de uma escritura é de 30 a 60 minutos, dependendo da complexidade do negócio. Com agendamento prévio, o atendimento é mais ágil.'
        },
        {
          question: 'Posso fazer escritura de doação para meus filhos?',
          answer: 'Sim, é possível fazer escritura de doação. É necessário apresentar RG e CPF do doador e donatário, certidão de matrícula do imóvel, e certidões negativas. Recomendamos consulta prévia para esclarecimentos sobre impostos.'
        }
      ]
    },
    {
      category: 'Procuração',
      questions: [
        {
          question: 'Qual a diferença entre procuração pública e particular?',
          answer: 'A procuração pública é feita no cartório com fé pública, sendo mais segura e aceita em qualquer situação. A particular é feita entre as partes, sendo mais simples mas com limitações de uso.'
        },
        {
          question: 'Posso revogar uma procuração?',
          answer: 'Sim, procurações podem ser revogadas a qualquer tempo pelo outorgante. A revogação deve ser feita por instrumento público e comunicada ao procurador e terceiros interessados.'
        },
        {
          question: 'Preciso estar presente para fazer uma procuração?',
          answer: 'Sim, o outorgante (quem dá os poderes) deve estar presente no cartório para assinar a procuração. É necessário apresentar RG original e CPF.'
        }
      ]
    },
    {
      category: 'Reconhecimento e Autenticação',
      questions: [
        {
          question: 'Qual a diferença entre reconhecimento por semelhança e autenticidade?',
          answer: 'No reconhecimento por semelhança, comparamos a assinatura com o padrão arquivado no cartório. Na autenticidade, a pessoa assina na presença do tabelião ou escrevente.'
        },
        {
          question: 'Posso autenticar qualquer tipo de documento?',
          answer: 'Podemos autenticar a maioria dos documentos, exceto aqueles que a lei proíbe (como carteira de identidade, passaporte, carteira de trabalho). Em caso de dúvida, consulte-nos.'
        },
        {
          question: 'Quanto custa para reconhecer firma?',
          answer: 'O valor do reconhecimento de firma é R$ 8,50 por assinatura. Para reconhecimento por autenticidade, é necessário que a pessoa assine na presença do tabelião.'
        }
      ]
    },
    {
      category: 'Testamento',
      questions: [
        {
          question: 'Como fazer um testamento público?',
          answer: 'Para fazer testamento público, agende um horário e traga RG, CPF, relação de bens e dados dos beneficiários. O testamento é ditado ao tabelião na presença de duas testemunhas.'
        },
        {
          question: 'Posso alterar meu testamento depois de feito?',
          answer: 'Sim, testamentos podem ser alterados ou revogados a qualquer tempo. Você pode fazer um novo testamento ou revogar o anterior através de instrumento público.'
        },
        {
          question: 'Quanto custa para fazer um testamento?',
          answer: 'O valor do testamento público varia conforme a complexidade, a partir de R$ 380,00. Consulte-nos para um orçamento específico do seu caso.'
        }
      ]
    },
    {
      category: 'Geral',
      questions: [
        {
          question: 'Vocês atendem sem agendamento?',
          answer: 'Sim, atendemos por ordem de chegada, mas recomendamos agendamento para garantir horário exclusivo e reduzir tempo de espera. O agendamento pode ser feito online ou por telefone.'
        },
        {
          question: 'Quais formas de pagamento vocês aceitam?',
          answer: 'Aceitamos dinheiro, cartão de débito, cartão de crédito (Visa, Mastercard, Elo) e PIX. Para valores maiores, parcelamento pode ser disponível.'
        },
        {
          question: 'Vocês emitem certidões de atos realizados?',
          answer: 'Sim, emitimos certidões de todos os atos praticados no cartório. A certidão custa R$ 25,00 e pode ser solicitada pessoalmente ou por procuração.'
        },
        {
          question: 'Qual o horário de funcionamento?',
          answer: 'Funcionamos de segunda a sexta-feira, das 8h às 17h, sem fechar para almoço. Não atendemos aos sábados, domingos e feriados.'
        }
      ]
    }
  ];

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(faq =>
      faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(category => category.questions.length > 0);

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Perguntas Frequentes</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Encontre respostas para as dúvidas mais comuns sobre nossos serviços. 
            Se não encontrar o que procura, entre em contato conosco.
          </p>
        </div>

        {/* Busca */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Busque por uma pergunta ou palavra-chave..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 py-3 text-lg"
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* FAQ Content */}
          <div className="lg:col-span-3">
            {filteredFaqs.length > 0 ? (
              <div className="space-y-8">
                {filteredFaqs.map((category, categoryIndex) => (
                  <div key={categoryIndex}>
                    <h2 className="text-2xl font-bold text-primary mb-6 border-b-2 border-primary/20 pb-2">
                      {category.category}
                    </h2>
                    <Accordion type="single" collapsible className="space-y-4">
                      {category.questions.map((faq, faqIndex) => (
                        <AccordionItem
                          key={faqIndex}
                          value={`${categoryIndex}-${faqIndex}`}
                          className="border border-gray-200 rounded-lg px-4"
                        >
                          <AccordionTrigger className="text-left hover:no-underline py-4">
                            <span className="font-medium">{faq.question}</span>
                          </AccordionTrigger>
                          <AccordionContent className="text-gray-600 pb-4">
                            {faq.answer}
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <HelpCircle className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-medium text-gray-600 mb-2">Nenhuma pergunta encontrada</h3>
                <p className="text-gray-500 mb-6">
                  Não encontramos perguntas relacionadas à sua busca. 
                  Tente outros termos ou entre em contato conosco.
                </p>
                <Button asChild>
                  <Link to="/contato">Entre em Contato</Link>
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Contato Rápido */}
            <Card className="bg-primary/5">
              <CardHeader>
                <CardTitle className="text-primary">Não encontrou sua dúvida?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm text-gray-600">
                  Nossa equipe está pronta para ajudar você com qualquer dúvida específica.
                </p>
                
                <div className="space-y-3">
                  <Button asChild className="w-full" size="sm">
                    <a href="tel:61999999999" className="flex items-center justify-center">
                      <Phone className="w-4 h-4 mr-2" />
                      (61) 3026-7676
                    </a>
                  </Button>
                  
                  <Button asChild variant="outline" className="w-full" size="sm">
                    <a href="https://wa.me/5561999999999" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      WhatsApp
                    </a>
                  </Button>
                  
                  <Button asChild variant="outline" className="w-full" size="sm">
                    <Link to="/contato" className="flex items-center justify-center">
                      <Mail className="w-4 h-4 mr-2" />
                      Formulário
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Categorias */}
            <Card>
              <CardHeader>
                <CardTitle>Categorias</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {faqs.map((category, index) => (
                    <li key={index}>
                      <button
                        onClick={() => {
                          const element = document.querySelector(`h2:nth-of-type(${index + 1})`);
                          element?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="text-sm text-primary hover:text-primary/80 transition-colors"
                      >
                        {category.category} ({category.questions.length})
                      </button>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Dicas */}
            <Card className="bg-secondary/10">
              <CardHeader>
                <CardTitle className="text-secondary">Dicas Importantes</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="text-sm text-gray-600 space-y-2">
                  <li>• Sempre traga documentos originais</li>
                  <li>• Agende seu atendimento para maior comodidade</li>
                  <li>• Consulte-nos sobre documentação específica</li>
                  <li>• Valores podem variar conforme o caso</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;