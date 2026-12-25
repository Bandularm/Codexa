import type { Metadata } from "next";
import { Courses } from "@/screens/Learn";
export const metadata: Metadata = { title: "Courses" };
export default function Page() { return <Courses />; }
