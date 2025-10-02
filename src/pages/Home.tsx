import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  FileText, 
  Shield, 
  Clock, 
  Users, 
  Award,
  Calendar,
  Download,
  MessageCircle,
  MapPin,
  Phone,
  ArrowRight
} from 'lucide-react';
import HeroBanner from '@/components/HeroBanner';

const Home = () => {
  const services = [
    {
      title: 'Escritura Pública',
      description: 'Compra e venda de imóveis, doações e outros atos',
      icon: FileText,
      link: '/servicos'
    },
    {
      title: 'Procuração',
      description: 'Procurações públicas e particulares',
      icon: Shield,
      link: '/servicos'
    },
    {
      title: 'Reconhecimento',
      description: 'Reconhecimento de firma e autenticação',
      icon: Award,
      link: '/servicos'
    },
    {
      title: 'Testamento',
      description: 'Testamento público e codicilo',
      icon: Users,
      link: '/servicos'
    }
  ];

  const quickActions = [
    {
      title: 'Agendamento Online',
      description: 'Agende seu atendimento',
      icon: Calendar,
      link: '/agendamento',
      color: 'bg-primary'
    },
    {
      title: 'Downloads',
      description: 'Modelos e formulários',
      icon: Download,
      link: '/downloads',
      color: 'bg-secondary'
    },
    {
      title: 'Dúvidas Frequentes',
      description: 'Tire suas dúvidas',
      icon: MessageCircle,
      link: '/faq',
      color: 'bg-green-600'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Banner com Carousel */}
      <HeroBanner />

      {/* Quick Actions */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Acesso Rápido</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Utilize nossos serviços online para maior comodidade e agilidade
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6">
            {quickActions.map((action, index) => (
              <Link
                key={index}
                to={action.link}
                className="group block transform hover:scale-105 transition-all duration-300"
              >
                <Card className="h-full border-none shadow-lg hover:shadow-xl">
                  <CardContent className="p-6 text-center">
                    <div className={`${action.color} w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <action.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-2 text-gray-900">{action.title}</h3>
                    <p className="text-gray-600">{action.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Nossos Principais Serviços</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Oferecemos uma ampla gama de serviços notariais com a qualidade e segurança que você precisa
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service, index) => (
              <Link
                key={index}
                to={service.link}
                className="group block"
              >
                <Card className="h-full hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-primary">
                  <CardHeader className="text-center">
                    <service.icon className="w-12 h-12 mx-auto text-primary group-hover:text-secondary transition-colors duration-300" />
                    <CardTitle className="text-lg">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-center">
                      {service.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Button asChild variant="outline" size="lg">
              <Link to="/servicos">
                Ver Todos os Serviços
                <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Sobre o 4º Ofício de Notas</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Fundado em 1992, o 4º Ofício de Notas do Distrito Federal tem uma trajetória 
                  sólida na prestação de serviços notariais de excelência para a população brasiliense.
                </p>
                <p>
                  Nossa equipe altamente qualificada trabalha com dedicação para garantir 
                  segurança jurídica, agilidade e transparência em todos os nossos procedimentos.
                </p>
                <p>
                  Localizado no coração de Brasília, oferecemos um ambiente moderno e acolhedor, 
                  sempre buscando a inovação e a melhoria contínua de nossos processos.
                </p>
              </div>
              <div className="mt-6">
                <Button asChild>
                  <Link to="/cartorio">Conheça Nossa História</Link>
                </Button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-primary mb-2">30+</div>
                <div className="text-gray-600">Anos de Experiência</div>
              </div>
              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-primary mb-2">50k+</div>
                <div className="text-gray-600">Atos Realizados</div>
              </div>
              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-primary mb-2">15</div>
                <div className="text-gray-600">Profissionais</div>
              </div>
              <div className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-3xl font-bold text-primary mb-2">100%</div>
                <div className="text-gray-600">Digital</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="space-y-4">
              <MapPin className="w-12 h-12 mx-auto text-secondary" />
              <h3 className="text-xl font-semibold">Localização</h3>
              <div className="text-blue-100">
                <p>SCS Quadra 01, Bloco K</p>
                <p>Ed. Denasa - Brasília/DF</p>
                <p>CEP: 70398-900</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <Phone className="w-12 h-12 mx-auto text-secondary" />
              <h3 className="text-xl font-semibold">Telefone</h3>
              <div className="text-blue-100">
                <p>(61) 3026-7676</p>
                <p>WhatsApp: (61) 99999-9999</p>
              </div>
            </div>
            
            <div className="space-y-4">
              <Clock className="w-12 h-12 mx-auto text-secondary" />
              <h3 className="text-xl font-semibold">Horário</h3>
              <div className="text-blue-100">
                <p>Segunda a Sexta</p>
                <p>8h às 17h</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;