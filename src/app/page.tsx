"use client";
import React, { useEffect, useState } from "react";
import { db, auth } from "@/lib/firebase";
import { collection, query, orderBy, onSnapshot, Timestamp, QueryDocumentSnapshot, DocumentData } from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";
import { useRouter } from "next/navigation";

type Post = {
  id: string;
  user: string;
  caption: string;
  imageUrl: string;
  timestamp: Timestamp;
};

const postFromDoc = (doc: QueryDocumentSnapshot<DocumentData>): Post => {
  const data = doc.data();
  return {
    id: doc.id,
    user: data.user ?? "Unknown",
    caption: data.caption ?? "",
    imageUrl: data.imageUrl ?? "",
    timestamp: data.timestamp ?? Timestamp.now(),
  };
};

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [user] = useAuthState(auth);
  const router = useRouter();

  useEffect(() => {
    if (!user) return router.push("/login");

    const q = query(collection(db, "posts"), orderBy("timestamp", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setPosts(snapshot.docs.map(postFromDoc));
    });

    return () => unsubscribe();
  }, [user, router]);

  return (
    <div className="max-w-2xl mx-auto py-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Instagram Clone Feed</h1>
      {posts.map((post: Post) => (
        <div key={post.id} className="border rounded-lg mb-6 p-4 shadow">
          <p className="font-bold">{post.user}</p>
          {post.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.imageUrl}
              alt={post.caption || "Post Image"}
              className="w-full mt-2 rounded"
            />
          )}
          <p className="mt-2">{post.caption}</p>
        </div>
      ))}
    </div>
  );
}
