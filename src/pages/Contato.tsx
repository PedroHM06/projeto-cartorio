import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const Contato = () => {
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    telefone: '',
    assunto: '',
    mensagem: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { toast } = useToast();

  const assuntos = [
    'Informações sobre serviços',
    'Agendamento',
    'Dúvidas sobre documentação',
    'Orçamento',
    'Reclamação',
    'Sugestão',
    'Outros'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Aqui você implementaria o envio real do formulário
    console.log('Dados do contato:', formData);
    
    setIsSubmitted(true);
    toast({
      title: "Mensagem enviada!",
      description: "Entraremos em contato em breve.",
    });
    
    // Reset form
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        nome: '',
        email: '',
        telefone: '',
        assunto: '',
        mensagem: ''
      });
    }, 3000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Entre em Contato</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Estamos aqui para esclarecer suas dúvidas e atendê-lo da melhor forma. 
            Entre em contato conosco através dos canais abaixo.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Informações de Contato */}
          <div className="space-y-6">
            {/* Endereço */}
            <Card className="border-l-4 border-l-primary">
              <CardHeader>
                <CardTitle className="flex items-center text-primary">
                  <MapPin className="w-6 h-6 mr-2" />
                  Localização
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="font-medium">4º Ofício de Notas do Distrito Federal</p>
                  <p className="text-gray-600">SCS Quadra 01, Bloco K</p>
                  <p className="text-gray-600">Ed. Denasa, Salas 1101/1102</p>
                  <p className="text-gray-600">Asa Sul - Brasília/DF</p>
                  <p className="text-gray-600">CEP: 70398-900</p>
                </div>
                <Button variant="outline" className="mt-4" size="sm">
                  <MapPin className="w-4 h-4 mr-2" />
                  Ver no Mapa
                </Button>
              </CardContent>
            </Card>

            {/* Telefone */}
            <Card className="border-l-4 border-l-secondary">
              <CardHeader>
                <CardTitle className="flex items-center text-secondary">
                  <Phone className="w-6 h-6 mr-2" />
                  Telefone
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium text-lg">(61) 3026-7676</p>
                    <p className="text-sm text-gray-600">Atendimento geral</p>
                  </div>
                  <div>
                    <p className="font-medium">(61) 99999-9999</p>
                    <p className="text-sm text-gray-600">WhatsApp Business</p>
                  </div>
                </div>
                <div className="flex gap-2 mt-4">
                  <Button asChild size="sm">
                    <a href="tel:6130267676">
                      <Phone className="w-4 h-4 mr-2" />
                      Ligar
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="sm">
                    <a href="https://wa.me/5561999999999" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      WhatsApp
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* E-mail */}
            <Card className="border-l-4 border-l-green-500">
              <CardHeader>
                <CardTitle className="flex items-center text-green-700">
                  <Mail className="w-6 h-6 mr-2" />
                  E-mail
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="font-medium">contato@4oficiodenotas.com.br</p>
                  <p className="text-sm text-gray-600">Respondemos em até 24 horas</p>
                </div>
                <Button asChild variant="outline" size="sm" className="mt-4">
                  <a href="mailto:contato@4oficiodenotas.com.br">
                    <Mail className="w-4 h-4 mr-2" />
                    Enviar E-mail
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Horário */}
            <Card className="border-l-4 border-l-blue-500">
              <CardHeader>
                <CardTitle className="flex items-center text-blue-700">
                  <Clock className="w-6 h-6 mr-2" />
                  Horário de Funcionamento
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span>Segunda a Sexta:</span>
                    <span className="font-medium">9h às 17h</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sábados:</span>
                    <span className="text-gray-500">Fechado</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Domingos e Feriados:</span>
                    <span className="text-gray-500">Fechado</span>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-3">
                  Funcionamento contínuo, sem fechar para almoço
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Formulário de Contato */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Send className="w-6 h-6 mr-2 text-primary" />
                  Envie sua Mensagem
                </CardTitle>
                <CardDescription>
                  Preencha o formulário abaixo e entraremos em contato o mais breve possível
                </CardDescription>
              </CardHeader>
              <CardContent>
                {isSubmitted ? (
                  <div className="text-center py-8">
                    <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold text-green-800 mb-2">Mensagem Enviada!</h3>
                    <p className="text-green-700">
                      Obrigado pelo seu contato. Nossa equipe responderá em breve.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="nome">Nome Completo</Label>
                        <Input
                          id="nome"
                          type="text"
                          value={formData.nome}
                          onChange={(e) => handleInputChange('nome', e.target.value)}
                          required
                          placeholder="Seu nome completo"
                        />
                      </div>
                      <div>
                        <Label htmlFor="telefone">Telefone</Label>
                        <Input
                          id="telefone"
                          type="tel"
                          value={formData.telefone}
                          onChange={(e) => handleInputChange('telefone', e.target.value)}
                          required
                          placeholder="(61) 99999-9999"
                        />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="email">E-mail</Label>
                      <Input
                        id="email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        required
                        placeholder="seu@email.com"
                      />
                    </div>

                    <div>
                      <Label htmlFor="assunto">Assunto</Label>
                      <Select value={formData.assunto} onValueChange={(value) => handleInputChange('assunto', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o assunto" />
                        </SelectTrigger>
                        <SelectContent>
                          {assuntos.map((assunto) => (
                            <SelectItem key={assunto} value={assunto}>
                              {assunto}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="mensagem">Mensagem</Label>
                      <Textarea
                        id="mensagem"
                        value={formData.mensagem}
                        onChange={(e) => handleInputChange('mensagem', e.target.value)}
                        required
                        placeholder="Descreva sua dúvida ou solicitation..."
                        className="min-h-32"
                      />
                    </div>

                    <Button type="submit" className="w-full" size="lg">
                      <Send className="w-5 h-5 mr-2" />
                      Enviar Mensagem
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>

            {/* Mapa */}
            <Card className="mt-6">
              <CardHeader>
                <CardTitle>Nossa Localização</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="bg-gray-100 h-64 rounded-lg flex items-center justify-center">
                  <div className="text-center text-gray-500">
                    <MapPin className="w-12 h-12 mx-auto mb-2" />
                    <p>Mapa interativo será carregado aqui</p>
                    <p className="text-sm">SCS Quadra 01, Bloco K - Brasília/DF</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contato;