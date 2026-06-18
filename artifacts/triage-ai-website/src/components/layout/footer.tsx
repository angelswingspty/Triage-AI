import { Link } from "wouter";
import triageLogo from "@assets/triage_ai_transparent_1781806746040.png";

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <img src={triageLogo} alt="Triage AI Logo" className="h-8 w-auto opacity-80 hover:opacity-100 transition-opacity" />
            </Link>
            <p className="text-gray-600 max-w-sm mb-6 leading-relaxed">
              Triage AI — Transforming Clinical Conversations into Clinical Intelligence. The next generation of AI-powered clinical decision support.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Platform</h4>
            <ul className="space-y-3">
              <li><Link href="/#platform" className="text-gray-600 hover:text-primary transition-colors text-sm">How it Works</Link></li>
              <li><Link href="/#solutions" className="text-gray-600 hover:text-primary transition-colors text-sm">Core Features</Link></li>
              <li><Link href="/#technology" className="text-gray-600 hover:text-primary transition-colors text-sm">Technology</Link></li>
              <li><Link href="/download" className="text-gray-600 hover:text-primary transition-colors text-sm">Download</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-gray-900 mb-4">Company</h4>
            <ul className="space-y-3">
              <li><Link href="/#about" className="text-gray-600 hover:text-primary transition-colors text-sm">About Us</Link></li>
              <li><Link href="/#hospitals" className="text-gray-600 hover:text-primary transition-colors text-sm">For Hospitals</Link></li>
              <li><Link href="/#contact" className="text-gray-600 hover:text-primary transition-colors text-sm">Contact</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            &copy; {new Date().getFullYear()} Triage AI, Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Terms of Service</Link>
            <Link href="/#contact" className="text-sm text-gray-500 hover:text-gray-900 transition-colors">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
