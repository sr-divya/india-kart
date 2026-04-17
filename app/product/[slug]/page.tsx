"use client";

import { Params } from "next/dist/server/request/params";

export default async function BlogPost({ params }: { params: { slug: string } }) {
      const { slug } = await params;
    const decodedId = decodeURIComponent(slug);
    
    return <h1>Blog: {decodedId}</h1>;
}
