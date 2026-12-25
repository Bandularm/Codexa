import Link from "next/link";
export function NotFound() {
  return <div className="page narrow"><h1>This page is not here</h1><p className="lead">The address may be wrong, or the page may have moved.</p><Link className="btn" href="/courses">Go to the courses</Link></div>;
}
