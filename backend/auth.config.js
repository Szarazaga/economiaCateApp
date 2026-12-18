import 'dotenv/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from './src/generated/prisma/client.js';
import { createAuth } from './src/utils/auth.js';
const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});
export const auth = createAuth(prisma);
//# sourceMappingURL=auth.config.js.map