import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ArrowDown, ArrowRight, LayoutGrid, LockKeyhole } from "lucide-react";
import Link from "next/link";
import InstallPWA from "./install-pwa";
import { FaGithub } from "react-icons/fa";

const HomePageMenu = () => {
  return (
    <Sheet>
      <SheetTrigger
        render={
          <Button variant="default" className=" px-3 cursor-pointer">
            <LayoutGrid className="w-6! h-6!" />
          </Button>
        }
      />
      <SheetContent>
        <SheetHeader>
          <SheetTitle>
            <Link
              href="/"
              className="flex items-center gap-3"
              aria-label="ENV Locker home"
            >
              <span className="flex size-9 items-center justify-center rounded-md border border-border bg-card text-foreground">
                <LockKeyhole className="size-4" />
              </span>
              <span className="font-heading text-lg font-semibold tracking-tight">
                ENV Locker<span className="text-muted-foreground">.</span>
              </span>
            </Link>
          </SheetTitle>
        </SheetHeader>

        <div className=" px-8">
          <nav
            className="items-start gap-8 text-sm text-muted-foreground flex flex-col"
            aria-label="Main navigation"
          >
            <a className="transition hover:text-foreground" href="#features">
              Features
            </a>
            <a className="transition hover:text-foreground" href="#workflow">
              How it works
            </a>
            <a className="transition hover:text-foreground" href="#pricing">
              Pricing
            </a>
            <a className="transition hover:text-foreground" href="#principles">
              Our approach
            </a>
          </nav>

          <div className=" mt-20 flex flex-col gap-4">
            <Link
              href="/access"
              className="block py-2 text-sm text-white font-semibold transition hover:text-foreground"
            >
              SignIn
            </Link>
            <Link
              href="/console"
              className="inline-flex justify-center h-10 items-center gap-2 bg-primary px-4 text-xs font-semibold uppercase tracking-widest text-primary-foreground transition hover:opacity-85"
            >
              Open your locker <ArrowRight className="size-3.5" />
            </Link>

            <InstallPWA />
          </div>
        </div>

        <SheetFooter>
          <div className="flex flex-col items-start justify-start gap-5 py-7 text-xs text-muted-foreground ">
            <p>
              One secure home for the environment variables behind your apps.
            </p>
            <a
              href="https://rolstudiobangladesh.vercel.app/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-start gap-2 transition hover:text-foreground"
            >
              <FaGithub className="size-3.5" /> Built by ROL Studio Bangladesh{" "}
              <ArrowDown className="size-3" />
            </a>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default HomePageMenu;
