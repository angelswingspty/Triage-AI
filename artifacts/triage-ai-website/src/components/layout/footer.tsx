import { Link, useLocation } from "wouter";
import triageLogo from "@assets/triage_ai_transparent_1781808689258.png";

function useAnchorNav() {
  const [location, setLocation] = useLocation();

  return (anchor: string | null) => {
    if (!anchor) {
      if (location !== "/") setLocation("/");
      else window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (location !== "/") {
      setLocation("/");
      setTimeout(() => {
        document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else {
      document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
    }
  };
}

export function Footer() {
  const navigateTo = useAnchorNav();

  const anchorLink = (label: string, anchor: string | null, testId?: string) => (
    <a
      href={anchor ? `/#${anchor}` : "/"}
      data-testid={testId}
      onClick={(e) => { e.preventDefault(); navigateTo(anchor); }}
      className="text-gray-600 hover:text-primary transition-colors text-sm cursor-pointer"
    >
      {label}
    </a>
  );

  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <img src={triageLogo} alt="Triage AI Logo" className="h-20 w-auto opacity-80 hover:opacity-100 transition-opacity" />
            </Link>
            <p className="text-gray-600 max-w-sm mb-6 leading-relaxed">
              Triage AI — Transforming Clinical Conversations into Clinical Intelligence. The next generation of AI-powered clinical decision support.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Platform</h4>
            <ul className="space-y-3">
              <li>{anchorLink("How it Works", "platform", "footer-link-platform")}</li>
              <li>{anchorLink("Core Features", "solutions", "footer-link-solutions")}</li>
              <li>{anchorLink("Technology", "technology", "footer-link-technology")}</li>
              <li>
                <Link href="/download" className="text-gray-600 hover:text-primary transition-colors text-sm" data-testid="footer-link-download">
                  Download
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-3">
              <li>{anchorLink("About Us", "about", "footer-link-about")}</li>
              <li>{anchorLink("For Hospitals", "hospitals", "footer-link-hospitals")}</li>
              <li>{anchorLink("Contact", "contact", "footer-link-contact")}</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Triage AI, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Privacy Policy</a>
            <a href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Terms of Service</a>
            {anchorLink("Contact", "contact", "footer-link-contact-bottom")}
          </div>
        </div>
      </div>
    </footer>
  );
}
