import type { Metadata } from "next";
import Link from "next/link";
import { Sprout } from "lucide-react";
import { AdminLoginForm } from "@/components/admin-login-form";

export const metadata: Metadata = { title: "Admin Sign In", robots: { index: false, follow: false } };

export default function AdminLoginPage() {
  return (
    <section className="admin-login-page">
      <div className="admin-login-card">
        <span className="admin-login-mark"><Sprout size={28} strokeWidth={1.4} /></span>
        <p className="admin-kicker">Maali At Home</p>
        <h1>Admin sign in</h1>
        <p>Manage consultation requests, customer stories and website content.</p>
        <AdminLoginForm />
        <Link className="text-link" href="/">Return to website</Link>
      </div>
    </section>
  );
}
