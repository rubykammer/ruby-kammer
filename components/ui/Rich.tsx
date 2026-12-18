import { Fragment, type ReactNode } from "react";

/**
 * Turns "*starred*" words in a text from the language files into styled parts.
 * By default they become <em>, which headings show in the iridescent accent.
 */
export default function Rich({
  text,
  render = (part) => <em>{part}</em>,
}: {
  text: string;
  render?: (part: string) => ReactNode;
}) {
  const parts = text.split(/\*(.+?)\*/);
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>{i % 2 === 1 ? render(part) : part}</Fragment>
      ))}
    </>
  );
}
