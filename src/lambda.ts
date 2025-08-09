import { handle } from 'hono/aws-lambda';
import app from './handlers/api-data-gateway';

export const handler = handle(app);