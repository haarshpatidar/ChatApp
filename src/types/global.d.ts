declare namespace NodeJS {
  interface ProcessEnv {
    MONGODB_URI: string;
    JWT_SECRET: string;
    JWT_EXPIRES_IN?: string;
    PORT?: string;
    NEXT_PUBLIC_API_BASE?: string;
  }
}
