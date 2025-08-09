import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';
import { checkDatabaseHealth } from '@/services/health.service';

const healthRouter = new OpenAPIHono();

// 定义 OpenAPI 路由
const healthCheckRoute = createRoute({
  method: 'get',
  path: '/',
  summary: '服务健康检查',
  description: '检查服务及其依赖（如数据库）的运行状态。',
  tags: ['健康检查'],
  responses: {
    200: {
      description: '服务健康',
      content: {
        'application/json': {
          schema: z.object({
            status: z.literal('ok'),
            timestamp: z.string().datetime(),
            stage: z.string(),
            services: z.object({
              database: z.object({
                status: z.literal('ok'),
              }),
            }),
          }),
        },
      },
    },
    503: {
      description: '服务不可用或部分降级',
      content: {
        'application/json': {
          schema: z.object({
            status: z.literal('degraded'),
            timestamp: z.string().datetime(),
            stage: z.string(),
            services: z.object({
              database: z.object({
                status: z.union([z.literal('ok'), z.literal('error')]),
              }),
            }),
          }),
        },
      },
    },
  },
});

// 使用 OpenAPI 路由
healthRouter.openapi(healthCheckRoute, async (c) => {
  const stage = process.env.STAGE || 'local';
  const dbStatus = await checkDatabaseHealth();

  if (dbStatus === 'error') {
    const errorStatus = {
      status: 'degraded',
      timestamp: new Date().toISOString(),
      stage,
      services: {
        database: {
          status: dbStatus,
        },
      },
    } as const;
    return c.json(errorStatus, 503);
  }

  const successStatus = {
    status: 'ok',
    timestamp: new Date().toISOString(),
    stage,
    services: {
      database: {
        status: dbStatus,
      },
    },
  } as const;

  return c.json(successStatus, 200);
});

export default healthRouter; 