import dotenv from "dotenv";

dotenv.config();

export const config = {
  port: process.env.PORT || 3001,
  nodeEnv: process.env.NODE_ENV || "development",

  jwt: {
    accessSecret: (process.env.JWT_ACCESS_SECRET || "access-secret") as string,
    refreshSecret: (process.env.JWT_REFRESH_SECRET ||
      "refresh-secret") as string,
    accessExpiration: process.env.JWT_ACCESS_EXPIRATION || "15m",
    refreshExpiration: process.env.JWT_REFRESH_EXPIRATION || "7d",
  },

  cors: {
    origin: process.env.CORS_ORIGIN || "http://localhost:3000",
  },

  database: {
    url: process.env.DATABASE_URL,
  },
} as const;
