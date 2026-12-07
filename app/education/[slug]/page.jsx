import { notFound } from "next/navigation";
import ProgramDetail from "@/components/ProgramDetail";
import { getProgram, programsIn } from "@/lib/programs";

export const dynamicParams = false;

export function generateStaticParams() {
  return programsIn("education").map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const program = getProgram("education", slug);
  if (!program) return {};
  return {
    title: `${program.title} | Education | Al-Tawheed Foundation`,
    description: program.short,
  };
}

export default async function Page({ params }) {
  const { slug } = await params;
  const program = getProgram("education", slug);
  if (!program) notFound();
  return <ProgramDetail program={program} />;
}
