interface AgendamentoData {
  nome: string;
  telefone: string;
  email: string;
  servico: string;
  data: string;
  horario: string;
  observacoes: string;
}

export const enviarEmailAgendamento = async (dados: AgendamentoData) => {
  try {
    // Simulação do envio de e-mail (em produção seria implementado com uma API real)
    console.log('Enviando e-mail de agendamento para: phelipeafonso.freitas@gmail.com');
    console.log('Dados do agendamento:', dados);
    
    // Aqui seria implementada a lógica real de envio de e-mail
    // Por enquanto, vamos simular o envio
    const emailBody = `
      Novo Agendamento Recebido!
      
      Nome: ${dados.nome}
      Telefone: ${dados.telefone}
      E-mail: ${dados.email}
      Serviço: ${dados.servico}
      Data: ${dados.data}
      Horário: ${dados.horario}
      Observações: ${dados.observacoes || 'Nenhuma observação'}
      
      Enviado em: ${new Date().toLocaleString('pt-BR')}
    `;
    
    console.log('Conteúdo do e-mail:', emailBody);
    
    // Simular delay de envio
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return { success: true, message: 'E-mail enviado com sucesso!' };
  } catch (error) {
    console.error('Erro ao enviar e-mail:', error);
    return { success: false, message: 'Erro ao enviar e-mail' };
  }
};