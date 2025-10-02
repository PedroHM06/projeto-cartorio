import { supabase } from '@/integrations/supabase/client';
import { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';

export type Agendamento = Tables<'agendamentos'>;
export type AgendamentoInsert = TablesInsert<'agendamentos'>;
export type AgendamentoUpdate = TablesUpdate<'agendamentos'>;

export const agendamentoService = {
  async criarAgendamento(dados: Omit<AgendamentoInsert, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('agendamentos')
      .insert(dados)
      .select()
      .single();
    
    return { data, error };
  },

  async listarAgendamentos() {
    const { data, error } = await supabase
      .from('agendamentos')
      .select(`
        *,
        responsavel:profiles(nome)
      `)
      .order('created_at', { ascending: false });
    
    return { data, error };
  },

  async atualizarAgendamento(id: string, dados: AgendamentoUpdate) {
    const { data, error } = await supabase
      .from('agendamentos')
      .update(dados)
      .eq('id', id)
      .select()
      .single();
    
    return { data, error };
  },

  async buscarPorStatus(status: string) {
    const { data, error } = await supabase
      .from('agendamentos')
      .select(`
        *,
        responsavel:profiles(nome)
      `)
      .eq('status', status)
      .order('created_at', { ascending: false });
    
    return { data, error };
  }
};