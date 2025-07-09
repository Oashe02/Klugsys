import { PrismaAdapter } from "@lucia-auth/adapter-prisma";
import { Lucia, Session, TimeSpan, User } from "lucia";
import { Authority } from "@prisma/client";
import { cookies } from "next/headers";
import prisma from "./lib/prisma";
import { cache } from "react";

const adapter = new PrismaAdapter(prisma.session, prisma.user);

export const lucia = new Lucia(adapter, {
  sessionCookie: {
    expires: true,
    attributes: {
      secure: process.env.NODE_ENV === "production",
    },
  },
  getUserAttributes(databaseUserAttributes) {
    return { ...databaseUserAttributes };
  },
  sessionExpiresIn: new TimeSpan(2, "h"),
});

declare module "lucia" {
  interface Register {
    Lucia: typeof lucia;
    DatabaseUserAttributes: DatabaseUserAttributes;
  }
}

interface DatabaseUserAttributes {
  id: string;
  displayName: string;
  email: string;
  authority: Authority;
}
type validateRequestType =
  | { user: User; session: Session }
  | { user: null; session: null };

export const validateRequest = cache(async (): Promise<validateRequestType> => {
  const sessionId = cookies().get(lucia.sessionCookieName)?.value ?? null;
  if (!sessionId) return { user: null, session: null };

  const result = await lucia.validateSession(sessionId).catch(() => {
    return { user: null, session: null };
  });
  if (!result.session || !result.user) return { user: null, session: null };
  try {
    if (result.session && result.session.fresh) {
      const sessionCookie = lucia.createSessionCookie(result.session.id);
      cookies().set(
        sessionCookie.name,
        sessionCookie.value,
        sessionCookie.attributes,
      );
    }
    if (!result.session) {
      const sessionCookie = lucia.createBlankSessionCookie();
      cookies().set(
        sessionCookie.name,
        sessionCookie.value,
        sessionCookie.attributes,
      );
    }
  } catch (err) {
    console.warn("Error setting cookie: ", err);
  }

  return result;
});
