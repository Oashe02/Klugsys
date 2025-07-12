// app/api/dev/create-user/route.ts
import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import bcrypt from "bcrypt";

export async function GET() {
  const existing = await prisma.user.findUnique({
    where: { email: "ashad@gmail.com" },
  });

  if (existing) {
    return NextResponse.json(
      { message: "User already exists" },
      { status: 400 },
    );
  }

  const hashed = await bcrypt.hash("12345678", 12);

  const user = await prisma.user.create({
    data: {
      displayName: "Ashad Nasim",
      email: "ashad@gmail.com",
      passwordHash: hashed,
      verified: true,
      authority: ["all"],
    },
  });

  return NextResponse.json({ message: "User created", user });
}
