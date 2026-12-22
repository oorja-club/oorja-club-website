import type { Metadata } from "next";
import { AdminClient } from "@/components/admin/AdminClient";

export const metadata: Metadata = {
  title: "Admin Panel | Oorja — BIT Mesra Patna",
  description:
    "Manage Oorja Club batches, batch-wise members, core leadership, achievements, SPARK magazine, and contact details.",
};

export default function AdminPage() {
  return <AdminClient />;
}
