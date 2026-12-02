import { Router } from 'express';

export const healthRouter = Router();

/**
 * @openapi
 * /api:
 *   get:
 *     tags: [Health]
 *     summary: Check API health
 *     responses:
 *       200:
 *         description: Server is healthy and running
 */
healthRouter.get('/', (_req, res) => {
  return res.status(200).json({ success: true, message: 'Server is healthy and running 💚' });
});
