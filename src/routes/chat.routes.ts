import { Router } from 'express';

import {
  createChat,
  deleteChat,
  getChatById,
  getRecentChats,
} from '../controllers/chat.controller';

export const chatRouter = Router();

/**
 * @openapi
 * /api/chat/recentchats:
 *   get:
 *     tags: [Chat]
 *     summary: Get recent chats (top 20)
 *     responses:
 *       200:
 *         description: Recent chats fetched successfully
 */
chatRouter.get('/recentchats', getRecentChats);

/**
 * @openapi
 * /api/chat/createchat:
 *   post:
 *     tags: [Chat]
 *     summary: Create a new chat
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/CreateChatRequest'
 *     responses:
 *       201:
 *         description: Chat created successfully
 *       400:
 *         description: Invalid model
 */
chatRouter.post('/createchat', createChat);

/**
 * @openapi
 * /api/chat/{id}:
 *   get:
 *     tags: [Chat]
 *     summary: Get a single chat by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Chat fetched successfully
 *       404:
 *         description: Chat not found
 */
chatRouter.get('/:id', getChatById);

/**
 * @openapi
 * /api/chat/{id}:
 *   delete:
 *     tags: [Chat]
 *     summary: Delete a chat by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Chat deleted successfully
 *       404:
 *         description: Chat not found
 */
chatRouter.delete('/:id', deleteChat);
