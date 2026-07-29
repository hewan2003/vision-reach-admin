import Link from "next/link";
import { signOut } from "./actions";

export default function PredictionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="shell">
      <header className="shellHeader">
        <Link href="/predictions" className="brand">
          VisionReach Admin
        </Link>
        <form action={signOut}>
          <button type="submit" className="linkButton">
            Sign out
          </button>
        </form>
      </header>
      <main className="shellBody">{children}</main>
    </div>
  );
}
