import type { Metadata } from "next";
import { Auth } from "@/screens/Auth";
export const metadata: Metadata = { title: "Start free" };
export default function Page() { return <Auth mode="signup" />; }
