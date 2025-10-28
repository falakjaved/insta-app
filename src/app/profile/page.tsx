"use client";
import React, { useEffect, useState } from "react";
import { db, auth } from "@/lib/firebase";
import {
  collection,
  query,
  where,
  orderBy,
  onSnapshot,
  QueryDocumentSnapshot,
  DocumentData,
} from "firebase/firestore";
import { useAuthState } from "react-firebase-hooks/auth";
import { useRouter } from "next/navigation";

type Post = {
  id: string;
  caption: string;
  imageUrl: string;
};

// Helper to safely convert Firestore doc to Post
const postFromDoc = (doc: QueryDocumentSnapshot<DocumentData>): Post => {
  const data = doc.data();
  return {
    id: doc.id,
    caption: data.caption ?? "",
    imageUrl: data.imageUrl ?? "",
  };
};

export default function ProfilePage() {
  const [user, loading] = useAuthState(auth);
  const [posts, setPosts] = useState<Post[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (!user && !loading) return router.push("/login");

    if (user) {
      const q = query(
        collection(db, "posts"),
        where("user", "==", user.email),
        orderBy("timestamp", "desc")
      );
      const unsubscribe = onSnapshot(q, (snapshot) => {
        setPosts(snapshot.docs.map(postFromDoc));
      });
      return () => unsubscribe();
    }
  }, [user, loading, router]);

  if (loading) return <p>Loading...</p>;
  if (!user) return null;

  return (
    <div style={{ maxWidth: "768px", margin: "0 auto", padding: "24px" }}>
      <h1 style={{ fontSize: "24px", fontWeight: "bold", marginBottom: "16px" }}>
        {user.email}&apos;s Profile
      </h1>
      {posts.map((post) => (
        <div
          key={post.id}
          style={{
            border: "1px solid #ccc",
            borderRadius: "8px",
            padding: "12px",
            marginBottom: "16px",
          }}
        >
          {post.imageUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={post.imageUrl}
              alt={post.caption || "Post Image"}
              style={{ width: "100%", borderRadius: "8px" }}
            />
          )}
          <p style={{ marginTop: "8px" }}>{post.caption}</p>
        </div>
      ))}
    </div>
  );
}
