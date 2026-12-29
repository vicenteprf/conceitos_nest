import { Request } from 'express';

export interface AuthenticatedUser {
  nome: string;
  sobrenome: string;
}

declare module 'express-serve-static-core' {
  interface Request {
    user?: AuthenticatedUser;
  }
}
