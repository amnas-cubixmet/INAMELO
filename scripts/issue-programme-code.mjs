import { createHash, randomBytes } from 'node:crypto';
import postgres from 'postgres';
import { z } from 'zod';

const account = z.uuid().parse(process.argv[2]);
const hours = process.argv[3] === undefined ? 12 : z.coerce.number().int().min(1).max(168).parse(process.argv[3]);
if (!process.env.DATABASE_URL) throw Error('DATABASE_URL is required.');
const sql = postgres(process.env.DATABASE_URL, { max: 1, connect_timeout: 4 });
try {
  const code = randomBytes(32).toString('base64url');
  const digest = createHash('sha256').update(code).digest('hex');
  const [issued] = await sql`
    INSERT INTO inamelo.programme_credentials (digest, account_id, expires_at)
    SELECT ${digest}, id, now() + make_interval(hours => ${hours})
    FROM inamelo.accounts WHERE id = ${account} AND disabled_at IS NULL AND role IN ('tutor', 'guardian')
    RETURNING expires_at
  `;
  if (!issued) throw Error('The account does not have an active tutor or guardian role.');
  console.log('Expires:', issued.expires_at.toISOString());
  console.log('Individual code:', code);
} finally { await sql.end(); }
