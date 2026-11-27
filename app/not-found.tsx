import { basePath } from "@/lib/theme";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 py-32 text-center">
      <p className="num text-8xl text-accent-ink">404</p>
      <h1 className="display mt-6 text-4xl">Pagina nu există</h1>
      <p className="mt-4 text-muted">Poate a fost mutată. Te ducem înapoi?</p>
      <a href={`${basePath}/`} className="btn btn-primary mt-10">Pagina principală</a>
    </div>
  );
}
