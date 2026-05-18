import { Link } from "react-router-dom";
import { Shield, Github, Twitter, Linkedin, Heart } from "lucide-react";

const footerLinks = {
  Product: [
    { label: "Risk Assessment", href: "/assessment" },
    { label: "Threat Library", href: "/threats" },
    { label: "Protection Tips", href: "/tips" },
    { label: "Dashboard", href: "/dashboard" },
  ],
  Resources: [
    { label: "Cyber News", href: "/news" },
    { label: "NIST Cybersecurity", href: "#" },
    { label: "CISA Alerts", href: "#" },
    { label: "HaveIBeenPwned", href: "#" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "#" },
    { label: "Terms of Service", href: "#" },
    { label: "Cookie Policy", href: "#" },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 mt-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2.5 mb-4">
              <Shield size={28} className="text-blue-900" />
              <span className="text-xl font-bold text-slate-800">
                Cyber<span className="text-blue-900">Guard</span>
              </span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 max-w-sm">
              Empowering individuals with cybersecurity knowledge, risk awareness,
              and actionable protection strategies to defend their digital lives.
            </p>
            <div className="flex items-center gap-3">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 rounded-lg flex items-center justify-center text-slate-400 hover:text-blue-900 transition-all duration-200 border border-gray-200 hover:border-blue-200 hover:bg-blue-50"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-slate-800 font-semibold mb-4 text-sm uppercase tracking-wider">
                {category}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-slate-500 hover:text-blue-900 text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-slate-400 text-sm font-mono">
            © 2025 CyberGuard. All rights reserved.
          </div>
          {/* <div className="flex items-center gap-1.5 text-slate-400 text-sm">
            <span>Built with</span>
            <Heart size={13} className="text-red-500 fill-red-500" />
            <span>for a safer internet</span>
          </div> */}
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-slate-400 text-xs font-mono">All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
