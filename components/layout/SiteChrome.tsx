import { AnnouncementBar } from "./AnnouncementBar";
import { Header } from "./Header";
import { Footer } from "./Footer";

interface SiteChromeProps {
  children: React.ReactNode;
  showAnnouncement?: boolean;
}

export function SiteChrome({
  children,
  showAnnouncement = true,
}: SiteChromeProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {showAnnouncement && <AnnouncementBar />}
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

