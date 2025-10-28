/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";

type Props = {
  user: string;
  caption: string;
  imageUrl: string;
};

export default function PostCard({ user, caption, imageUrl }: Props) {
  return (
    <div className="border rounded-lg mb-6 p-4 shadow">
      <p className="font-bold">{user}</p>
      <img src={imageUrl} className="w-full mt-2 rounded" />
      <p className="mt-2">{caption}</p>
    </div>
  );
}
