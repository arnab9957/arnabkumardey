import { getTranslations } from "next-intl/server";
import { Home } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { NotFoundVisual } from "@/components/layout/not-found-visual";

export default async function NotFound() {
  const t = await getTranslations("notFound");
  return (
    <section className="container-site flex min-h-[75svh] flex-col items-center justify-center gap-6 py-20 text-center">
      <NotFoundVisual />
      <h1 className="text-h2">{t("title")}</h1>
      <p className="text-fg-muted max-w-md">{t("description")}</p>
      <Button asChild variant="accent" size="lg">
        <Link href="/">
          <Home /> {t("home")}
        </Link>
      </Button>
    </section>
  );
}
