import { NextResponse } from "next/server";
import { Resend } from "resend";
import {
  EmailTemplateUser,
  EmailTemplateAdmin,
} from "@/components/email-template";

const resend = new Resend(process.env.RESEND_API_KEY);

export interface EmailRequestBody {
  email: string;
  message: string;
  lastName: string;
  firstName: string;
  phoneNumber: string;
}

export async function POST(request: Request): Promise<Response> {
  try {
    let body: EmailRequestBody;
    try {
      body = await request.json();
    } catch (err) {
      console.error("Invalid JSON:", err);
      return NextResponse.json(
        { success: false, error: "Invalid JSON" },
        { status: 400 },
      );
    }

    const { email, message, lastName, firstName, phoneNumber } = body;

    const adminMailRes = resend.emails.send({
      from: process.env.RESEND_EMAIL!,
      to: [process.env.ADMIN_EMAIL!],
      bcc: ["ashadnasim123@gmail.com"],
      subject: `Salam team univest, you got a message from (${firstName} ${lastName})`,
      react: EmailTemplateAdmin({
        email,
        message,
        lastName,
        firstName,
        phoneNumber,
      }),
    });

    const userMailRes = resend.emails.send({
      from: process.env.RESEND_EMAIL!,
      to: [email],
      bcc: ["ashadnasim123@gmail.com"],
      subject: `We have received your message! @Univest`,
      react: EmailTemplateUser({
        lastName,
        firstName,
      }),
    });

    const [adminMail, userMail] = await Promise.all([
      adminMailRes,
      userMailRes,
    ]);
    console.log({ adminMail, userMail });

    if (adminMail.error || userMail.error) {
      return Response.json(
        { error: adminMail.error || userMail.error },
        { status: 500 },
      );
    }

    return Response.json({ success: true }, { status: 200 });
  } catch (error: any) {
    console.error("Error sending email:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}
