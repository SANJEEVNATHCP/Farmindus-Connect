"use client";

import Link from "next/link";
import { ArrowLeft, Check, KeyRound, MailCheck, ShieldCheck } from "lucide-react";
import { useState, type FormEvent } from "react";

const content = {
  forgot: { title: "Forgot your password?", copy: "Enter your demo email and we will show the next step.", button: "Send demo link", icon: KeyRound },
  reset: { title: "Reset password", copy: "Choose a new password for this browser-only preview.", button: "Save demo password", icon: ShieldCheck },
  verify: { title: "Verify your account", copy: "Confirm the email address used for your demo workspace.", button: "Verify demo account", icon: MailCheck },
} as const;
export function DemoAuth({ mode }: { mode: keyof typeof content }) { const item = content[mode]; const Icon = item.icon; const [done, setDone] = useState(false); function submit(event: FormEvent) { event.preventDefault(); setDone(true); } return <main className="auth-page"><section className="auth-panel demo-auth-panel">{done ? <div className="success"><span className="success-icon"><Check size={28} /></span><h2>Demo step complete</h2><p className="auth-subtitle">No email was sent and no account was changed. This flow is intentionally local.</p><Link className="button button-primary" href="/signin">Return to sign in</Link></div> : <><Link className="text-link" href="/signin"><ArrowLeft size={14} /> Back to sign in</Link><div className="success-icon" style={{ margin: "28px 0 17px" }}><Icon size={25} /></div><h2>{item.title}</h2><p className="auth-subtitle">{item.copy}</p><div className="demo-label"><ShieldCheck size={14} /> Demo flow: no production authentication endpoint is connected.</div><form onSubmit={submit}><label className="field"><span>{mode === "reset" ? "New password" : "Email address"}</span><input required type={mode === "reset" ? "password" : "email"} placeholder={mode === "reset" ? "6+ character password" : "you@example.com"} minLength={mode === "reset" ? 6 : undefined} /></label><button className="button button-primary full-button">{item.button}</button></form></>}</section></main>; }
