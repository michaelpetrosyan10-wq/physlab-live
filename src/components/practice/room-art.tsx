import { roomArt, type RoomId } from "@/lib/practice/rooms";

/** The picture of a room. It fills its box and loses only sky when the box is short, never its ground. */
export function RoomArt({ room, first = false, className = "size-full" }: { room: RoomId; first?: boolean; className?: string }) {
  return (
    // next/image cannot improve an SVG, and would ship a script to try.
    // eslint-disable-next-line @next/next/no-img-element
    <img src={roomArt(room)} alt="" draggable={false} decoding="async" loading={first ? "eager" : "lazy"} className={`block max-w-none ${className}`} />
  );
}
