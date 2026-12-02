import { Router } from 'express';

import { login, logout, register, profile, deleteAccount } from '../controllers/auth.controller';

import { authenticateToken } from '../middlewares/token-auth.middleware';
import { authenticateUser } from '../middlewares/user-auth.middleware';
import { unauthenticatedRateLimiterMiddleware } from '../middlewares/unauth-rate-limiter.middleware';
import { authenticatedRateLimiterMiddleware } from '../middlewares/auth-rate-limiter.middleware';
import { validate } from '../middlewares/validate.middleware';

import { loginSchema, registerSchema } from '../validators/auth.validator';

export const authRouter = Router();

/**
 * @openapi
 * /api/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Register a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RegisterRequest'
 *     responses:
 *       201:
 *         description: User registered successfully
 *       400:
 *         description: Validation error
 */
authRouter.post(
  '/register',
  unauthenticatedRateLimiterMiddleware,
  validate(registerSchema),
  register
);

/**
 * @openapi
 * /api/auth/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login successful
 *       400:
 *         description: Validation error
 */
authRouter.post('/login', unauthenticatedRateLimiterMiddleware, validate(loginSchema), login);

/**
 * @openapi
 * /api/auth/logout:
 *   post:
 *     tags: [Auth]
 *     summary: Logout user
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Logout successful
 *       401:
 *         description: Unauthorized
 */
authRouter.post('/logout', authenticateToken, authenticatedRateLimiterMiddleware, logout);

/**
 * @openapi
 * /api/auth/profile:
 *   get:
 *     tags: [Auth]
 *     summary: Get current user profile
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Profile fetched successfully
 *       401:
 *         description: Unauthorized
 */
authRouter.get(
  '/profile',
  authenticateToken,
  authenticatedRateLimiterMiddleware,
  authenticateUser,
  profile
);

/**
 * @openapi
 * /api/auth/delete:
 *   delete:
 *     tags: [Auth]
 *     summary: Delete user account
 *     security:
 *       - cookieAuth: []
 *     responses:
 *       200:
 *         description: Account deleted successfully
 *       401:
 *         description: Unauthorized
 */
authRouter.delete(
  '/delete',
  authenticateToken,
  authenticatedRateLimiterMiddleware,
  authenticateUser,
  deleteAccount
);
