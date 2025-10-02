
import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Award, Users, Target, Eye, Heart, Shield } from 'lucide-react';

const OCartorio = () => {
  const team = [
    {
      name: 'Dr. João Silva',
      role: 'Tabelião',
      description: 'Formado em Direito pela UnB, atua há mais de 20 anos na área notarial.'
    },
    {
      name: 'Dra. Maria Santos',
      role: 'Escrevente Autorizada',
      description: 'Especialista em Direito Imobiliário e Registral, 15 anos de experiência.'
    },
    {
      name: 'Dr. Pedro Costa',
      role: 'Escrevente Autorizado',
      description: 'Pós-graduado em Direito Notarial, responsável pelos atos de família.'
    }
  ];

  const certifications = [
    'Colégio Notarial do Brasil - Seção DF',
    'Anoreg - Associação dos Notários e Registradores',
    'CNB - Colégio Notarial do Brasil',
    'IRIB - Instituto de Registro Imobiliário do Brasil'
  ];

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">O Cartório</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Conheça nossa história, nossa equipe e nosso compromisso com a excelência 
            na prestação de serviços notariais no Distrito Federal.
          </p>
        </div>

        {/* História */}
        <section className="mb-16">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Nossa História</h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  “Somos um serviço público exercido em caráter privado, que dá garantia e autenticidade nos negócios jurídicos realizados no meio social”.
                </p>
                <p>
                “Prestar o melhor, o mais rápido, o mais preciso serviço, da maneira mais cordial, tão perfeito quanto possível”.
                </p>
                <p>
                Mostrar a experiência profissional e conhecimento jurídico da nossa equipe, combinado com uma administração moderna, que torna o Cartório do 4º Ofício de Notas de Brasília/DF, pronto para atender às suas atuais e futuras necessidades e a eficácia dos atos jurídicos. Buscando oferecer o melhor atendimento e satisfação de nossos clientes, nosso objetivo é a prestação do serviço público de maneira eficiente, moderna e segura.
                </p>
              </div>
            </div>
            
            <div className="bg-primary/5 p-8 rounded-lg">
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">1992</div>
                  <div className="text-gray-600">Ano de Fundação</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">30+</div>
                  <div className="text-gray-600">Anos de Experiência</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">500k+</div>
                  <div className="text-gray-600">Atos Realizados</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-primary mb-2">15</div>
                  <div className="text-gray-600">Profissionais</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Missão, Visão e Valores */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Missão, Visão e Valores</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center border-l-4 border-l-primary">
              <CardHeader>
                <Target className="w-12 h-12 mx-auto text-primary mb-4" />
                <CardTitle className="text-xl">Missão</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Prestar serviços notariais com excelência, segurança e agilidade, 
                  garantindo a fé pública e contribuindo para a segurança jurídica da sociedade.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-l-4 border-l-secondary">
              <CardHeader>
                <Eye className="w-12 h-12 mx-auto text-secondary mb-4" />
                <CardTitle className="text-xl">Visão</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Ser reconhecido como o cartório de referência no Distrito Federal, 
                  pela qualidade dos serviços e inovação tecnológica.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center border-l-4 border-l-green-500">
              <CardHeader>
                <Heart className="w-12 h-12 mx-auto text-green-500 mb-4" />
                <CardTitle className="text-xl">Valores</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Ética, transparência, respeito, comprometimento, inovação e 
                  responsabilidade social em todos os nossos atos.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Equipe */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Nossa Equipe</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-12 h-12 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{member.name}</CardTitle>
                  <CardDescription className="text-primary font-medium">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{member.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Certificações */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Certificações e Associações</h2>
          
          <div className="bg-gray-50 rounded-lg p-8">
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <Award className="w-6 h-6 text-secondary flex-shrink-0" />
                  <span className="text-gray-700">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Diferenciais */}
        <section>
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Nossos Diferenciais</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-6 bg-white rounded-lg shadow-sm border-t-4 border-t-primary">
              <Shield className="w-12 h-12 mx-auto text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">Segurança</h3>
              <p className="text-gray-600 text-sm">
                Máxima segurança jurídica em todos os procedimentos
              </p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-lg shadow-sm border-t-4 border-t-secondary">
              <Award className="w-12 h-12 mx-auto text-secondary mb-4" />
              <h3 className="text-lg font-semibold mb-2">Qualidade</h3>
              <p className="text-gray-600 text-sm">
                Atendimento de excelência com profissionais qualificados
              </p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-lg shadow-sm border-t-4 border-t-green-500">
              <Users className="w-12 h-12 mx-auto text-green-500 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Experiência</h3>
              <p className="text-gray-600 text-sm">
                Mais de 30 anos prestando serviços notariais
              </p>
            </div>
            
            <div className="text-center p-6 bg-white rounded-lg shadow-sm border-t-4 border-t-blue-500">
              <Target className="w-12 h-12 mx-auto text-blue-500 mb-4" />
              <h3 className="text-lg font-semibold mb-2">Modernidade</h3>
              <p className="text-gray-600 text-sm">
                Tecnologia de ponta para maior agilidade
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default OCartorio;