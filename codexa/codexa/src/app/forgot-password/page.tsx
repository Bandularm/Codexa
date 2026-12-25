import type { Metadata } from "next";
import { Auth } from "@/screens/Auth";
export const metadata: Metadata = { title: "Reset password" };
export default function Page() { return <Auth mode="forgot" />; }
