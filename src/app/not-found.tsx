import { Header } from "@/components/layout/Header";
import { Cta } from "@/components/ui/Cta";

export default function NotFound() {
  return (
    <>
      <Header variant="solid" />
      <main id="main" className="mx-auto grid min-h-[60vh] max-w-[1360px] place-items-center px-[clamp(16px,3vw,40px)] py-24 text-center">
        <div>
          <p className="eyebrow text-orange-700">404</p>
          <h1 className="h-section mt-4">Page not found</h1>
          <p className="mx-auto mb-8 mt-5 max-w-md text-muted">This page isn’t here — it may not be designed yet.</p>
          <Cta href="/">Back to Home</Cta>
        </div>
      </main>
    </>
  );
}
