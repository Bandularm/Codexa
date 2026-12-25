import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { courses, getCourse } from "@/content";
import { CoursePage } from "@/screens/Learn";
type P = { params: Promise<{ course: string }> };
export const generateStaticParams = () => courses.map((c) => ({ course: c.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const c = getCourse((await params).course); return { title: c?.title, description: c?.summary }; }
export default async function Page({ params }: P) { const { course } = await params; if (!getCourse(course)) notFound(); return <CoursePage slug={course} />; }
