"use client";

import { useState } from "react";

export default function CopyEmail({ email }: { email: string }) {
  const [label, setLabel] = useState("Copy email");
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setLabel("Copied");
      setTimeout(() => setLabel("Copy email"), 1800);
    } catch {
      setLabel(email);
    }
  };
  return <button type="button" onClick={copy} className="btn btn-primary cursor-pointer">{label}</button>;
}
