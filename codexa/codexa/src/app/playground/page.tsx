import type { Metadata } from "next";
import { Playground } from "@/screens/Practice";
export const metadata: Metadata = { title: "Code playground" };
export default function Page() { return <Playground />; }
