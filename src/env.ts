import { z } from 'zod'

const envSchema = z.object({
  NODE_ENV: z
    .enum(['development', 'production', 'test'])
    .default('development'),

  PORT: z.coerce.number().default(3333),

  ALLOWED_ORIGINS: z
    .string()
    .min(1)
    .transform(origins => origins.split(',').map(origin => origin.trim())),

  LOG_LEVEL: z
    .enum(['fatal', 'error', 'warn', 'info', 'debug', 'trace', 'silent'])
    .default('info'),

  GATEWAY_TOKEN: z.string().min(16),

  UPSTREAM_URL: z.url(),
})

export const env = envSchema.parse(process.env)
