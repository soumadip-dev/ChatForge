import { Router } from 'express';

import { getMessages, sendMessage } from '../controllers/message.controller';
import { tokenLimitMiddleware } from '../middlewares/token-limit.middleware';

export const messageRouter = Router();

/**
 * @openapi
 * /api/message/{id}:
 *   get:
 *     tags: [Message]
 *     summary: Get messages for a chat
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Messages fetched successfully
 *       404:
 *         description: Chat not found
 */
messageRouter.get('/:id', getMessages);

/**
 * @openapi
 * /api/message:
 *   post:
 *     tags: [Message]
 *     summary: Start a new chat and send a message
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SendNewChatMessageRequest'
 *     responses:
 *       201:
 *         description: Message sent successfully
 *       400:
 *         description: Invalid request
 *       429:
 *         description: Token limit reached
 */
messageRouter.post('/', tokenLimitMiddleware, sendMessage);

/**
 * @openapi
 * /api/message/{id}:
 *   post:
 *     tags: [Message]
 *     summary: Send a message to an existing chat
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/SendExistingChatMessageRequest'
 *     responses:
 *       201:
 *         description: Message sent successfully
 *       400:
 *         description: Invalid request
 *       404:
 *         description: Chat not found
 *       429:
 *         description: Token limit reached
 */
messageRouter.post('/:id', tokenLimitMiddleware, sendMessage);
