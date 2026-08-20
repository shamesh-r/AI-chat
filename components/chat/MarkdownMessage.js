"use client";

import { isValidElement, useState } from "react";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import Icon from "../Icon";

function getTextContent(value) {
  if (typeof value === "string" || typeof value === "number") {
    return String(value);
  }

  if (Array.isArray(value)) {
    return value.map(getTextContent).join("");
  }

  if (isValidElement(value)) {
    return getTextContent(value.props.children);
  }

  return "";
}

function CodeBlock({ children }) {
  const [copyState, setCopyState] = useState("idle");
  const codeElement = Array.isArray(children) ? children[0] : children;
  const language =
    codeElement?.props?.className?.match(/language-([\w-]+)/)?.[1] || "code";
  const code = getTextContent(children).replace(/\n$/, "");

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 1600);
    } catch {
      setCopyState("error");
    }
  }

  return (
    <div className="code-block">
      <div className="code-block-toolbar">
        <span>{language}</span>
        <button type="button" onClick={copyCode} aria-label="Copy code">
          <Icon name={copyState === "copied" ? "check" : "content_copy"} />
          {copyState === "copied"
            ? "Copied"
            : copyState === "error"
              ? "Copy failed"
              : "Copy code"}
        </button>
      </div>
      <pre>{children}</pre>
    </div>
  );
}

export default function MarkdownMessage({ content }) {
  return (
    <div className="markdown-response">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
        components={{
          pre: CodeBlock,
          a: ({ children, ...props }) => (
            <a {...props} target="_blank" rel="noreferrer">
              {children}
            </a>
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
