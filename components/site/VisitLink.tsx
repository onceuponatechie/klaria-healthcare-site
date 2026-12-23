"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState, useTransition, type ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof Link>, "href" | "onNavigate"> & {
  href: string;
  loadingLabel?: string;
};

// Link semantics remain intact for keyboard navigation, new tabs and prefetch.
// Brief feedback before the planner transition makes the selected route clear.
export function VisitLink({href, children, className, loadingLabel, ...props}: Props) {
  const router = useRouter();
  const [opening, setOpening] = useState(false);
  const [isPending, startTransition] = useTransition();
  const timeout = useRef<ReturnType<typeof setTimeout> | null>(null);
  const busy = opening || isPending;

  useEffect(() => () => {
    if (timeout.current) clearTimeout(timeout.current);
  }, []);

  return <Link {...props} href={href} className={`${className ?? ""} relative`} aria-busy={busy} onNavigate={event => {
    event.preventDefault();
    if (busy || timeout.current) return;
    setOpening(true);
    timeout.current = setTimeout(() => {
      timeout.current = null;
      startTransition(() => router.push(href));
      setOpening(false);
    }, 550);
  }}>
    <span className={busy ? "invisible contents" : "contents"}>{children}</span>
    {busy && <span role="status" className="absolute inset-0 flex items-center justify-center gap-2">
      <LoaderCircle className="w-4 h-4 shrink-0 motion-safe:animate-spin" aria-hidden />
      {loadingLabel ? <span>{loadingLabel}</span> : <span className="sr-only">Opening visit details</span>}
    </span>}
  </Link>;
}
