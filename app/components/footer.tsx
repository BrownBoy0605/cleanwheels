"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Phone, Mail, MapPin, Instagram, BadgeCheck } from "lucide-react";


export default function FooterSection() {
  const router = useRouter();
  return (
    <footer className="mt-16 text-foreground w-full">
      {/* Top contact strip (champagne hairlines on graphite) */}
      <div className="w-full border-y border-gold/20 bg-card">
        <div className="container mx-auto grid grid-cols-1 items-center gap-4 px-4 py-4 text-sm md:grid-cols-3">
          <div className="flex items-start gap-3">
            <MapPin className="mt-0.5 h-4 w-4 text-gold" />
            <div>
              <p className="font-semibold">Malviya Nagar, Jaipur, Rajasthan</p>
              <p className="text-muted-foreground">near Saras Dairy</p>
              <p className="text-muted-foreground">Pincode : 302017</p>
            </div>
          </div>

          <div className="flex md:justify-center">
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 text-gold" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold/80">Call or WhatsApp</p>
                <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
                  <a href="tel:9257801424" className="font-semibold hover:text-gold transition-colors">
                    9257801424
                  </a>
                  <span className="text-gold/40" aria-hidden>·</span>
                  <a href="tel:8000778398" className="font-semibold hover:text-gold transition-colors">
                    8000778398
                  </a>
                </div>
                <p className="mt-1 text-muted-foreground">Service hours: 9 AM – 5 PM</p>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-start gap-2 md:justify-end">
            <Mail className="h-4 w-4 text-gold" />
            <a href="mailto:cleanwheels.in@gmail.com" className="font-semibold hover:text-gold transition-colors">
              cleanwheels.in@gmail.com
            </a>
          </div>
        </div>
      </div>

      {/* Main dark footer area */}
      <div className="bg-[#08090b]">
        <div className="container mx-auto grid grid-cols-1 gap-10 px-4 py-12 md:grid-cols-3">
          {/* Company Column */}
          <div>
            <h3 className="text-lg font-extrabold tracking-tight">COMPANY <span className="text-gold">//</span></h3>
            <p className="mt-4 max-w-sm text-sm text-white/80">
              Need a special car cleaning service? We’re happy to fulfil every request in order to exceed your expectations.
            </p>

            <Card className="mt-6 grid grid-cols-[auto_1fr] items-center gap-4 rounded-xl border border-gold/15 bg-white/[0.03] p-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gold-gradient shadow-lg shadow-gold/20">
                <Phone className="h-6 w-6 text-primary-foreground" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-white/70">Talk To Our Support</p>
                <a href="tel:9257801424" className="text-xl font-bold text-foreground hover:text-gold transition-colors">
                  9257801424
                </a>
              </div>
            </Card>

            <Button variant="link" asChild className="mt-4 px-0 text-white/90 hover:text-gold">
              <button onClick={() => router.push("/booking")}>Contact Us</button>
            </Button>
          </div>

          {/* Solutions Column */}
          <div>
            <h3 className="text-lg font-extrabold tracking-tight">OUR SOLUTIONS <span className="text-gold">//</span></h3>
            <ul className="mt-4 flex flex-col items-start gap-2 text-white/90">
              <li>
                <button onClick={() => router.push("/quick-shine")} className="hover:text-gold transition-colors">Quick Shine</button>
              </li>
              <li>
                <button onClick={() => router.push("/deep-cleaning")} className="hover:text-gold transition-colors">Deep Cleaning</button>
              </li>
              <li>
                <button onClick={() => router.push("/rubbing-polishing")} className="hover:text-gold transition-colors">Rubbing &amp; Polishing</button>
              </li>
              <li>
                <button onClick={() => router.push("/ac-vent-foam-cleaning")} className="hover:text-gold transition-colors">AC Vent Foam Cleaning</button>
              </li>
              <li>
                <button onClick={() => router.push("/booking")} className="hover:text-gold transition-colors">Booking</button>
              </li>
            </ul>
          </div>

          {/* Subscribe Column */}
          <div>
            <h3 className="text-lg font-extrabold tracking-tight">SUBSCRIBE NOW <span className="text-gold">//</span></h3>
            <p className="mt-4 text-sm text-white/80 max-w-md">
              Subscribe to our newsletter and be the first to know about exclusive deals, new services, and car care tips.
            </p>

            <form
              className="mt-5 flex overflow-hidden rounded-md border border-white/10 focus-within:border-gold/50 transition-colors"
              onSubmit={(e) => {
                e.preventDefault();
                const form = e.currentTarget as HTMLFormElement;
                const input = form.querySelector("input[name=email]") as HTMLInputElement | null;
                if (input) {
                  alert(`Subscribed: ${input.value}`);
                  input.value = "";
                }
              }}
            >
              <Input
                name="email"
                type="email"
                placeholder="Email Address"
                className="rounded-none border-0 bg-white/[0.06] text-foreground placeholder:text-white/50"
                required
              />
              <Button
                type="submit"
                className="h-10 rounded-none font-bold bg-gold-gradient text-primary-foreground hover:brightness-110"
              >
                SEND
              </Button>
            </form>

            <div className="mt-6 flex items-center gap-3">
              <Link aria-label="Instagram" href="https://www.instagram.com/cleanwheels_carcare/" target="_blank" rel="noopener noreferrer" className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.06] ring-1 ring-white/10 transition-colors hover:bg-gold/15 hover:text-gold hover:ring-gold/40">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link aria-label="WhatsApp" href="#" className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.06] ring-1 ring-white/10 transition-colors hover:bg-gold/15 hover:text-gold hover:ring-gold/40">
                <BadgeCheck className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>

        <Separator className="bg-white/[0.07]" />

        <div className="container mx-auto flex flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-white/50 md:flex-row">
          <p>© {new Date().getFullYear()} CleanWheels. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button onClick={() => router.push("/privacy")} className="hover:text-gold transition-colors">Privacy</button>
            <button onClick={() => router.push("/terms")} className="hover:text-gold transition-colors">Terms</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
