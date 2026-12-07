import { notFound } from "next/navigation";
import ProgramDetail from "@/components/ProgramDetail";
import { getProgram, programsIn } from "@/lib/programs";

export const dynamicParams = false;

export function generateStaticParams() {
  return programsIn("services").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const program = getProgram("services", slug);
  if (!program) return {};
  return {
    title: `${program.title} | Services | Al-Tawheed Foundation`,
    description: program.short,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const program = getProgram("services", slug);
  if (!program) notFound();
  return <ProgramDetail program={program} />;
}
