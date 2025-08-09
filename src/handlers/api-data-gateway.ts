import { OpenAPIHono } from '@hono/zod-openapi';
import { swaggerUI } from '@hono/swagger-ui';
import { logger } from 'hono/logger';

// Middleware
import { errorHandler } from '@/middlewares/error.middleware';
import { setUpLambda } from '@/middlewares/lambda.middleware';

// Routes
import healthRouter from '@/routes/health.route';

// Types
import { PublicEndpointBindings } from '@/types'; // Using a broad type for now
import { ApiResponse } from '@/utils/api.util';

const app = new OpenAPIHono<{ Bindings: PublicEndpointBindings }>();

// ** Middleware **
app.use('*', logger());
app.use('*', setUpLambda);

// ** Routes **
// Public routes
app.get('/', c => ApiResponse.create(c, 'SIP OKX Integration API 🛠️ (Powered by Hono 🔥 x Serverless 🚀)'));
app.route('/health', healthRouter);

// Private routes (prefixed with /api)
// --- 需要的加这里

// --- OpenAPI Documentation (Staging/Local Only) ---
const stage = process.env.STAGE;
if (stage === 'local' || stage === 'staging') {
  // Serve OpenAPI JSON
  app.get('/api/doc/openapi.json', c => {
    const spec = app.getOpenAPIDocument({
      openapi: '3.1.0',
      info: {
        title: 'SIP OKX Integration API',
        version: '1.0.0',
      },
    });
    return c.json(spec);
  });
  
  // Serve Swagger UI
  app.get('/api/doc', swaggerUI({ url: '/api/doc/openapi.json' }));
}

// ** Error handler **
app.onError(errorHandler);

export const handler = app;