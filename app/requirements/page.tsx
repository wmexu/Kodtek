import type { Metadata } from "next";
import { SITE_URL } from "@/lib/config";
import { RequirementsClient } from "@/components/RequirementsClient";

export const metadata: Metadata = {
  title: "Technical Requirements",
  description:
    "Windows x64 workstation prerequisites, internet connection, stabilized external power for coding, supported DoIP/SD Connect/VXDIAG interfaces, hours, payment, and refund policy.",
  alternates: {
    canonical: "/requirements",
  },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/requirements`,
    title: "Kodtek | Technical Requirements",
    description:
      "Workstation OS prerequisites, internet requirements, external battery support, supported interfaces, and scheduling policy.",
  },
};

export default function RequirementsPage() {
  return <RequirementsClient />;
}
