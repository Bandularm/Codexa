"use client";
import Link from "next/link";
import { plans } from "../lib/plans";
import { useStore } from "../lib/store";
import { Tick } from "../components/Icons";

export function PlanCards() {
  const { profile } = useStore();
  return (
    <div className="plans">
      {plans.map((p) => (
        <div key={p.code} className={p.open ? "open" : ""}>
          <h3>{p.name}</h3>
          <p className="price">{p.price ?? "Price to be announced"}</p>
          <p>{p.line}</p>
          <ul>{p.features.map((f) => <li key={f}><Tick />{f}</li>)}</ul>
          {p.open ? <Link className="btn" href={profile ? "/dashboard" : "/signup"}>{profile ? "You have this plan" : "Start free"}</Link> : <p className="soon">Not open yet. Nothing to pay.</p>}
        </div>
      ))}
    </div>
  );
}
const rows: [string, string, string, string][] = [
  ["Courses, playground, challenges", "Yes", "Yes", "Yes"],
  ["Progress, streaks and badges", "Yes", "Yes", "Yes"],
  ["AI tutor", "No", "With monthly credits", "Unlimited, fair use"],
  ["Extra credits", "No", "Yes", "Not needed"],
  ["Priority answers", "No", "No", "Yes"],
];
export function Pricing() {
  return (
    <div className="page">
      <h1>Pricing</h1>
      <p className="lead">Learning is free. The two AI plans will open together with the tutor.</p>
      <PlanCards />
      <h2>Side by side</h2>
      <div className="scroll"><table>
        <thead><tr><th scope="col">What you get</th><th scope="col">Free</th><th scope="col">Standard AI</th><th scope="col">Premium AI</th></tr></thead>
        <tbody>{rows.map(([a, ...b]) => <tr key={a}><th scope="row">{a}</th>{b.map((x, i) => <td key={i}>{x}</td>)}</tr>)}</tbody>
      </table></div>
    </div>
  );
}
