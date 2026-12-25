import { useEffect } from "react";
import { createRoot } from "react-dom/client";
import { usePathname } from "next/navigation";
import { Shell } from "../src/components/Shell";
import { Home } from "../src/screens/Home";
import { Pricing } from "../src/screens/Pricing";
import { CoursePage, Courses, LessonPage } from "../src/screens/Learn";
import { ChallengePage, Challenges, Playground } from "../src/screens/Practice";
import { Account, Dashboard } from "../src/screens/Dashboard";
import { Auth } from "../src/screens/Auth";
import { NotFound } from "../src/screens/Misc";
import "../src/app/globals.css";

function App() {
  const path = usePathname();
  useEffect(() => { scrollTo(0, 0); }, [path]);
  const [a, b, c] = path.split("/").slice(1);
  if (a === "") return <Home />;
  if (a === "courses") return b ? <CoursePage slug={b} /> : <Courses />;
  if (a === "learn" && c) return <LessonPage course={b} lesson={c} />;
  if (a === "playground") return <Playground />;
  if (a === "challenges") return b ? <ChallengePage slug={b} /> : <Challenges />;
  if (a === "pricing") return <Pricing />;
  if (a === "dashboard") return <Dashboard />;
  if (a === "account") return <Account />;
  if (a === "signup" || a === "login") return <Auth key={a} mode={a} />;
  return <NotFound />;
}
createRoot(document.getElementById("root")!).render(<Shell><App /></Shell>);
