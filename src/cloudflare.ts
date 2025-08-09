import { handle } from 'hono/cloudflare-pages';
import app from './handlers/api-data-gateway';

export const onRequest = handle(app);