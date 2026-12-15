import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section style={{ background: "#080808", minHeight: "100vh" }}>
      <div className="max-w-3xl mx-auto px-5 py-24">
        <p className="text-xs font-semibold tracking-widest uppercase text-gray-500 mb-3">404</p>
        <h1
          className="font-black text-white leading-none mb-6"
          style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)", letterSpacing: "-0.03em" }}
        >
          Page not found.
        </h1>
        <p className="text-gray-400 mb-8">This page doesn&apos;t exist or has moved.</p>
        <div className="flex flex-wrap gap-3">
          <Link to="/" className="btn-white">Go to homepage</Link>
          <Link to="/case-studies" className="btn-ghost">See case studies</Link>
        </div>
      </div>
    </section>
  );
}
