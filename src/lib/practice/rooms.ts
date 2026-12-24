/** The rooms of the practice room: their names, what each is for, and the colors of their pictures. Safe to use in the browser. */
export type RoomId = "problems" | "sizes" | "cannot" | "believe" | "say" | "formulas" | "worksheet" | "safe";

export interface RoomLook {
  id: RoomId;
  title: string;
  /** What it is for, in one line. */
  line: string;
  /** Top of its picture, where the title sits. */
  sky: string;
  /** The deep color the picture runs down into. White text stands on it. */
  ground: string;
  /** The title and header over the sky. */
  ink: string;
}

const WHITE = "#FFFFFF";
const room = (id: RoomId, title: string, line: string, sky: string, ground: string, ink = WHITE): RoomLook => ({ id, title, line, sky, ground, ink });

export const ROOMS: Record<RoomId, RoomLook> = {
  problems: room("problems", "Endless problems", "New ones as often as you like. Finding out what each one is about is part of the work.", "#14505A", "#0C333B"),
  sizes: room("sizes", "How big is it?", "Guess the size of anything, from an atom to a star, with sums you can do in your head.", "#231A5C", "#17113F"),
  cannot: room("cannot", "Which one cannot be right?", "Catch a wrong formula by its units, or by trying an extreme case.", "#6B2418", "#3E130C"),
  believe: room("believe", "Do you believe it?", "Some of it sounds right and is wrong. Some sounds wrong and is true.", "#111733", "#2B3350"),
  say: room("say", "Say it simply", "Explain an idea to a friend. What you cannot say simply, you have not understood yet.", "#F6C987", "#23402F", "#33200A"),
  formulas: room("formulas", "The formula collection", "Every formula worth keeping, with what its letters mean and when it holds.", "#0F4A46", "#0A3230"),
  worksheet: room("worksheet", "Print a worksheet", "New problems on paper, with room to work and the answers on a page of their own.", "#1F6B62", "#123F3A"),
  safe: room("safe", "Keep my progress safe", "Put everything you have done into a file, and take it to another device.", "#1C4C7A", "#112F4E"),
};
export const roomArt = (id: RoomId): string => `/practice/art/${id}.svg`;
