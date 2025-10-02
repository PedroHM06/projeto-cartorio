import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar, Clock, User, Phone, Mail, FileText, CheckCircle } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { agendamentoService } from '@/services/agendamentoService';
import { notificationService } from '@/services/notificationService';
import { useNavigate } from 'react-router-dom';

const Agendamento = () => {
  const [formData, setFormData] = useState({
    nome: '',
    telefone: '',
    email: '',
    servico: '',
    data: '',
    horario: '',
    observacoes: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const navigate = useNavigate();

  const servicos = [
    'Escritura Pública',
    'Procuração Pública', 
    'Testamento Público',
    'Ata Notarial',
    'Certidões',
    'Outro (especificar nas observações)'
  ];

  const horarios = [
    '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
    '11:00', '11:30', '13:00', '13:30', '14:00', '14:30',
    '15:00', '15:30', '16:00', '16:30'
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    try {
      console.log('Dados do agendamento:', formData);
      
      // Salvar no banco de dados
      const { data: agendamento, error } = await agendamentoService.criarAgendamento({
        nome: formData.nome,
        telefone: formData.telefone,
        email: formData.email,
        servico: formData.servico,
        data: formData.data,
        horario: formData.horario,
        observacoes: formData.observacoes || null,
        status: 'pendente'
      });

      if (error) {
        console.error('Erro ao criar agendamento:', error);
        toast({
          title: "Erro",
          description: "Erro ao criar agendamento. Tente novamente.",
          variant: "destructive",
        });
        return;
      }

      console.log('Agendamento criado:', agendamento);
      
      // Enviar notificação por e-mail
      const emailResult = await notificationService.enviarNotificacaoNovoAgendamento(formData);
      
      setIsSubmitted(true);
      
      if (emailResult.success) {
        toast({
          title: "Agendamento realizado!",
          description: "Agendamento salvo e notificação enviada com sucesso!",
        });
      } else {
        toast({
          title: "Agendamento realizado!",
          description: "Agendamento salvo com sucesso. Entraremos em contato para confirmar seu horário.",
        });
      }
    } catch (error) {
      console.error('Erro ao processar agendamento:', error);
      toast({
        title: "Erro",
        description: "Ocorreu um erro ao processar seu agendamento. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <Card className="border-green-200 bg-green-50">
              <CardContent className="p-8">
                <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
                <h1 className="text-3xl font-bold text-green-800 mb-4">Agendamento Realizado!</h1>
                <p className="text-green-700 mb-6">
                  Seu agendamento foi registrado com sucesso no nosso sistema. Nossa equipe entrará em contato 
                  em até 2 horas úteis para confirmar seu horário.
                </p>
                <div className="bg-white p-4 rounded-lg mb-6">
                  <h3 className="font-semibold mb-2">Resumo do Agendamento:</h3>
                  <div className="text-left space-y-1 text-sm">
                    <p><strong>Nome:</strong> {formData.nome}</p>
                    <p><strong>Serviço:</strong> {formData.servico}</p>
                    <p><strong>Data:</strong> {formData.data}</p>
                    <p><strong>Horário:</strong> {formData.horario}</p>
                    <p><strong>Telefone:</strong> {formData.telefone}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  <Button onClick={() => setIsSubmitted(false)}>
                    Fazer Novo Agendamento
                  </Button>
                  <Button onClick={() => navigate('/dashboard')} variant="outline">
                    Acessar Dashboard
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Agendamento Online</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Agende seu atendimento de forma rápida e prática. Escolha o melhor 
            horário para você e evite filas.
          </p>
          <div className="mt-4">
            <Button onClick={() => navigate('/dashboard')} variant="outline">
              Acessar Dashboard
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Formulário */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-6 h-6 mr-2 text-primary" />
                  Dados do Agendamento
                </CardTitle>
                <CardDescription>
                  Preencha todos os campos para realizar seu agendamento
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Dados Pessoais */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center">
                      <User className="w-5 h-5 mr-2 text-primary" />
                      Dados Pessoais
                    </h3>
                    
                    <div>
                      <Label htmlFor="nome">Nome Completo</Label>
                      <Input
                        id="nome"
                        type="text"
                        value={formData.nome}
                        onChange={(e) => handleInputChange('nome', e.target.value)}
                        required
                        placeholder="Digite seu nome completo"
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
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
                    </div>
                  </div>

                  {/* Serviço */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center">
                      <FileText className="w-5 h-5 mr-2 text-primary" />
                      Serviço Desejado
                    </h3>
                    
                    <div>
                      <Label htmlFor="servico">Tipo de Serviço</Label>
                      <Select value={formData.servico} onValueChange={(value) => handleInputChange('servico', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione o serviço" />
                        </SelectTrigger>
                        <SelectContent>
                          {servicos.map((servico) => (
                            <SelectItem key={servico} value={servico}>
                              {servico}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Data e Horário */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center">
                      <Clock className="w-5 h-5 mr-2 text-primary" />
                      Data e Horário
                    </h3>
                    
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="data">Data Preferida</Label>
                        <Input
                          id="data"
                          type="date"
                          value={formData.data}
                          onChange={(e) => handleInputChange('data', e.target.value)}
                          required
                          min={new Date().toISOString().split('T')[0]}
                        />
                      </div>
                      <div>
                        <Label htmlFor="horario">Horário Preferido</Label>
                        <Select value={formData.horario} onValueChange={(value) => handleInputChange('horario', value)}>
                          <SelectTrigger>
                            <SelectValue placeholder="Selecione o horário" />
                          </SelectTrigger>
                          <SelectContent>
                            {horarios.map((horario) => (
                              <SelectItem key={horario} value={horario}>
                                {horario}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  {/* Observações */}
                  <div>
                    <Label htmlFor="observacoes">Observações</Label>
                    <Textarea
                      id="observacoes"
                      value={formData.observacoes}
                      onChange={(e) => handleInputChange('observacoes', e.target.value)}
                      placeholder="Informações adicionais sobre seu atendimento"
                      className="min-h-20"
                    />
                  </div>

                  <Button type="submit" className="w-full" size="lg" disabled={isLoading}>
                    {isLoading ? 'Processando...' : 'Agendar Atendimento'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Informações */}
          <div className="space-y-6">
            {/* Instruções */}
            <Card>
              <CardHeader>
                <CardTitle className="text-primary">Como Funciona</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">1</div>
                  <div>
                    <h4 className="font-medium">Preencha o formulário</h4>
                    <p className="text-sm text-gray-600">Informe seus dados e o serviço desejado</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">2</div>
                  <div>
                    <h4 className="font-medium">Aguarde confirmação</h4>
                    <p className="text-sm text-gray-600">Entraremos em contato em até 2 horas úteis</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-6 h-6 bg-primary text-white rounded-full flex items-center justify-center text-sm font-bold">3</div>
                  <div>
                    <h4 className="font-medium">Compareça no horário</h4>
                    <p className="text-sm text-gray-600">Traga os documentos necessários</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contatos */}
            <Card className="bg-primary/5">
              <CardHeader>
                <CardTitle className="text-primary">Contatos</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">(61) 3026-7676</p>
                    <p className="text-sm text-gray-600">Segunda a Sexta, 8h às 17h</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-medium">contato@4oficiodenotas.com.br</p>
                    <p className="text-sm text-gray-600">Respondemos em até 24h</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Documentos */}
            <Card className="bg-secondary/10">
              <CardHeader>
                <CardTitle className="text-secondary">Importante</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-700 mb-3">
                  Lembre-se de trazer todos os documentos necessários para o seu atendimento:
                </p>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Documentos originais com RG e CPF</li>
                  <li>• Documentos específicos do serviço solicitado</li>
                  <li>• Comprovante de residência (se necessário)</li>
                </ul>
                <p className="text-sm text-gray-700 mt-3">
                  Em caso de dúvidas sobre a documentação, entre em contato conosco.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Agendamento;