import type { Metadata } from "next";
import { Challenges } from "@/screens/Practice";
export const metadata: Metadata = { title: "Coding challenges" };
export default function Page() { return <Challenges />; }
