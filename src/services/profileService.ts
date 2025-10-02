import { supabase } from '@/integrations/supabase/client';
import { Tables, TablesInsert, TablesUpdate } from '@/integrations/supabase/types';

export type Profile = Tables<'profiles'>;
export type ProfileInsert = TablesInsert<'profiles'>;
export type ProfileUpdate = TablesUpdate<'profiles'>;

export const profileService = {
  async listarFuncionarios() {
    console.log('👥 Buscando funcionários...');
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .order('nome', { ascending: true });
    
    console.log('👥 Resultado da busca de funcionários:', { data, error });
    return { data, error };
  },

  async criarProfile(dados: ProfileInsert) {
    console.log('👤 Criando profile...', dados);
    const { data, error } = await supabase
      .from('profiles')
      .insert(dados)
      .select()
      .single();
    
    console.log('👤 Resultado da criação do profile:', { data, error });
    return { data, error };
  },

  async atualizarProfile(id: string, dados: ProfileUpdate) {
    console.log('✏️ Atualizando profile...', id, dados);
    const { data, error } = await supabase
      .from('profiles')
      .update(dados)
      .eq('id', id)
      .select()
      .single();
    
    console.log('✏️ Resultado da atualização do profile:', { data, error });
    return { data, error };
  }
};