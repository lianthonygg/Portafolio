import { notFound } from "next/navigation";
import ProjectCaseStudy from "@/src/common/components/ProjectCaseStudy";
import { projects } from "@/src/common/data/portfolio";

export function generateStaticParams() {
  return projects.map(project => ({ slug: project.slug }));
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!projects.some(project => project.slug === slug)) notFound();
  return <ProjectCaseStudy slug={slug} />;
}
