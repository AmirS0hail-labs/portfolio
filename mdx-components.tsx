import type { MDXComponents } from "mdx/types";

/**
 * MDX component overrides for custom rendering of markdown elements.
 * This file is required by @next/mdx and must be at the project root.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => (
      <h1 className="text-4xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 mt-12 mb-4">
        {children}
      </h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 mt-10 mb-3">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-xl font-semibold text-neutral-900 dark:text-neutral-100 mt-8 mb-2">
        {children}
      </h3>
    ),
    p: ({ children }) => (
      <p className="text-lg leading-relaxed text-neutral-700 dark:text-neutral-300 mb-4">
        {children}
      </p>
    ),
    ul: ({ children }) => (
      <ul className="list-disc list-inside text-lg text-neutral-700 dark:text-neutral-300 mb-4 space-y-1">
        {children}
      </ul>
    ),
    ol: ({ children }) => (
      <ol className="list-decimal list-inside text-lg text-neutral-700 dark:text-neutral-300 mb-4 space-y-1">
        {children}
      </ol>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-2 border-neutral-300 dark:border-neutral-600 pl-4 italic text-neutral-600 dark:text-neutral-400 my-4">
        {children}
      </blockquote>
    ),
    code: ({ children }) => (
      <code className="bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 px-1.5 py-0.5 rounded text-sm font-mono">
        {children}
      </code>
    ),
    pre: ({ children }) => (
      <pre className="bg-neutral-950 dark:bg-neutral-900 text-neutral-100 rounded-lg p-4 overflow-x-auto my-6 text-sm leading-relaxed font-mono">
        {children}
      </pre>
    ),
    a: ({ href, children }) => (
      <a
        href={href}
        className="text-neutral-900 dark:text-neutral-100 underline underline-offset-4 decoration-neutral-400 dark:decoration-neutral-500 hover:decoration-neutral-900 dark:hover:decoration-neutral-100 transition-colors"
        target={href?.startsWith("http") ? "_blank" : undefined}
        rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    ),
    hr: () => (
      <hr className="border-neutral-200 dark:border-neutral-700 my-8" />
    ),
    table: ({ children }) => (
      <div className="overflow-x-auto my-6">
        <table className="w-full text-left text-sm">{children}</table>
      </div>
    ),
    th: ({ children }) => (
      <th className="border-b border-neutral-300 dark:border-neutral-600 py-2 pr-4 font-semibold text-neutral-900 dark:text-neutral-100">
        {children}
      </th>
    ),
    td: ({ children }) => (
      <td className="border-b border-neutral-200 dark:border-neutral-700 py-2 pr-4 text-neutral-700 dark:text-neutral-300">
        {children}
      </td>
    ),
    ...components,
  };
}
