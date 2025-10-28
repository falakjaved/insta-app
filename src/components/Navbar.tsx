"use client";
import React from "react";
import Link from "next/link";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function Navbar() {
  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "16px",
        borderBottom: "1px solid #e5e7eb",
        backgroundColor: "#ffffff",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <h1 style={{ fontSize: "24px", fontWeight: "bold" }}>InstaClone</h1>
      <div style={{ display: "flex", gap: "16px" }}>
        <Link href="/">Feed</Link>
        <Link href="/upload">Upload</Link>
        <Link href="/profile">Profile</Link>
        <button
          onClick={() => signOut(auth)}
          style={{
            backgroundColor: "#ef4444",
            color: "#ffffff",
            padding: "6px 12px",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}
