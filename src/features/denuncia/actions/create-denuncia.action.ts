'use server';

import { denunciaSchema, DenunciaInput } from '@/schemas/denuncia.schema';
import { DenunciaRepository } from '@/repositories/denuncia.repository';

export async function createDenunciaAction(input: DenunciaInput) {
  try {
    const result = denunciaSchema.safeParse(input);
    if (!result.success) {
      return { success: false, error: 'Dados de formulário inválidos ou violados.' };
    }

    const { anonima, nome, email, telefone, tipo, local, dataOcorrido, pessoasEnvolvidas, descricao, anexos } = result.data;

    const repository = new DenunciaRepository();
    const protocolo = await repository.criar({
      anonima,
      tipo,
      local,
      dataOcorrido,
      pessoasEnvolvidas: pessoasEnvolvidas || '',
      descricao,
      anexos,
      denunciante: anonima ? null : { nome: nome || '', email: email || '', telefone },
    });

    return { success: true, protocolo };
  } catch (error) {
    console.error('[CREATE_DENUNCIA_ACTION_ERROR]', error);
    return { success: false, error: 'Ocorreu um erro interno ao processar sua denúncia.' };
  }
}