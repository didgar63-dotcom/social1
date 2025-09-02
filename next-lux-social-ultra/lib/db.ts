/**
 * Drizzle + Vercel Postgres connection stub.
 * In production:
 *  - set process.env.DATABASE_URL in Vercel
 *  - run migrations (drizzle-kit or your preferred tool)
 */
import { drizzle } from 'drizzle-orm/vercel-postgres'
import { sql } from '@vercel/postgres'

export const db = drizzle(sql)
