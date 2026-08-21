import { Link } from "react-router-dom";
import { Disc3 } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 py-28 text-center sm:px-6 lg:px-8">
      <Disc3 size={36} className="text-stone" />
      <h1 className="font-serif text-3xl text-paper">This record's not in the crate.</h1>
      <p className="max-w-sm text-sm text-stone">
        The page you're looking for doesn't exist, or the link may be out of date.
      </p>
      <Link to="/shop" className="gs-focus rounded-full bg-amber px-6 py-3 text-sm font-semibold text-ink">
        Back to shop
      </Link>
    </div>
  );
}
