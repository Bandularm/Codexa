import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { courses, getCourse, lessonsOf } from "@/content";
import { LessonPage } from "@/screens/Learn";
type P = { params: Promise<{ course: string; lesson: string }> };
const find = async (p: P["params"]) => { const { course, lesson } = await p; const c = getCourse(course); return { course, lesson, c, l: c && lessonsOf(c).find((x) => x.slug === lesson) }; };
export const generateStaticParams = () => courses.flatMap((c) => lessonsOf(c).map((l) => ({ course: c.slug, lesson: l.slug })));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { c, l } = await find(params); return { title: l && c ? `${l.title}, ${c.title}` : undefined }; }
export default async function Page({ params }: P) { const { course, lesson, l } = await find(params); if (!l) notFound(); return <LessonPage course={course} lesson={lesson} />; }
