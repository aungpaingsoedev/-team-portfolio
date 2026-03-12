import Link from "next/link";
import { Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto py-5 px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex space-x-6 md:order-2">
            <a
              href="https://www.facebook.com/apexone.dev"
              target="_blank"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="sr-only">Facebook</span>
              <Facebook className="h-6 w-6" />
            </a>
            <a
              href="https://www.youtube.com/@apexonemm"
              target="_blank"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <span className="sr-only">Youtube</span>
              <Youtube className="h-6 w-6" />
            </a>
          </div>
          <p className="mt-8 text-base text-muted-foreground md:mt-0 md:order-1">
            &copy; 2025 ApexOne, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
