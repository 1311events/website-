import Link from "next/link";
import type { JournalBlock, JournalInline } from "@/lib/journal";

function Inline({ content }: { content: JournalInline[] }) {
  return (
    <>
      {content.map((part, index) => {
        if (typeof part === "string") return <span key={index}>{part}</span>;
        if (part.external) {
          return (
            <a
              key={index}
              href={part.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#AF8858] underline underline-offset-2 hover:text-[#8d6c45]"
            >
              {part.text}
            </a>
          );
        }
        return (
          <Link
            key={index}
            href={part.href}
            className="text-[#AF8858] underline underline-offset-2 hover:text-[#8d6c45]"
          >
            {part.text}
          </Link>
        );
      })}
    </>
  );
}

export default function JournalArticleBody({ blocks }: { blocks: JournalBlock[] }) {
  return (
    <div className="space-y-5">
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2
              key={index}
              className="pt-4 text-2xl text-[#0D0D0C] leading-snug"
              style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
            >
              {block.text}
            </h2>
          );
        }
        if (block.type === "h3") {
          return (
            <h3
              key={index}
              className="pt-2 text-lg text-[#0D0D0C] leading-snug"
              style={{ fontFamily: "var(--font-display)", fontWeight: 400 }}
            >
              {block.text}
            </h3>
          );
        }
        if (block.type === "ul") {
          return (
            <ul
              key={index}
              className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-[#0D0D0C]/70"
              style={{ fontFamily: "var(--font-body)" }}
            >
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        if (block.type === "group") {
          return (
            <div key={index} className="space-y-2">
              <p className="text-sm text-[#0D0D0C]" style={{ fontFamily: "var(--font-body)", fontWeight: 500 }}>
                {block.label}
              </p>
              <ul
                className="list-disc pl-5 space-y-2 text-sm leading-relaxed text-[#0D0D0C]/70"
                style={{ fontFamily: "var(--font-body)" }}
              >
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          );
        }
        return (
          <p
            key={index}
            className="text-sm leading-relaxed text-[#0D0D0C]/70"
            style={{ fontFamily: "var(--font-body)" }}
          >
            <Inline content={block.content} />
          </p>
        );
      })}
    </div>
  );
}
