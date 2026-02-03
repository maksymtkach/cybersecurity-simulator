import '@fastify/cookie';

declare module 'fastify' {
  interface FastifyRequest {
    cookies: { [key: string]: string | undefined };
  }

  interface FastifyReply {
    setCookie(
      name: string,
      value: string,
      options?: {
        path?: string;
        httpOnly?: boolean;
        secure?: boolean;
        sameSite?: 'strict' | 'lax' | 'none';
        maxAge?: number;
      }
    ): FastifyReply;
    clearCookie(name: string, options?: { path?: string }): FastifyReply;
  }
}
