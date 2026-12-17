import { Shield } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          <span className="font-semibold">AI Surveillance System</span>
        </div>
        <p className="text-sm text-muted-foreground text-center">
          Developed for academic demonstration &middot; &copy; 2026
        </p>
      </div>
    </footer>
  );
};

export default Footer;
