import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages } from "next-intl/server";
import { AuthProvider } from "@/features/auth/auth-provider";
import { HtmlLang } from "@/components/html-lang";
import { QueryProvider } from "@/components/query-provider";
import { ToastProvider } from "@/components/toast";
import { ConfirmProvider } from "@/components/confirm-dialog";
import { MotionProvider } from "@/components/motion-provider";

export async function Providers({ children }: { children: React.ReactNode }) {
  const [locale, messages] = await Promise.all([getLocale(), getMessages()]);
  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <HtmlLang />
      <MotionProvider>
        <QueryProvider>
          <AuthProvider>
            <ToastProvider>
              <ConfirmProvider>{children}</ConfirmProvider>
            </ToastProvider>
          </AuthProvider>
        </QueryProvider>
      </MotionProvider>
    </NextIntlClientProvider>
  );
}
