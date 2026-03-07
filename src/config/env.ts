import 'dotenv/config';
import { z } from 'zod';

const envSchema = z.object({
  PORT: z.string().default('3001'),
  WORLD_APP_ID: z.string(),
  WORLD_RP_ID: z.string(),
  RP_SIGNING_KEY: z.string(),
  TWILIO_ACCOUNT_SID: z.string().optional().default('mock_sid'),
  TWILIO_AUTH_TOKEN: z.string().optional().default('mock_token'),
  ANTHROPIC_API_KEY: z.string().optional().default('mock_claude_key'),
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error('❌ Invalid environment variables:', parsed.error.format());
  process.exit(1);
}

export const env = parsed.data;
