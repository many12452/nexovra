import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfolioProjects } from "@/components/data/portfolio";
import { translations } from "@/lib/translations";
import PortfolioDetailContent from "@/components/portfolio/PortfolioDetailContent";

type Props = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return portfolioProjects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioProjects.find((p) => p.slug === slug);
  if (!project) return {};
  const copy = translations.en.portfolio.items[project.slug];
  return {
    title: project.name,
    description: copy.summary,
  };
}

export default async function PortfolioDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = portfolioProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  return <PortfolioDetailContent slug={project.slug} />;
}
