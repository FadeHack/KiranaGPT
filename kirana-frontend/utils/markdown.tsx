/**
 * Simple Markdown Renderer for WhatsApp-style messages
 * Handles bold, lists, and line breaks
 */

import React from 'react';

/**
 * Parse and render markdown text for WhatsApp messages
 * Supports:
 * - **bold** text
 * - * list items
 * - Line breaks
 * - Emojis
 */
export function renderMarkdown(text: string): React.ReactNode[] {
  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];

  lines.forEach((line, lineIndex) => {
    const key = `line-${lineIndex}`;

    // Handle list items (starts with * or - )
    const listMatch = line.match(/^[\s]*[\*\-]\s+(.+)$/);
    if (listMatch) {
      const content = listMatch[1];
      elements.push(
        <div key={key} className="flex gap-2 my-1">
          <span className="opacity-70">•</span>
          <span>{parseInlineFormatting(content)}</span>
        </div>
      );
      return;
    }

    // Regular line
    if (line.trim()) {
      elements.push(
        <div key={key} className="my-1">
          {parseInlineFormatting(line)}
        </div>
      );
    } else {
      // Empty line - add spacing
      elements.push(<div key={key} className="h-2" />);
    }
  });

  return elements;
}

/**
 * Parse inline formatting (bold, etc.)
 */
function parseInlineFormatting(text: string): React.ReactNode[] {
  const parts: React.ReactNode[] = [];
  let currentIndex = 0;
  let partIndex = 0;

  // Regex to find **bold** text
  const boldRegex = /\*\*(.+?)\*\*/g;
  let match;

  while ((match = boldRegex.exec(text)) !== null) {
    // Add text before the match
    if (match.index > currentIndex) {
      parts.push(
        <span key={`text-${partIndex++}`}>
          {text.substring(currentIndex, match.index)}
        </span>
      );
    }

    // Add bold text
    parts.push(
      <strong key={`bold-${partIndex++}`} className="font-semibold">
        {match[1]}
      </strong>
    );

    currentIndex = match.index + match[0].length;
  }

  // Add remaining text
  if (currentIndex < text.length) {
    parts.push(
      <span key={`text-${partIndex++}`}>
        {text.substring(currentIndex)}
      </span>
    );
  }

  return parts.length > 0 ? parts : [text];
}
