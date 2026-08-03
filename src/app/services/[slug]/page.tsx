import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { services } from "@/components/data/services";
import { translations } from "@/lib/translations";
import ServiceDetailContent from "@/components/services/ServiceDetailContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  const copy = translations.en.services.items[service.slug];
  return {
    title: copy.name,
    description: copy.summary,
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  return <ServiceDetailContent slug={service.slug} />;
}
