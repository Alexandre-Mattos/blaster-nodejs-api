import {PrismaClient} from '@prisma/client';

let prisma: PrismaClient;

declare global {
  // eslint-disable-next-line no-var
  var __prisma: PrismaClient | undefined;
}

if (process.env.NODE_ENV === 'production') {
  // For Firebase Functions - create new instance with connection pooling
  prisma = new PrismaClient({
    datasources: {
      db: {
        url:
          process.env.DATABASE_URL ||
          'mongodb+srv://alexandremattos:lzouXPxju8rEHZrL@locare-production.bnkhz.mongodb.net/locare-production',
      },
    },
    log: ['error', 'warn'],
  });
} else {
  // For development - use global to prevent hot reload issues
  if (!global.__prisma) {
    global.__prisma = new PrismaClient({
      log: ['query', 'error', 'warn'],
    });
  }
  prisma = global.__prisma;
}

export {prisma};
