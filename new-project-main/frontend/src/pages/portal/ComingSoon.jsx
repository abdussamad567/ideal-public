import { useAuth } from "../../context/AuthContext";
import { Construction } from "lucide-react";

export default function ComingSoon({ title = "Coming soon" }) {
  const { user } = useAuth();
  return (
    <div data-testid="coming-soon" className="min-h-[60vh] grid place-items-center">
      <div className="text-center max-w-md">
        <div className="mx-auto h-16 w-16 rounded-2xl border border-orange-500/30 bg-orange-500/10 grid place-items-center text-orange-600">
          <Construction size={28} />
        </div>
        <h2 className="font-display text-3xl font-semibold mt-6">{title}</h2>
        <p className="text-sm text-stone-600 mt-2">
          This module is part of the next release of the {user?.role || "school"} portal.
          The full experience is wired up — content and integrations land soon.
        </p>
      </div>
    </div>
  );
}
