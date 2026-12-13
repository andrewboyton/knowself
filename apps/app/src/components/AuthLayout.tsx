import type { ReactNode } from "react";
import { Link } from "react-router-dom";

type Props = { title: string; back?: string; children: ReactNode; footer?: ReactNode };

/** Plain screen with grey header bar (title centred, back chevron), as in the app layouts. */
export function AuthLayout({ title, back, children, footer }: Props) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-phone flex-col bg-white md:my-8 md:min-h-0 md:rounded-3xl md:shadow-sm">
      <header className="relative flex h-14 items-center justify-center bg-grey-light md:rounded-t-3xl">
        {back && (
          <Link to={back} className="absolute left-2 grid h-11 w-11 place-items-center text-3xl text-ink" aria-label="Back">
            ‹
          </Link>
        )}
        <h1 className="text-lg">{title}</h1>
      </header>
      <main className="flex flex-1 flex-col px-a py-a2">{children}</main>
      {footer && <footer className="px-a pb-a">{footer}</footer>}
    </div>
  );
}
