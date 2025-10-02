-- Atualizar política para permitir inserção de agendamentos por qualquer usuário
DROP POLICY IF EXISTS "Usuários autenticados podem inserir agendamentos" ON agendamentos;

CREATE POLICY "Permitir inserção de agendamentos" 
ON agendamentos 
FOR INSERT 
WITH CHECK (true);

-- Permitir que qualquer pessoa veja agendamentos (para o sistema funcionar)
DROP POLICY IF EXISTS "Usuários autenticados podem ver agendamentos" ON agendamentos;

CREATE POLICY "Permitir visualização de agendamentos" 
ON agendamentos 
FOR SELECT 
USING (true);

-- Permitir que qualquer pessoa atualize agendamentos (para funcionários)
DROP POLICY IF EXISTS "Usuários autenticados podem atualizar agendamentos" ON agendamentos;

CREATE POLICY "Permitir atualização de agendamentos" 
ON agendamentos 
FOR UPDATE 
USING (true);