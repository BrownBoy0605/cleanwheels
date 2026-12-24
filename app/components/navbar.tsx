// app/components/navbar.tsx
"use client";

import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { VisuallyHidden } from "@/components/ui/visually-hidden";
import { Menu, MapPin } from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  return (
    <header className="w-full border-b border-white/[0.07] bg-background/75 text-foreground backdrop-blur-xl supports-[backdrop-filter]:bg-background/60 fixed top-0 z-50">
      <div className="container mx-auto flex h-14 items-center justify-between px-4">
        {/* Logo */}
        <button onClick={() => router.push("/")} className="group flex items-center gap-2.5 font-bold text-xl tracking-tight text-foreground hover:text-gold transition-colors">
          <Image
            src="/cleanwheels-logo.svg"
            alt=""
            width={34}
            height={34}
            priority
            className="h-[34px] w-[34px] transition-transform duration-300 group-hover:rotate-[-8deg]"
          />
          CleanWheels
        </button>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <NavigationMenu>
            <NavigationMenuList className="flex gap-6">
              <NavigationMenuItem>
                <button onClick={() => router.push("/")} className="text-foreground/80 hover:text-gold transition-colors text-sm font-medium">
                  Home
                </button>
              </NavigationMenuItem>

              <NavigationMenuItem>
                {/* Non-modal dropdown prevents scroll hijack */}
                <DropdownMenu modal={false}>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="text-sm font-medium text-foreground/80 hover:text-gold">
                      Packages
                    </Button>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent
                    className="bg-popover/95 text-foreground border border-white/10 backdrop-blur-xl"
                    align="start"
                  >
                    <DropdownMenuItem onClick={() => router.push("/quick-shine")}>
                      QUICK SHINE
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => router.push("/deep-cleaning")}>
                      DEEP CLEANING
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => router.push("/rubbing-polishing")}>
                      RUBBING &amp; POLISHING
                    </DropdownMenuItem>
                    {/* <DropdownMenuItem onClick={() => router.push("/ac-vent-foam-cleaning")}>
                      AC VENT FOAM CLEANING
                    </DropdownMenuItem> */}
                  </DropdownMenuContent>
                </DropdownMenu>
              </NavigationMenuItem>

              <NavigationMenuItem>
                <button onClick={() => router.push("/booking")} className="text-foreground/80 hover:text-gold transition-colors text-sm font-medium">
                  Contact Us
                </button>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Location Badge */}
          <Badge className="flex items-center gap-1 px-3 py-1 text-sm border-gold/30 bg-gold/10 text-gold">
            <MapPin size={14} /> Jaipur
          </Badge>
        </div>

        {/* Mobile Menu */}
        <Sheet>
          <SheetTrigger className="md:hidden" aria-label="Open menu">
            <Menu size={24} />
          </SheetTrigger>
          <SheetContent side="right" className="p-6">
            <VisuallyHidden asChild>
              <SheetTitle>Navigation Menu</SheetTitle>
            </VisuallyHidden>
            <nav className="flex flex-col gap-4 text-lg font-medium">
              <button onClick={() => router.push("/")} className="text-left hover:text-gold transition-colors">Home</button>

              {/* Simple list for mobile (keeps routing client-side, avoids nested dropdown in Sheet) */}
              <div className="flex flex-col gap-2">
                <span className="text-sm uppercase tracking-[0.2em] text-gold/80">Packages</span>
                <button onClick={() => router.push("/quick-shine")} className="text-left hover:text-gold transition-colors">QUICK SHINE</button>
                <button onClick={() => router.push("/deep-cleaning")} className="text-left hover:text-gold transition-colors">DEEP CLEANING</button>
                <button onClick={() => router.push("/rubbing-polishing")} className="text-left hover:text-gold transition-colors">RUBBING &amp; POLISHING</button>
                <button onClick={() => router.push("/ac-vent-foam-cleaning")} className="text-left hover:text-gold transition-colors">AC VENT FOAM CLEANING</button>
              </div>

              <button onClick={() => router.push("/booking")} className="text-left hover:text-gold transition-colors">Contact Us</button>

         
              <Badge className="w-fit flex items-center gap-1 px-3 py-1 text-sm border-gold/30 bg-gold/10 text-gold">
                <MapPin size={14} /> Jaipur
              </Badge>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
