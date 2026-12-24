import type { Topic } from "@/lib/art/lessons/topics";

interface Props {
  topic: Topic;
  /** The picture at the top of the page. Others load as they scroll near. */
  first?: boolean;
  className?: string;
}

/** A lesson's picture. It fills its box and loses only sky when the box is short, never its ground. */
export function LessonArt({ topic, first = false, className = "size-full" }: Props) {
  return (
    // next/image cannot improve an SVG, and would ship a script to try.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/lessons/art/${topic}.svg`}
      alt=""
      draggable={false}
      decoding="async"
      loading={first ? "eager" : "lazy"}
      fetchPriority={first ? "high" : undefined}
      className={`block max-w-none ${className}`}
    />
  );
}
