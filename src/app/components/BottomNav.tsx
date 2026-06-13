import { useNavigate, useLocation } from "react-router";
import { NAV_ITEMS } from "../navigation";

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 lg:hidden">
      <div className="mx-auto max-w-lg border-t border-border/80 bg-card/90 backdrop-blur-2xl shadow-[0_-10px_30px_rgba(0,0,0,0.12)]">
        <div
          className="flex items-center justify-around px-1 pt-2 pb-3"
          style={{ paddingBottom: "calc(env(safe-area-inset-bottom) + 0.75rem)" }}
        >
          {NAV_ITEMS.map(({ path, icon: Icon, label }) => {
            const isActive = pathname === path;
            return (
              <button
                key={path}
                onClick={() => navigate(path)}
                className={`flex flex-col items-center gap-1 px-5 py-1.5 rounded-2xl transition-all duration-200 ${
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <div className="relative">
                  <Icon
                    className={`h-[22px] w-[22px] transition-all duration-200 ${
                      isActive ? "stroke-[2.5]" : "stroke-[1.5]"
                    }`}
                  />
                  {isActive && (
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                  )}
                </div>
                <span
                  className={`text-[10px] tracking-wide transition-all duration-200 ${
                    isActive ? "opacity-100" : "opacity-60"
                  }`}
                >
                  {label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
