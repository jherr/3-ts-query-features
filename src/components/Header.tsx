import { Link } from "@tanstack/react-router";

export default function Header() {
  return (
    <header className="p-2 flex gap-2 bg-white text-black justify-between">
      <nav className="flex flex-row">
        <div className="px-2 font-bold">
          <Link to="/">Home</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/infinite">Infinite Queries</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/streamed-query-api">Streamed Queries (API)</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/streamed-query-sf">Streamed Queries (SF)</Link>
        </div>

        <div className="px-2 font-bold">
          <Link to="/broadcast-query">Broadcast Query</Link>
        </div>
      </nav>
    </header>
  );
}
