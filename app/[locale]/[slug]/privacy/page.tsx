import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { legalOperator, legalPrivacyFacts, type Operator, type PrivacyFacts } from "@/lib/legal";
import { LegalPage } from "@/components/legal/legal-page";
import { ReflashPrivacyDe } from "@/components/legal/app-privacy/reflash-de";
import { ReflashPrivacyEn } from "@/components/legal/app-privacy/reflash-en";

type Body = (props: { operator: Operator; facts: PrivacyFacts }) => React.ReactNode;

// Apps with their own privacy policy, at /<locale>/<slug>/privacy. Store
// listings link to these addresses, so a slug here must not change.
const APPS: Record<string, { name: string; de: Body; en: Body }> = {
  reflash: { name: "Reflash", de: ReflashPrivacyDe, en: ReflashPrivacyEn },
};

// Rendered at build time like the site's own privacy notice. Any other slug
// is a 404 instead of a request-time render.
export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(APPS).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const app = APPS[slug];
  const t = await getTranslations({ locale, namespace: "appPrivacy" });
  return {
    title: t("metaTitle", { name: app.name }),
    alternates: {
      languages: { de: `/de/${slug}/privacy`, en: `/en/${slug}/privacy` },
    },
  };
}

export default async function AppPrivacyPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const app = APPS[slug];
  const t = await getTranslations("appPrivacy");
  const Body = locale === "en" ? app.en : app.de;

  return (
    <LegalPage title={t("title", { name: app.name })}>
      <Body operator={legalOperator} facts={legalPrivacyFacts} />
    </LegalPage>
  );
}
