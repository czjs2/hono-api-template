import { PrismaClient } from '@prisma/client';

// 声明一个全局变量来缓存 PrismaClient 实例
declare global {
  // eslint-disable-next-line no-var
  var prisma: PrismaClient | undefined;
}

let prisma: PrismaClient;

/**
 * 获取 PrismaClient 的单例。
 * 采用延迟初始化模式，只在第一次被需要时才创建实例。
 * 这对于优化 AWS Lambda 的冷启动至关重要，因为它避免了在初始化阶段就建立数据库连接。
 * @returns {PrismaClient} PrismaClient 的单例实例
 */
export const getPrismaClient = (): PrismaClient => {
  if (process.env.NODE_ENV === 'production') {
    if (!prisma) {
      prisma = new PrismaClient();
    }
    return prisma;
  } else {
    if (!global.prisma) {
      global.prisma = new PrismaClient();
    }
    return global.prisma;
  }
}; 

