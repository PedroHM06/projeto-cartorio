import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { agendamentoService, type Agendamento } from '@/services/agendamentoService';
import { profileService, type Profile } from '@/services/profileService';
import { notificationService } from '@/services/notificationService';
import { User, Calendar, Clock, Phone, Mail, FileText } from 'lucide-react';

const statusConfig = {
  pendente: { label: 'Pendente', color: 'bg-yellow-100 text-yellow-800' },
  em_andamento: { label: 'Em Andamento', color: 'bg-blue-100 text-blue-800' },
  finalizado: { label: 'Finalizado', color: 'bg-green-100 text-green-800' },
  cancelado: { label: 'Cancelado', color: 'bg-red-100 text-red-800' }
};

interface AgendamentoWithResponsavel extends Agendamento {
  responsavel?: { nome: string } | null;
}

const KanbanBoard = () => {
  const [agendamentos, setAgendamentos] = useState<AgendamentoWithResponsavel[]>([]);
  const [funcionarios, setFuncionarios] = useState<Profile[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  const carregarDados = async () => {
    console.log('🔄 Carregando dados dos agendamentos...');
    try {
      const [agendamentosResult, funcionariosResult] = await Promise.all([
        agendamentoService.listarAgendamentos(),
        profileService.listarFuncionarios()
      ]);

      console.log('📊 Resultado agendamentos:', agendamentosResult);
      console.log('👥 Resultado funcionários:', funcionariosResult);

      if (agendamentosResult.error) {
        console.error('❌ Erro ao carregar agendamentos:', agendamentosResult.error);
        toast({
          title: "Erro",
          description: "Erro ao carregar agendamentos",
          variant: "destructive",
        });
      } else {
        console.log('✅ Agendamentos carregados:', agendamentosResult.data?.length || 0);
        // Transformar os dados para garantir tipagem correta
        const agendamentosLimpos = (agendamentosResult.data || []).map(agendamento => {
          console.log('🔍 Processando agendamento:', agendamento.id, agendamento.responsavel);
          
          const responsavel = agendamento.responsavel;
          let responsavelProcessado = null;
          
          // Verificar se responsável é válido e tem nome
          if (responsavel && 
              typeof responsavel === 'object' && 
              'nome' in responsavel &&
              typeof responsavel.nome === 'string') {
            responsavelProcessado = { nome: responsavel.nome };
          }
          
          return {
            ...agendamento,
            responsavel: responsavelProcessado
          };
        });
        
        console.log('📋 Agendamentos processados:', agendamentosLimpos);
        setAgendamentos(agendamentosLimpos);
      }

      if (funcionariosResult.error) {
        console.error('❌ Erro ao carregar funcionários:', funcionariosResult.error);
      } else {
        console.log('✅ Funcionários carregados:', funcionariosResult.data?.length || 0);
        setFuncionarios(funcionariosResult.data || []);
      }
    } catch (error) {
      console.error('💥 Erro geral ao carregar dados:', error);
      toast({
        title: "Erro",
        description: "Erro ao carregar dados",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregarDados();
  }, []);

  const atualizarStatus = async (agendamentoId: string, novoStatus: string) => {
    const agendamento = agendamentos.find(a => a.id === agendamentoId);
    if (!agendamento) return;

    const statusAnterior = agendamento.status;
    console.log(`🔄 Atualizando status de ${statusAnterior} para ${novoStatus}`);

    try {
      const { error } = await agendamentoService.atualizarAgendamento(agendamentoId, {
        status: novoStatus
      });

      if (error) {
        console.error('❌ Erro ao atualizar status:', error);
        toast({
          title: "Erro",
          description: "Erro ao atualizar status",
          variant: "destructive",
        });
        return;
      }

      // Atualizar estado local
      setAgendamentos(prev => 
        prev.map(a => 
          a.id === agendamentoId 
            ? { ...a, status: novoStatus }
            : a
        )
      );

      // Enviar notificação - usando verificação segura para responsável
      // Se responsável for null, usar o email padrão
      const emailResponsavel = agendamento.responsavel?.nome || 'phelipeafonso.freitas@gmail.com';
      
      await notificationService.enviarNotificacaoMudancaStatus(
        {
          nome: agendamento.nome,
          telefone: agendamento.telefone,
          email: agendamento.email,
          servico: agendamento.servico,
          data: agendamento.data,
          horario: agendamento.horario,
          observacoes: agendamento.observacoes || '',
          responsavel: emailResponsavel
        },
        statusAnterior,
        novoStatus
      );

      toast({
        title: "Status atualizado!",
        description: `Agendamento movido para "${statusConfig[novoStatus as keyof typeof statusConfig].label}"`,
      });
    } catch (error) {
      console.error('💥 Erro ao atualizar status:', error);
      toast({
        title: "Erro",
        description: "Erro ao atualizar status",
        variant: "destructive",
      });
    }
  };

  const atribuirResponsavel = async (agendamentoId: string, responsavelId: string | null) => {
    console.log(`👤 Atribuindo responsável ${responsavelId} ao agendamento ${agendamentoId}`);
    try {
      const { error } = await agendamentoService.atualizarAgendamento(agendamentoId, {
        responsavel_id: responsavelId
      });

      if (error) {
        console.error('❌ Erro ao atribuir responsável:', error);
        toast({
          title: "Erro",
          description: "Erro ao atribuir responsável",
          variant: "destructive",
        });
        return;
      }

      // Recarregar dados para atualizar a interface
      await carregarDados();

      const funcionario = funcionarios.find(f => f.id === responsavelId);
      toast({
        title: "Responsável atribuído!",
        description: `Agendamento atribuído para ${funcionario?.nome || 'Ninguém'}`,
      });
    } catch (error) {
      console.error('💥 Erro ao atribuir responsável:', error);
      toast({
        title: "Erro",
        description: "Erro ao atribuir responsável",
        variant: "destructive",
      });
    }
  };

  const agruparPorStatus = () => {
    const grupos = Object.keys(statusConfig).reduce((acc, status) => {
      acc[status] = agendamentos.filter(a => a.status === status);
      return acc;
    }, {} as Record<string, AgendamentoWithResponsavel[]>);
    
    console.log('📊 Agendamentos agrupados por status:', grupos);
    return grupos;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-2"></div>
          <p>Carregando agendamentos...</p>
        </div>
      </div>
    );
  }

  const agendamentosPorStatus = agruparPorStatus();

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Quadro de Agendamentos</h2>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-600">
            Total: {agendamentos.length} agendamentos
          </span>
          <Button onClick={carregarDados} variant="outline">
            Atualizar
          </Button>
        </div>
      </div>

      {agendamentos.length === 0 ? (
        <Card className="p-8">
          <div className="text-center">
            <Calendar className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Nenhum agendamento encontrado
            </h3>
            <p className="text-gray-600">
              Não há agendamentos cadastrados no sistema. Verifique se há dados na base ou se você tem as permissões adequadas.
            </p>
            <div className="mt-4">
              <Button onClick={carregarDados} variant="outline">
                Recarregar dados
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {Object.entries(statusConfig).map(([status, config]) => (
            <div key={status} className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-lg">{config.label}</h3>
                <Badge variant="secondary" className={config.color}>
                  {agendamentosPorStatus[status]?.length || 0}
                </Badge>
              </div>

              <div className="space-y-3 min-h-[400px] bg-gray-50 p-3 rounded-lg">
                {agendamentosPorStatus[status]?.map((agendamento) => (
                  <Card key={agendamento.id} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardHeader className="pb-2">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-sm font-medium">
                          {agendamento.nome}
                        </CardTitle>
                        <Badge className={config.color}>
                          {config.label}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center">
                          <FileText className="w-4 h-4 mr-2" />
                          {agendamento.servico}
                        </div>
                        <div className="flex items-center">
                          <Calendar className="w-4 h-4 mr-2" />
                          {agendamento.data}
                        </div>
                        <div className="flex items-center">
                          <Clock className="w-4 h-4 mr-2" />
                          {agendamento.horario}
                        </div>
                        <div className="flex items-center">
                          <Phone className="w-4 h-4 mr-2" />
                          {agendamento.telefone}
                        </div>
                        <div className="flex items-center">
                          <Mail className="w-4 h-4 mr-2" />
                          {agendamento.email}
                        </div>
                      </div>

                      {agendamento.observacoes && (
                        <div className="text-xs text-gray-500 bg-gray-100 p-2 rounded">
                          {agendamento.observacoes}
                        </div>
                      )}

                      <div className="space-y-2">
                        <div className="flex items-center text-sm">
                          <User className="w-4 h-4 mr-2" />
                          <span className="text-gray-600">Responsável:</span>
                        </div>
                        <Select
                          value={agendamento.responsavel_id || ''}
                          onValueChange={(value) => atribuirResponsavel(agendamento.id, value || null)}
                        >
                          <SelectTrigger className="h-8 text-xs">
                            <SelectValue placeholder="Selecionar funcionário" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="">Não atribuído</SelectItem>
                            {funcionarios.map((funcionario) => (
                              <SelectItem key={funcionario.id} value={funcionario.id}>
                                {funcionario.nome}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <span className="text-sm text-gray-600">Alterar status:</span>
                        <Select
                          value={agendamento.status}
                          onValueChange={(value) => atualizarStatus(agendamento.id, value)}
                        >
                          <SelectTrigger className="h-8 text-xs">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {Object.entries(statusConfig).map(([status, config]) => (
                              <SelectItem key={status} value={status}>
                                {config.label}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default KanbanBoard;