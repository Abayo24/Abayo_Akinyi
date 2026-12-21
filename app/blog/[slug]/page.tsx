import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Clock } from "lucide-react";
import { WhatsAppIcon } from "@/components/whatsapp-icon";
import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/lib/data";
import { formatDate, getPost, posts, readMinutes, type Block } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  const images = [{ url: post.image, width: 1200, height: 630, alt: post.imageAlt }];
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      authors: [profile.name],
      images,
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images },
  };
}

function Text({ children }: { children: string }) {
  return children.split(/`([^`]+)`/).map((part, i) =>
    i % 2 ? (
      <code key={i} className="break-words rounded bg-white/[0.07] px-1.5 py-0.5 font-mono text-[0.85em] text-white">
        {part}
      </code>
    ) : (
      part
    )
  );
}

function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "h2":
      return <h2 className="pt-6 font-display text-2xl text-white md:text-3xl">{block.text}</h2>;
    case "list":
      return (
        <ul className="space-y-3">
          {block.items.map((item) => (
            <li key={item} className="flex gap-3">
              <span aria-hidden="true" className="text-signal-400">
                —
              </span>
              <span className="min-w-0">
                <Text>{item}</Text>
              </span>
            </li>
          ))}
        </ul>
      );
    case "code":
      return (
        <pre
          tabIndex={0}
          className="glass overflow-x-auto rounded-2xl p-5 font-mono text-[13px] leading-relaxed text-mist-200"
        >
          <code>{block.code}</code>
        </pre>
      );
    default:
      return (
        <p>
          <Text>{block.text}</Text>
        </p>
      );
  }
}

export default async function ArticlePage({ params }: Props) {
  const post = getPost((await params).slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    image: `${profile.site}${post.image}`,
    mainEntityOfPage: `${profile.site}/blog/${post.slug}`,
    author: { "@type": "Person", name: profile.name, url: profile.site },
  };

  return (
    <div className="min-h-screen bg-grid-glow">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <header className="container-px mx-auto flex max-w-3xl items-center justify-between py-6">
        <Link href="/" className="font-display text-lg font-medium tracking-tight text-white">
          Abayo<span className="text-signal-400">.</span>
        </Link>
        <Link
          href="/#blog"
          className="flex items-center gap-1.5 text-sm text-mist-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> All writing
        </Link>
      </header>

      <main className="container-px mx-auto max-w-3xl pb-28 pt-8">
        <article>
          <p className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs text-mist-400">
            <time dateTime={post.date}>{formatDate(post.date)}</time>
            <span className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" /> {readMinutes(post)} min read
            </span>
          </p>
          <h1 className="mt-4 font-display text-3xl font-medium leading-tight tracking-tight text-white md:text-5xl">
            {post.title}
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-mist-400">{post.excerpt}</p>

          <div className="relative mt-10 aspect-[1200/630] overflow-hidden rounded-3xl border border-white/10 bg-ink-800">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              sizes="(min-width: 768px) 688px, 100vw"
              className="object-cover"
            />
          </div>

          <div className="mt-12 space-y-6 text-base leading-relaxed text-mist-200 md:text-lg md:leading-relaxed">
            {post.body.map((block, i) => (
              <BlockView key={i} block={block} />
            ))}
          </div>
        </article>

        <div className="glass mt-16 flex flex-col items-start gap-5 rounded-3xl p-6 sm:flex-row sm:items-center sm:justify-between md:p-8">
          <div>
            <p className="font-display text-xl text-white">Working on something similar?</p>
            <p className="mt-1 text-sm text-mist-400">Tell me about it. I usually reply within a day.</p>
          </div>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ className: "shrink-0" })}
          >
            <WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp
          </a>
        </div>

        <nav aria-label="More articles" className="mt-16">
          <h2 className="eyebrow">Keep reading</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {posts
              .filter((other) => other.slug !== post.slug)
              .map((other) => (
                <li key={other.slug}>
                  <Link
                    href={`/blog/${other.slug}`}
                    className="glass glass-hover flex h-full items-start justify-between gap-3 rounded-2xl p-5 text-white"
                  >
                    <span className="font-display leading-snug">{other.title}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-signal-400" />
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </main>
    </div>
  );
}
