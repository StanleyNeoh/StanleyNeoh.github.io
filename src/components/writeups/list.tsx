import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectPreview } from "@/components/project-preview";
import type { Writeup } from "@/lib/writeups/catalog";
import "./list.css";

export function WriteupList({ posts, recent = false }: { posts: Writeup[]; recent?: boolean }) {
  const Title = recent ? "h3" : "h2";
  return (
    <ul className="post-list">
      {posts.map((info) => (
        <li key={info.slug}>
          <Link href={info.path} prefetch={false} className="post-row grid items-center">
            {recent && <ProjectPreview info={info} />}
            <div className="post-meta flex items-center">
              {info.project && <span>{info.project}</span>}
              <time dateTime={info.month}>{info.monthLabel}</time>
            </div>
            <Title>{info.title}</Title>
            <ArrowRight size={18} strokeWidth={1.6} />
          </Link>
        </li>
      ))}
    </ul>
  );
}
