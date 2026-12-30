import Link from 'next/link';
import { Fragment } from 'react';

const LINK = /\[([^\]]+)\]\((\/[^)\s]*)\)/g;

/** Plain copy in which `[link text](/path)` becomes a link to another page of this site. */
export function RichText({ text }: { text: string }) {
  // Splitting on two capture groups gives: text, label, path, text, label, path, …, text.
  const parts = text.split(LINK);
  return parts.map((part, i) => {
    if (i % 3 === 0) return <Fragment key={i}>{part}</Fragment>;
    if (i % 3 === 2) return null;
    return (
      <Link key={i} href={parts[i + 1]} className="font-medium text-primary underline underline-offset-2 hover:text-primary-hover">
        {part}
      </Link>
    );
  });
}
