export const runtime = "nodejs";

import { NextResponse } from "next/server";
import crypto from "crypto";
import { Resend } from "resend";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/model/User";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req) {
  try {
    const { email } = await req.json();
    await connectDB();

    const user = await User.findOne({ email });
    if (!user) {
      return NextResponse.json(
        { message: "Utilisateur introuvable" },
        { status: 404 }
      );
    }

    const token = crypto.randomBytes(32).toString("hex");
    user.resetPasswordToken = token;
    user.resetPasswordExpires = Date.now() + 3600000;
    await user.save();

    const resetUrl = `${process.env.NEXTAUTH_URL}/reset-password?token=${token}`;

    const result = await resend.emails.send({
      from: "Espace Plus <no-reply@resend.dev>",
      to: "lucaseliot363@gmail.com",
      subject: "Réinitialisation de mot de passe",
      html: `
        <h2>Réinitialisation</h2>
        <p>Clique sur ce lien :</p>
        <a href="${resetUrl}">${resetUrl}</a>
      `,
    });

    console.log("RESEND RESULT:", result);

    return NextResponse.json({ message: "Email envoyé" }, { status: 200 });
  } catch (err) {
    console.error("ERROR:", err);
    return NextResponse.json(
      { message: "Erreur lors de l'envoi" },
      { status: 500 }
    );
  }
}
