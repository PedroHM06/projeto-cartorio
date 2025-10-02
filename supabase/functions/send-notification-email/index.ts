import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface AgendamentoEmailRequest {
  nome: string;
  telefone: string;
  email: string;
  servico: string;
  data: string;
  horario: string;
  observacoes?: string;
  status?: string;
  responsavel?: string;
  tipo: 'novo_agendamento' | 'mudanca_status';
  statusAnterior?: string;
  novoStatus?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const dados: AgendamentoEmailRequest = await req.json();

    let emailContent = '';
    let subject = '';
    let toEmails = ['pedrohm06@gmail.com']; // Email padrão do cartório

    if (dados.tipo === 'novo_agendamento') {
      subject = '🆕 Novo Agendamento - 4º Ofício de Notas';
      emailContent = `
        <h1>🆕 NOVO AGENDAMENTO RECEBIDO!</h1>
        
        <h2>Dados do Cliente:</h2>
        <ul>
          <li><strong>👤 Nome:</strong> ${dados.nome}</li>
          <li><strong>📞 Telefone:</strong> ${dados.telefone}</li>
          <li><strong>📧 E-mail:</strong> ${dados.email}</li>
        </ul>
        
        <h2>Detalhes do Serviço:</h2>
        <ul>
          <li><strong>🏢 Serviço:</strong> ${dados.servico}</li>
          <li><strong>📅 Data:</strong> ${dados.data}</li>
          <li><strong>🕐 Horário:</strong> ${dados.horario}</li>
          <li><strong>📝 Observações:</strong> ${dados.observacoes || 'Nenhuma observação'}</li>
        </ul>
        
        <p><strong>Status:</strong> ${dados.status || 'Pendente'}</p>
        <p><strong>Responsável:</strong> ${dados.responsavel || 'Não atribuído'}</p>
        
        <p><em>📨 Enviado em: ${new Date().toLocaleString('pt-BR')}</em></p>
        
        <hr>
        <p>4º Ofício de Notas - Sistema de Agendamentos</p>
      `;
    } else if (dados.tipo === 'mudanca_status') {
      subject = '🔄 Status do Agendamento Alterado - 4º Ofício de Notas';
      emailContent = `
        <h1>🔄 STATUS DO AGENDAMENTO ALTERADO!</h1>
        
        <h2>Dados do Cliente:</h2>
        <ul>
          <li><strong>👤 Nome:</strong> ${dados.nome}</li>
          <li><strong>📞 Telefone:</strong> ${dados.telefone}</li>
          <li><strong>📧 E-mail:</strong> ${dados.email}</li>
        </ul>
        
        <h2>Detalhes do Serviço:</h2>
        <ul>
          <li><strong>🏢 Serviço:</strong> ${dados.servico}</li>
          <li><strong>📅 Data:</strong> ${dados.data}</li>
          <li><strong>🕐 Horário:</strong> ${dados.horario}</li>
        </ul>
        
        <h2>Alteração de Status:</h2>
        <ul>
          <li><strong>📊 Status anterior:</strong> ${dados.statusAnterior}</li>
          <li><strong>📊 Novo status:</strong> ${dados.novoStatus}</li>
          <li><strong>👨‍💼 Responsável:</strong> ${dados.responsavel || 'Não atribuído'}</li>
        </ul>
        
        <p><em>📨 Enviado em: ${new Date().toLocaleString('pt-BR')}</em></p>
        
        <hr>
        <p>4º Ofício de Notas - Sistema de Agendamentos</p>
      `;

      // Se o status for finalizado, também enviar para o cliente
      if (dados.novoStatus === 'finalizado') {
        toEmails.push(dados.email);
        
        // Enviar email específico para o cliente
        const clientEmailResponse = await resend.emails.send({
          from: "4º Ofício de Notas <onboarding@resend.dev>",
          to: [dados.email],
          subject: "✅ Seu Atendimento foi Finalizado!",
          html: `
            <h1>✅ SEU ATENDIMENTO FOI FINALIZADO!</h1>
            
            <p>Olá <strong>${dados.nome}</strong>,</p>
            
            <p>Seu agendamento para o serviço "<strong>${dados.servico}</strong>" foi finalizado com sucesso!</p>
            
            <h2>Detalhes do Atendimento:</h2>
            <ul>
              <li><strong>📅 Data:</strong> ${dados.data}</li>
              <li><strong>🕐 Horário:</strong> ${dados.horario}</li>
              <li><strong>🏢 Serviço:</strong> ${dados.servico}</li>
            </ul>
            
            <p>Obrigado por escolher nossos serviços!</p>
            
            <p>Atenciosamente,<br>
            <strong>4º Ofício de Notas</strong></p>
            
            <hr>
            <p><small>Este é um e-mail automático, não responda a esta mensagem.</small></p>
          `,
        });

        console.log("Email para cliente enviado:", clientEmailResponse);
      }
    }

    // Enviar email principal para o cartório
    const emailResponse = await resend.emails.send({
      from: "4º Ofício de Notas <onboarding@resend.dev>",
      to: ['phelipeafonso.freitas@gmail.com'],
      subject: subject,
      html: emailContent,
    });

    console.log("Email principal enviado:", emailResponse);

    return new Response(JSON.stringify({ 
      success: true, 
      message: 'Notificação enviada com sucesso!',
      emailId: emailResponse.data?.id 
    }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Erro ao enviar notificação:", error);
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);