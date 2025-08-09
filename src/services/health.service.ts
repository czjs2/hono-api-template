import { getPrismaClient } from '@/utils/prisma.client';

/**
 * @description 检查数据库的连接健康状况
 * @returns {Promise<'ok' | 'error'>} - 返回 'ok' 或 'error'
 */
export const checkDatabaseHealth = async (): Promise<'ok' | 'error'> => {
  try {
    // 使用共享的 prisma 实例，无需手动 connect/disconnect
    await getPrismaClient().$queryRaw`SELECT 1`;
    return 'ok';
  } catch (error) {
    console.error('Database health check failed:', error);
    return 'error';
  }
}; 