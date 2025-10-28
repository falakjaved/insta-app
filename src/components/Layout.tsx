"use client";
import React, { ReactNode } from "react";
import Navbar from "./Navbar";

type Props = {
  children: ReactNode;
};

export default function Layout({ children }: Props) {
  return (
    <div>
      <Navbar />
      <main className="max-w-2xl mx-auto py-6">{children}</main>
    </div>
  );
}
