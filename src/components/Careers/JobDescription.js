import { Fragment } from 'react';

/**
 * A job's description on /careers, kept as the owner wrote it: a "Heading:" line starts a titled list, "- item" lines
 * are that list, any other line is a paragraph.
 */
export function jobBlocks(text) {
  const blocks = [];
  for (const raw of text.split('\n')) {
    const line = raw.trim();
    const last = blocks[blocks.length - 1];
    if (!line) continue;
    if (line.endsWith(':')) blocks.push({ title: line.slice(0, -1), items: [] });
    else if (!line.startsWith('-')) blocks.push({ text: line });
    else if (last?.items) last.items.push(line.slice(1).trim());
    else blocks.push({ items: [line.slice(1).trim()] });
  }
  return blocks;
}

export default function JobDescription({ text }) {
  return (
    <div className="viec-ta">
      {jobBlocks(text).map((block, i) =>
        block.text ? (
          <p key={i}>{block.text}</p>
        ) : (
          <Fragment key={i}>
            {block.title && <h3>{block.title}</h3>}
            {block.items.length > 0 && (
              <ul>
                {block.items.map((item, j) => (
                  <li key={j}>{item}</li>
                ))}
              </ul>
            )}
          </Fragment>
        )
      )}
    </div>
  );
}
