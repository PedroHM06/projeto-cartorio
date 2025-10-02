import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  Shield, 
  Award, 
  Users, 
  Home, 
  Heart, 
  DollarSign, 
  FileCheck,
  ArrowRight
} from 'lucide-react';

const Servicos = () => {
  const services = [
    {
      title: 'Escritura Pública',
      description: 'Compra e venda de imóveis, doações, permuta e outros atos de disposição patrimonial.',
      icon: Home,
      price: 'A partir de R$ 380,00',
      documents: ['RG e CPF das partes', 'Certidão de matrícula atualizada', 'ITBI quitado', 'Comprovante de renda'],
      category: 'Imobiliário'
    },
    {
      title: 'Procuração Pública',
      description: 'Outorga de poderes para representação em atos jurídicos diversos.',
      icon: Shield,
      price: 'A partir de R$ 120,00',
      documents: ['RG e CPF do outorgante', 'Dados completos do outorgado', 'Especificação dos poderes'],
      category: 'Representação'
    },
    {
      title: 'Reconhecimento de Firma',
      description: 'Reconhecimento por semelhança ou autenticidade de assinaturas.',
      icon: Award,
      price: 'R$ 8,50 por assinatura',
      documents: ['Documento original', 'RG do signatário (para autenticidade)'],
      category: 'Autenticação'
    },
    {
      title: 'Autenticação de Documentos',
      description: 'Cópia autenticada de documentos diversos para dar fé pública.',
      icon: FileCheck,
      price: 'R$ 8,50 por folha',
      documents: ['Documento original', 'Cópia simples (se houver)'],
      category: 'Autenticação'
    },
    {
      title: 'Testamento Público',
      description: 'Elaboração de testamento com total segurança jurídica.',
      icon: Heart,
      price: 'A partir de R$ 380,00',
      documents: ['RG e CPF do testador', 'Relação de bens', 'Dados dos beneficiários'],
      category: 'Sucessão'
    },
    {
      title: 'Ata Notarial',
      description: 'Registro de fatos e situações presenciados pelo tabelião.',
      icon: FileText,
      price: 'A partir de R$ 250,00',
      documents: ['Solicitação específica', 'RG e CPF do requerente'],
      category: 'Registro'
    },
    {
      title: 'Substabelecimento',
      description: 'Transferência total ou parcial de poderes de procuração.',
      icon: Users,
      price: 'A partir de R$ 120,00',
      documents: ['Procuração original', 'RG e CPF das partes', 'Dados do novo procurador'],
      category: 'Representação'
    },
    {
      title: 'Certidões',
      description: 'Emissão de certidões de atos praticados no cartório.',
      icon: DollarSign,
      price: 'R$ 25,00 por certidão',
      documents: ['Solicitação específica', 'RG e CPF do requerente'],
      category: 'Certidão'
    }
  ];

  const categories = [...new Set(services.map(service => service.category))];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Nossos Serviços</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Oferecemos uma ampla gama de serviços notariais com a máxima segurança jurídica, 
            agilidade e transparência para atender todas as suas necessidades.
          </p>
        </div>

        {/* Informações Gerais */}
        <div className="bg-primary/5 rounded-lg p-6 mb-12">
          <h2 className="text-2xl font-bold text-primary mb-4">Informações Importantes</h2>
          <div className="grid md:grid-cols-2 gap-6 text-gray-700">
            <div>
              <h3 className="font-semibold mb-2">📋 Documentos Necessários</h3>
              <p className="text-sm">
                Sempre traga documentos originais e atualizados. Em caso de dúvidas, 
                entre em contato conosco antes de comparecer ao cartório.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">💰 Formas de Pagamento</h3>
              <p className="text-sm">
                Aceitamos dinheiro, cartão de débito, cartão de crédito e PIX. 
                Os valores podem variar conforme a complexidade do ato.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">⏰ Agendamento</h3>
              <p className="text-sm">
                Para maior comodidade, agende seu atendimento online. 
                Isso garante horário exclusivo e reduz o tempo de espera.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">📞 Dúvidas</h3>
              <p className="text-sm">
                Nossa equipe está sempre disponível para esclarecer dúvidas 
                sobre documentação e procedimentos necessários.
              </p>
            </div>
          </div>
        </div>

        {/* Filtros por Categoria */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          {categories.map((category) => (
            <Button key={category} variant="outline" className="text-sm">
              {category}
            </Button>
          ))}
        </div>

        {/* Grid de Serviços */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => (
            <Card key={index} className="h-full hover:shadow-lg transition-all duration-300 border-l-4 border-l-primary group">
              <CardHeader>
                <div className="flex items-center space-x-3 mb-2">
                  <service.icon className="w-8 h-8 text-primary group-hover:text-secondary transition-colors duration-300" />
                  <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
                    {service.category}
                  </span>
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
                <CardDescription>{service.description}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-green-50 p-3 rounded-lg">
                  <div className="text-sm text-gray-600 mb-1">Valor</div>
                  <div className="text-lg font-semibold text-green-700">{service.price}</div>
                </div>
                
                <div>
                  <div className="text-sm font-medium text-gray-700 mb-2">Documentos necessários:</div>
                  <ul className="text-xs text-gray-600 space-y-1">
                    {service.documents.map((doc, idx) => (
                      <li key={idx} className="flex items-start">
                        <span className="text-primary mr-2">•</span>
                        {doc}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <Button asChild className="w-full" size="sm">
                  <Link to="/agendamento">
                    Agendar Serviço
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Seção de Ajuda */}
        <div className="bg-secondary/10 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Não encontrou o que procura?</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Oferecemos diversos outros serviços notariais. Entre em contato conosco 
            para esclarecer suas dúvidas ou solicitar informações sobre serviços específicos.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild>
              <Link to="/contato">Entre em Contato</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/faq">Perguntas Frequentes</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Servicos;