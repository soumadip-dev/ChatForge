import path from 'node:path';
import { fileURLToPath } from 'node:url';
import swaggerJsdoc from 'swagger-jsdoc';
import type { SwaggerUiOptions } from 'swagger-ui-express';

import { ALLOWED_MODELS } from '../constants/model.constant';
import { env } from './env.config';

const currentDir = path.dirname(fileURLToPath(import.meta.url));

// Swagger glob requires forward slashes on Windows
const routesGlob = path.resolve(currentDir, '../routes/*.ts').replace(/\\/g, '/');

const swaggerDefinition: swaggerJsdoc.OAS3Definition = {
  openapi: '3.0.3',

  info: {
    title: 'ChatForge API',
    version: '1.0.0',
    description: 'API documentation for ChatForge.',
  },

  servers: [
    {
      url: `http://localhost:${env.PORT}`,
      description: 'Local development server',
    },
  ],

  tags: [
    { name: 'Health', description: 'Health check' },
    { name: 'Auth', description: 'Authentication and user management' },
    { name: 'Chat', description: 'Chat management' },
    { name: 'Message', description: 'Chat messages and AI responses' },
  ],

  components: {
    securitySchemes: {
      cookieAuth: {
        type: 'apiKey',
        in: 'cookie',
        name: 'accessToken',
      },
    },

    schemas: {
      AllowedModel: {
        type: 'string',
        enum: [...ALLOWED_MODELS],
        example: ALLOWED_MODELS[0],
        description: 'Supported AI model identifier',
      },

      RegisterRequest: {
        type: 'object',
        required: ['name', 'age', 'email', 'password'],
        properties: {
          name: {
            type: 'string',
            minLength: 2,
            maxLength: 255,
            example: 'Jane Doe',
          },
          age: {
            type: 'integer',
            minimum: 0,
            maximum: 150,
            example: 25,
          },
          email: {
            type: 'string',
            format: 'email',
            maxLength: 255,
            example: 'jane@example.com',
          },
          password: {
            type: 'string',
            minLength: 8,
            maxLength: 30,
            example: 'StrongPass1!',
          },
        },
      },

      LoginRequest: {
        type: 'object',
        required: ['email', 'password'],
        properties: {
          email: {
            type: 'string',
            format: 'email',
            maxLength: 255,
            example: 'jane@example.com',
          },
          password: {
            type: 'string',
            minLength: 8,
            maxLength: 30,
            example: 'StrongPass1!',
          },
        },
      },

      CreateChatRequest: {
        type: 'object',
        required: ['model'],
        properties: {
          model: {
            $ref: '#/components/schemas/AllowedModel',
          },
        },
      },

      SendNewChatMessageRequest: {
        type: 'object',
        required: ['content', 'model'],
        properties: {
          content: {
            type: 'string',
            minLength: 1,
            example: 'Explain how async/await works.',
          },
          model: {
            $ref: '#/components/schemas/AllowedModel',
          },
        },
      },

      SendExistingChatMessageRequest: {
        type: 'object',
        required: ['content'],
        properties: {
          content: {
            type: 'string',
            minLength: 1,
            example: 'Can you give a short example?',
          },
          model: {
            $ref: '#/components/schemas/AllowedModel',
          },
        },
      },
    },
  },
};

export const swaggerSpec = swaggerJsdoc({
  definition: swaggerDefinition,
  apis: [routesGlob],
});

export const swaggerUiOptions: SwaggerUiOptions = {
  customSiteTitle: 'ChatForge API Docs',

  swaggerOptions: {
    persistAuthorization: true,
    displayRequestDuration: true,
    tryItOutEnabled: true,
    withCredentials: true,
  },
};
