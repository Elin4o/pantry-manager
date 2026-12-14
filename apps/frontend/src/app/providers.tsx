import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { AuthProvider } from "@/features/auth/auth-provider";
import { HtmlLang } from "@/components/html-lang";

export async function Providers({ children }: { children: React.ReactNode }) {
  const [locale, messages] = await Promise.all([getLocale(), getMessages()]);
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <HtmlLang />
      <AuthProvider>{children}</AuthProvider>
    </NextIntlClientProvider>
  );
}
