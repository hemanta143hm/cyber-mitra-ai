export type Lang = "en" | "hi" | "or";

export const LANGUAGES: { code: Lang; label: string }[] = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी" },
  { code: "or", label: "ଓଡ଼ିଆ" },
];

export const TRANSLATIONS: Record<Lang, Record<string, string>> = {
  en: {
    brand: "Cyber Mitra AI",
    tagline: "AI INTELLIGENCE · HUMAN SUPPORT · SAFER INTERNET",
    heroTitle: "Protect Yourself from Online Fraud & Get Real Cyber Emergency Help",
    heroSubtitle:
      "Check suspicious SMS, WhatsApp messages, links, job offers, emails, and QR codes in seconds—or get immediate AI + human admin support during a cyber emergency.",
    emergencyBtn: "Report Cyber Emergency (SOS)",
    scanBtn: "Scan Suspicious Message",
    navHome: "Home",
    navTools: "Safety Tools",
    navChat: "AI Mitra Chat",
    navEmergency: "Emergency",
    navDashboard: "Dashboard",
    navAcademy: "Academy",
    navAdmin: "Admin",
    indiaAlert: "India Cyber Helpline: Call 1930 immediately for UPI/bank fraud & report at cybercrime.gov.in",
    disclaimer:
      "Cyber Mitra AI is an independent cyber safety platform, not a police or government agency. Never share OTP, UPI PIN, CVV, or bank passwords.",
  },
  hi: {
    brand: "Cyber Mitra AI",
    tagline: "AI बुद्धिमत्ता · मानवीय सहायता · सुरक्षित इंटरनेट",
    heroTitle: "ऑनलाइन धोखाधड़ी से बचें और साइबर इमरजेंसी में तुरंत मदद पाएं",
    heroSubtitle:
      "संदिग्ध SMS, WhatsApp मैसेज, लिंक, जॉब ऑफर, ईमेल और QR कोड की तुरंत जांच करें—या साइबर इमरजेंसी में AI और मानव एडमिन से सहायता लें।",
    emergencyBtn: "साइबर इमरजेंसी रिपोर्ट करें (SOS)",
    scanBtn: "संदिग्ध मैसेज जांचें",
    navHome: "होम",
    navTools: "सुरक्षा टूल्स",
    navChat: "AI मित्र चैट",
    navEmergency: "इमरजेंसी",
    navDashboard: "डैशबोर्ड",
    navAcademy: "अकादमी",
    navAdmin: "एडमिन",
    indiaAlert: "भारत साइबर हेल्पलाइन: UPI/बैंक फ्रॉड होने पर तुरंत 1930 पर कॉल करें और cybercrime.gov.in पर रिपोर्ट करें।",
    disclaimer:
      "Cyber Mitra AI एक स्वतंत्र साइबर सुरक्षा प्लेटफॉर्म है, कोई पुलिस या सरकारी एजेंसी नहीं। कभी भी OTP, UPI PIN, CVV या बैंक पासवर्ड साझा न करें।",
  },
  or: {
    brand: "Cyber Mitra AI",
    tagline: "AI ଜ୍ଞାନ · ମାନବ ସହାୟତା · ସୁରକ୍ଷିତ ଇଣ୍ଟରନେଟ୍",
    heroTitle: "ଅନଲାଇନ୍ ଠକେଇରୁ ରକ୍ଷା ପାଆନ୍ତୁ ଏବଂ ସାଇବର ଜରୁରୀକାଳୀନ ସହାୟତା ନିଅନ୍ତୁ",
    heroSubtitle:
      "ସନ୍ଦେହଜନକ SMS, WhatsApp ମେସେଜ୍, ଲିଙ୍କ୍, ଚାକିରି ଅଫର୍, ଇମେଲ୍ ଏବଂ QR କୋଡ୍ ଯାଞ୍ଚ କରନ୍ତୁ — କିମ୍ବା ସାଇବର ଜରୁରୀକାଳୀନ ପରିସ୍ଥିତିରେ AI ଏବଂ ମାନବ ଆଡମିନ୍ ସହାୟତା ପାଆନ୍ତୁ।",
    emergencyBtn: "ସାଇବର ଜରୁରୀକାଳୀନ ରିପୋର୍ଟ (SOS)",
    scanBtn: "ସନ୍ଦେହଜନକ ମେସେଜ୍ ଯାଞ୍ଚ କରନ୍ତୁ",
    navHome: "ହୋମ୍",
    navTools: "ସୁରକ୍ଷା ଟୁଲ୍ସ",
    navChat: "AI ମିତ୍ର ଚାଟ୍",
    navEmergency: "ଜରୁରୀକାଳୀନ",
    navDashboard: "ଡ୍ୟାଶବୋର୍ଡ",
    navAcademy: "ଏକାଡେମୀ",
    navAdmin: "ଆଡମିନ୍",
    indiaAlert: "ଭାରତ ସାଇବର ହେଲ୍ପଲାଇନ୍: UPI/ବ୍ୟାଙ୍କ ଠକେଇ ହେଲେ ତୁରନ୍ତ 1930 କୁ କଲ୍ କରନ୍ତୁ ଏବଂ cybercrime.gov.in ରେ ରିପୋର୍ଟ କରନ୍ତୁ।",
    disclaimer:
      "Cyber Mitra AI ଏକ ସ୍ୱାଧୀନ ସାଇବର ସୁରକ୍ଷା ପ୍ଲାଟଫର୍ମ, କୌଣସି ପୋଲିସ୍ କିମ୍ବା ସରକାରୀ ସଂସ୍ଥା ନୁହେଁ। କେବେବି OTP, UPI PIN, CVV କିମ୍ବା ପାସୱାର୍ଡ ସେୟାର କରନ୍ତୁ ନାହିଁ।",
  },
};
