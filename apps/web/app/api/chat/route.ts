import { NextResponse } from "next/server";
import { askGemini } from "@/lib/gemini";

export async function POST(req: Request) {
  const body = (await req.json()) as { message?: string; language?: "en" | "hi" | "or" };
  if (!body.message) {
    return NextResponse.json({ error: "message is required" }, { status: 400 });
  }

  const lang = body.language || "en";
  const langName = lang === "hi" ? "Hindi" : lang === "or" ? "Odia" : "English";

  const aiReply = await askGemini(
    `You are Cyber Mitra AI, a warm, practical cyber safety assistant in India. Answer in ${langName}. Never ask for OTP, UPI PIN, CVV, or bank passwords. For financial fraud, instruct to call 1930 and report at cybercrime.gov.in.`,
    body.message
  );

  const fallback =
    lang === "hi"
      ? "Cyber Mitra सलाह: कभी भी OTP, UPI PIN या CVV साझा न करें। संदिग्ध लिंक पर क्लिक न करें। यदि पैसे कट गए हैं, तो तुरंत 1930 पर कॉल करें और cybercrime.gov.in पर शिकायत दर्ज करें।"
      : lang === "or"
      ? "Cyber Mitra ପରାମର୍ଶ: କେବେବି OTP, UPI PIN କିମ୍ବା CVV ସେୟାର କରନ୍ତୁ ନାହିଁ। ସନ୍ଦେହଜନକ ଲିଙ୍କରେ କ୍ଲିକ୍ କରନ୍ତୁ ନାହିଁ। ଯଦି ଟଙ୍କା କଟିଛି, ତୁରନ୍ତ 1930 କୁ କଲ୍ କରନ୍ତୁ ଏବଂ cybercrime.gov.in ରେ ଅଭିଯୋଗ କରନ୍ତୁ।"
      : "Cyber Mitra Tip: Never share your OTP, UPI PIN, or CVV. Do not click unknown KYC/prize links. If you lost money, call 1930 immediately and report on cybercrime.gov.in.";

  return NextResponse.json({
    reply: aiReply || fallback,
    language: lang,
  });
}
