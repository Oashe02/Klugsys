import { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    template: "%s - Admin Univest",
    default: "Admin Univest",
  },
  description: "Admin portal for univest",
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative font-codecPro" dir="ltr">
      {children}
    </div>
  );
}
