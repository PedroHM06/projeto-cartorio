import { supabase } from '@/integrations/supabase/client';

interface AgendamentoData {
  nome: string;
  telefone: string;
  email: string;
  servico: string;
  data: string;
  horario: string;
  observacoes?: string;
  status?: string;
  responsavel?: string;
}

export const notificationService = {
  async enviarNotificacaoNovoAgendamento(dados: AgendamentoData) {
    try {
      console.log('📧 Enviando notificação de novo agendamento via Edge Function');
      
      const { data, error } = await supabase.functions.invoke('send-notification-email', {
        body: {
          ...dados,
          tipo: 'novo_agendamento'
        }
      });

      if (error) {
        console.error('Erro ao chamar Edge Function:', error);
        return { success: false, message: 'Erro ao enviar notificação via email' };
      }

      console.log('Resposta da Edge Function:', data);
      return data;
    } catch (error) {
      console.error('Erro ao enviar notificação:', error);
      return { success: false, message: 'Erro ao enviar notificação' };
    }
  },

  async enviarNotificacaoMudancaStatus(dados: AgendamentoData, statusAnterior: string, novoStatus: string) {
    try {
      console.log('📧 Enviando notificação de mudança de status via Edge Function');
      
      const { data, error } = await supabase.functions.invoke('send-notification-email', {
        body: {
          ...dados,
          tipo: 'mudanca_status',
          statusAnterior,
          novoStatus
        }
      });

      if (error) {
        console.error('Erro ao chamar Edge Function:', error);
        return { success: false, message: 'Erro ao enviar notificação via email' };
      }

      console.log('Resposta da Edge Function:', data);
      return data;
    } catch (error) {
      console.error('Erro ao enviar notificações:', error);
      return { success: false, message: 'Erro ao enviar notificações' };
    }
  }
};
