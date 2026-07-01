import { prisma } from '@/lib/prisma';
import { Denuncia, StatusDenuncia } from '@/types';
import crypto from 'crypto';

export class DenunciaRepository {
  
  private gerarProtocolo(): string {
    const ano = new Date().getFullYear();
    const bytes = crypto.randomBytes(3).toString('hex').toUpperCase();
    return `UVX-${ano}-${bytes}`;
  }

  async criar(data: Omit<Denuncia, 'id' | 'protocolo' | 'status' | 'criadoEm' | 'atualizadoEm'>): Promise<string> {
    const protocolo = this.gerarProtocolo();

    await prisma.$transaction(async (tx) => {
      const novaDenuncia = await tx.denuncia.create({
        data: {
          protocolo,
          anonima: data.anonima,
          nome: data.denunciante?.nome,
          email: data.denunciante?.email,
          telefone: data.denunciante?.telefone,
          tipo: data.tipo,
          local: data.local,
          dataOcorrido: data.dataOcorrido,
          pessoasEnvolvidas: data.pessoasEnvolvidas,
          descricao: data.descricao,
          anexos: data.anexos,
          status: 'RECEBIDA',
        },
      });

      await tx.historico.create({
        data: {
          denunciaId: novaDenuncia.id,
          status: 'RECEBIDA',
          mensagem: 'Denúncia registrada com sucesso no sistema da Univértix.',
          criadoPor: 'SISTEMA',
        },
      });
    });

    return protocolo;
  }

  async buscarPorProtocolo(protocolo: string): Promise<any | null> {
    const denunciaRecord = await prisma.denuncia.findUnique({
      where: { protocolo },
      include: {
        historico: {
          orderBy: { criadoEm: 'asc' },
        },
      },
    });

    if (!denunciaRecord) return null;

    return {
      ...denunciaRecord,
      criadoEm: denunciaRecord.criadoEm.toISOString(),
      atualizadoEm: denunciaRecord.atualizadoEm.toISOString(),
      historico: denunciaRecord.historico.map((h) => ({
        ...h,
        criadoEm: h.criadoEm.toISOString(),
      })),
    };
  }

  async buscarPorId(id: string): Promise<any | null> {
    const denunciaRecord = await prisma.denuncia.findUnique({
      where: { id },
      include: {
        historico: {
          orderBy: { criadoEm: 'asc' },
        },
      },
    });

    if (!denunciaRecord) return null;

    return {
      ...denunciaRecord,
      criadoEm: denunciaRecord.criadoEm.toISOString(),
      atualizadoEm: denunciaRecord.atualizadoEm.toISOString(),
      historico: denunciaRecord.historico.map((h) => ({
        ...h,
        criadoEm: h.criadoEm.toISOString(),
      })),
    };
  }

  async listarTodas(): Promise<any[]> {
    const records = await prisma.denuncia.findMany({
      orderBy: { criadoEm: 'desc' },
    });

    return records.map((record) => ({
      ...record,
      criadoEm: record.criadoEm.toISOString(),
      atualizadoEm: record.atualizadoEm.toISOString(),
    }));
  }

  async atualizarStatus(id: string, novoStatus: StatusDenuncia, mensagemPublica: string, observacaoInterna?: string, autor: string = 'ADMIN'): Promise<void> {
    await prisma.$transaction(async (tx) => {
      await tx.denuncia.update({
        where: { id },
        data: { status: novoStatus },
      });

      await tx.historico.create({
        data: {
          denunciaId: id,
          status: novoStatus,
          mensagem: mensagemPublica,
          observacaoInterna,
          criadoPor: autor,
        },
      });
    });
  }
}