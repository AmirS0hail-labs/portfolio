"use client";

/**
 * CodeBlock — Syntax-highlighted code block with copy-to-clipboard button.
 *
 * Client component for the copy interaction.
 * Uses a monospace font and a dark background for universal readability.
 *
 * @example
 * <CodeBlock
 *   code={`const greeting = "Hello";`}
 *   language="typescript"
 *   filename="example.ts"
 * />
 */

import { useState } from "react";

interface CodeBlockProps {
  /** The code string to display */
  code: string;
  /** Programming language (displayed as label) */
  language?: string;
  /** Optional filename displayed above the code block */
  filename?: string;
}

export function CodeBlock({ code, language, filename }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 rounded-lg border border-neutral-200 dark:border-neutral-800 overflow-hidden">
      {/* Header bar with filename/language and copy button */}
      <div className="flex items-center justify-between bg-neutral-100 dark:bg-neutral-800 px-4 py-2">
        <span className="text-xs text-neutral-500 dark:text-neutral-400 font-mono">
          {filename || language || "code"}
        </span>
        <button
          onClick={handleCopy}
          className="text-xs text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-100 transition-colors"
          aria-label="Copy code to clipboard"
        >
          {copied ? "Copied!" : "Copy"}
        </button>
      </div>

      {/* Code content */}
      <pre className="bg-neutral-950 dark:bg-neutral-900 p-4 overflow-x-auto text-sm leading-relaxed">
        <code className="text-neutral-100 font-mono">{code}</code>
      </pre>
    </div>
  );
}
