'use server';

import { DenunciaRepository } from '@/repositories/denuncia.repository';

export async function trackDenunciaAction(protocolo: string) {
  try {
    if (!protocolo || typeof protocolo !== 'string') {
      return { success: false, error: 'Protocolo inválido.' };
    }

    const repository = new DenunciaRepository();
    const data = await repository.buscarPorProtocolo(protocolo.trim());

    if (!data) {
      return { success: false, error: 'Protocolo não encontrado.' };
    }

    const historicoFiltrado = data.historico.map(({ id, denunciaId, status, mensagem, criadoEm, criadoPor }) => ({
      id,
      denunciaId,
      status,
      mensagem,
      criadoEm,
      criadoPor,
    }));

    return {
      success: true,
      denuncia: {
        protocolo: data.denuncia.protocolo,
        status: data.denuncia.status,
        criadoEm: data.denuncia.criadoEm,
        atualizadoEm: data.denuncia.atualizadoEm,
        tipo: data.denuncia.tipo,
      },
      historico: historicoFiltrado,
    };
  } catch (error) {
    console.error('[TRACK_DENUNCIA_ACTION_ERROR]', error);
    return { success: false, error: 'Erro ao buscar o protocolo informado.' };
  }
}