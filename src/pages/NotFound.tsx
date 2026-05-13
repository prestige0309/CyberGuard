import { Link } from "react-router-dom";
import { Shield, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-16 bg-gray-50">
      <div className="text-center px-4">
        <div className="font-mono text-8xl font-black text-blue-900 mb-4">404</div>
        <h1 className="text-2xl font-bold mb-3 text-slate-800">Page Not Found</h1>
        <p className="text-slate-500 mb-8">This sector of the network doesn't exist. <br /> Return to secure territory.</p>
        <Link to="/" className="btn-primary inline-flex items-center gap-2">
          <Home size={16} />
          Return Home
        </Link>
      </div>
    </div>
  );
}
