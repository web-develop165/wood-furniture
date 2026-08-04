import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-6 px-5 text-center">
      <p className="font-serif text-6xl font-light text-bark-300 md:text-8xl">404</p>
      <h1 className="font-serif text-2xl font-light md:text-3xl">Page Not Found</h1>
      <p className="max-w-sm text-ink/60">
        The page you're looking for may have been moved or no longer exists.
      </p>
      <Link to="/" className="btn-primary">Go Home</Link>
    </div>
  );
}
