import { NextRequest } from "next/server";
import { hash } from "bcryptjs";
import { render } from "@react-email/render";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { ok, fail } from "@/lib/api-response";
import { sendEmail } from "@/lib/send-email";
import { WelcomeEmail } from "@/emails/WelcomeEmail";

const registerSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters long."),
  phone: z.string().min(6, "Enter a valid phone number."),
  email: z.string().email("Enter a valid email address.").optional(),
  password: z.string().min(6, "Password must be at least 6 characters long."),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = registerSchema.parse(body);

    // Check if phone already exists
    const existingPhone = await prisma.user.findUnique({ where: { phone: data.phone } });
    if (existingPhone) {
      return fail(new Error("This phone number is already in use."), 409);
    }

    // Check if email already exists
    if (data.email) {
      const existingEmail = await prisma.user.findUnique({ where: { email: data.email.toLowerCase() } });
      if (existingEmail) {
        return fail(new Error("This email address is already in use."), 409);
      }
    }

    const hashedPassword = await hash(data.password, 12);

    const user = await prisma.user.create({
      data: {
        name: data.name,
        phone: data.phone,
        email: data.email?.toLowerCase(),
        password: hashedPassword,
        role: "CUSTOMER",
      },
      select: { id: true, name: true, phone: true, email: true, role: true },
    });

    // Fire-and-forget welcome email
    if (data.email) {
      render(WelcomeEmail({ userName: data.name }))
        .then((html) => sendEmail(data.email!, "Welcome to NEW OPTION TECH", html))
        .catch((err) => console.error("[EMAIL] Welcome email error:", err));
    }

    return ok(user, { status: 201 });
  } catch (error) {
    return fail(error);
  }
}
