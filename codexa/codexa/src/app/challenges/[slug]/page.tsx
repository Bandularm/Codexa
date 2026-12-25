import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { challenges, getChallenge } from "@/content";
import { ChallengePage } from "@/screens/Practice";
type P = { params: Promise<{ slug: string }> };
export const generateStaticParams = () => challenges.map((c) => ({ slug: c.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { return { title: getChallenge((await params).slug)?.title }; }
export default async function Page({ params }: P) { const { slug } = await params; if (!getChallenge(slug)) notFound(); return <ChallengePage slug={slug} />; }
