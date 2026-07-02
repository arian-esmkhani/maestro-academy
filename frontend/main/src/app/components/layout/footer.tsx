import { Github, Twitter, Youtube } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="bg-muted text-muted-foreground border-t">
      <div className="container mx-auto px-4 md:px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">Harmonia Hub</h3>
            <p className="text-sm leading-relaxed">
              Your gateway to musical mastery. Learn, play, and grow with us.
            </p>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/courses" className="hover:text-primary transition-colors duration-200">
                  Courses
                </Link>
              </li>
              <li>
                <Link href="/instruments" className="hover:text-primary transition-colors duration-200">
                  Instruments
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-primary transition-colors duration-200">
                  About Us
                </Link>
              </li>
            </ul>
          </div>
          
          <div className="space-y-2">
            <h3 className="text-lg font-semibold text-foreground">Connect</h3>
            <div className="flex space-x-3">
              <Link 
                href="#" 
                aria-label="Twitter" 
                className="hover:text-primary transition-colors duration-200 p-1"
              >
                <Twitter className="h-5 w-5" />
              </Link>
              <Link 
                href="#" 
                aria-label="GitHub" 
                className="hover:text-primary transition-colors duration-200 p-1"
              >
                <Github className="h-5 w-5" />
              </Link>
              <Link 
                href="#" 
                aria-label="YouTube" 
                className="hover:text-primary transition-colors duration-200 p-1"
              >
                <Youtube className="h-5 w-5" />
              </Link>
            </div>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t text-center">
          <p className="text-xs text-muted-foreground">
            &copy; {currentYear} Harmonia Hub. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}