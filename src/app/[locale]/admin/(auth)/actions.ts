"use server";

import { isRedirectError } from "next/dist/client/components/redirect";
import { signupSchema, SignUpValues } from "@/lib/validation";
import { signInSchema, SignInValues } from "@/lib/validation";
import { lucia, validateRequest } from "@/auth";
import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import prisma from "@/lib/prisma";
import bcrypt from "bcrypt";

export async function SignIn(cred: SignInValues): Promise<{ error: string }> {
  try {
    const { email, password } = signInSchema.parse(cred);
    const user = await prisma.user.findFirst({
      where: {
        email: {
          equals: email,
          mode: "insensitive",
        },
      },
    });

    if (!user || !user?.passwordHash) {
      return {
        error: "Incorrect username or password",
      };
    }
    const validPass = await bcrypt.compare(password, user.passwordHash);
    if (!validPass) {
      return {
        error: "Incorrect password",
      };
    }
    if (!user.verified) {
      return {
        error: "Email has not been verified",
      };
    }
    const session = await lucia.createSession(user.id, {});
    const sessionCookie = lucia.createSessionCookie(session.id);

    cookies().set(
      sessionCookie.name,
      sessionCookie.value,
      sessionCookie.attributes,
    );
  } catch (error) {
    console.error("Signin error", error);
    if (isRedirectError(error)) throw error;
    return {
      error: "Something went wrong",
    };
  }
  redirect("/admin");
}

export async function SignUp(cred: SignUpValues): Promise<{ error: string }> {
  try {
    const { displayName, email, password } = signupSchema.parse(cred);

    const exists = await prisma.user.findFirst({
      where: {
        OR: [
          {
            email: {
              equals: email,
              mode: "insensitive",
            },
          },
        ],
      },
    });

    if (exists) {
      return {
        error: "Email already exists",
      };
    }
    await prisma.session.deleteMany();

    const hashPass = await bcrypt.hash(password, 10);
    await prisma.user.create({
      data: {
        displayName,
        email,
        passwordHash: hashPass,
        verified: false,
      },
    });
  } catch (error) {
    if (isRedirectError(error)) throw error;
    console.error("Signup error", error);
    return { error: "Something went wrong" };
  }
  redirect("/admin/signin");
}

export async function signOut() {
  const { session } = await validateRequest();
  if (!session) return new Error("Unauthorized");
  await lucia.invalidateSession(session.id);
  const sessionCookie = lucia.createBlankSessionCookie();
  cookies().set(
    sessionCookie.name,
    sessionCookie.value,
    sessionCookie.attributes,
  );
  redirect("/admin/signin");
}
