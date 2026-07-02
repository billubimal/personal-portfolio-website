import { NextResponse } from "next/server";
import { blogPosts } from "@/data/site";

export async function GET() {
  return NextResponse.json({ posts: blogPosts });
}
