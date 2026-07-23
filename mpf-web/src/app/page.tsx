import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-canvas">
      {/* Utility bar */}
      <div className="flex h-9 items-center justify-end bg-soft-cloud px-6 text-caption-sm text-ink">
        <span className="space-x-3">
          <span>Find a Store</span>
          <span>·</span>
          <span>Help</span>
          <span>·</span>
          <span>Join Us</span>
          <span>·</span>
          <span>Sign In</span>
        </span>
      </div>

      {/* Primary nav */}
      <header className="hairline-inset-bottom flex h-14 items-center justify-between bg-canvas px-6">
        <p className="text-body-strong text-ink">My Perfect Fit</p>
        <nav className="hidden gap-6 text-body-strong text-ink md:flex">
          <span>Shop</span>
          <span>Occasions</span>
          <span>Looks</span>
          <span>Styleclub</span>
        </nav>
        <Button size="icon" aria-label="Wishlist" type="button">
          <Heart />
        </Button>
      </header>

      {/* Campaign hero */}
      <section className="relative flex min-h-[70vh] items-end bg-ink px-6 py-section text-on-primary md:px-10">
        <div className="mx-auto w-full max-w-[1440px] space-y-6">
          <h1 className="text-display-campaign max-w-3xl">
            Tailored for
            <br />
            every occasion
          </h1>
          <p className="max-w-md text-body-md text-stone">
            Design system wired from DESIGN-nike.md — ink chrome, pill CTAs,
            and campaign display type.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="on-image" size="sm">
              Shop suits
            </Button>
            <Button variant="secondary" size="sm">
              Book appointment
            </Button>
          </div>
        </div>
      </section>

      {/* Token / component showcase */}
      <section className="mx-auto max-w-[1440px] space-y-section px-6 py-section md:px-10">
        <div className="space-y-2">
          <h2 className="text-heading-xl text-ink">Featured footwear</h2>
          <p className="text-caption-md text-mute">
            Section rhythm uses spacing.section (48px). Cards stay flat —
            radius.none, no shadow.
          </p>
        </div>

        <div className="grid gap-sm sm:grid-cols-2 lg:grid-cols-3">
          {[
            { name: "Classic Two-Piece Suit", price: "₹24,999", sale: null },
            {
              name: "Wedding Sherwani",
              price: "₹18,999",
              sale: "₹22,999",
            },
            { name: "Formal Oxford Shirt", price: "₹3,499", sale: null },
          ].map((item) => (
            <article key={item.name} className="rounded-none bg-canvas">
              <div className="aspect-square bg-soft-cloud" />
              <div className="space-y-sm pt-sm">
                <div className="flex gap-1">
                  <span className="size-3 rounded-full bg-ink" />
                  <span className="size-3 rounded-full bg-mute" />
                  <span className="size-3 rounded-full border border-hairline bg-canvas" />
                </div>
                <h3 className="text-body-strong text-ink">{item.name}</h3>
                <p className="text-caption-md text-mute">Men&apos;s Formal</p>
                <p className="text-body-strong">
                  {item.sale ? (
                    <>
                      <span className="text-sale">{item.price}</span>{" "}
                      <span className="text-mute line-through">{item.sale}</span>
                    </>
                  ) : (
                    <span className="text-ink">{item.price}</span>
                  )}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t border-hairline pt-xl">
          <Button>Shop now</Button>
          <Button variant="secondary">Discover more</Button>
          <Button variant="chip">Filter</Button>
          <Button variant="chip-active">Active filter</Button>
        </div>
      </section>

      <footer className="border-t border-hairline bg-canvas px-6 py-xl md:px-10">
        <p className="text-caption-md text-mute">
          © My Perfect Fit — tokens from DESIGN-nike.md
        </p>
        <p className="mt-xs text-utility-xs text-mute">
          Privacy · Terms · Supply chain
        </p>
      </footer>
    </main>
  );
}
