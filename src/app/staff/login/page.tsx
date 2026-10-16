import Link from "next/link";
import { ArrowLeft, LockKeyhole } from "lucide-react";

export default function StaffLoginPage() {
  return <main className="auth-page"><section className="auth-panel" style={{ width: "min(100% - 40px, 470px)", margin: "auto" }}><Link className="text-link" href="/"><ArrowLeft size={14} /> Back to public site</Link><div className="success-icon" style={{ margin: "30px 0 17px" }}><LockKeyhole size={25} /></div><h2>Staff access</h2><p className="auth-subtitle">This restricted route is separate from public registration. Demo credentials only.</p><div className="demo-label">Demo staff access is not connected to a live system.</div><form><div className="field"><label htmlFor="staff-email">Staff email</label><input id="staff-email" type="email" placeholder="staff@example.com" /></div><div className="field" style={{ marginTop: 15 }}><label htmlFor="staff-password">Password</label><input id="staff-password" type="password" placeholder="Enter demo password" /></div><Link className="button button-primary full-button" href="/staff">Enter staff demo</Link></form></section></main>;
}
