import { Link } from "react-router-dom";
import { designSeries } from "../blogs";

export default function LatestPosts() {
  return (
    <section id="writing" style={{ background: "#080808", padding: "90px 0" }}>
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 mb-10">
          <div>
            <p className="text-xs font-semibold tracking-widest uppercase text-gray-400 mb-3">Writing</p>
            <h2
              className="font-black text-white leading-none"
              style={{ fontSize: "clamp(2rem, 5vw, 4rem)", letterSpacing: "-0.03em" }}
            >
              Learn AI<br />
              <span className="text-gray-500">system design.</span>
            </h2>
          </div>
          <Link to="/blogs" className="text-sm font-semibold text-gray-300 hover:text-white transition-colors">
            All articles →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {designSeries.slice(0, 3).map((post) => (
            <Link key={post.slug} to={`/blogs/${post.slug}`} className="card-dark overflow-hidden flex flex-col">
              <img src={post.image} alt="" loading="lazy" width="1200" height="630" className="w-full h-auto" />
              <span className="p-5 flex flex-col gap-2">
                <span className="text-white font-bold leading-snug">{post.title}</span>
                <span className="text-gray-400 text-sm leading-relaxed line-clamp-3">{post.description}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
