import type { Topic } from "@/lib/art/lessons/topics";

/** A stretch of the journey: a few lessons that belong together, in course order. */
interface Chapter {
  title: string;
  picture: Topic;
  lessons: number;
}

const chapter = (title: string, picture: Topic, lessons: number): Chapter => ({ title, picture, lessons });

/** The chapters of each part. A test checks that they add up to the whole course. */
export const CHAPTERS: Chapter[][] = [
  [
    chapter("First ideas", "heat", 7),
    chapter("Motion and forces", "motion", 7),
    chapter("Space and time", "relativity", 3),
    chapter("Turning and swinging", "swing", 8),
    chapter("Light", "light", 11),
    chapter("A first look at the quantum world", "quantum", 2),
    chapter("Heat", "engine", 8),
    chapter("Sound and waves", "sound", 6),
  ],
  [
    chapter("Electric charge", "storm", 12),
    chapter("Magnets and electric power", "magnet", 6),
    chapter("Waves and moving charges", "radio", 11),
    chapter("Inside materials", "crystal", 10),
    chapter("Water, and curved space", "water", 3),
  ],
  [
    chapter("The strange rules", "atom", 8),
    chapter("Two states at a time", "chance", 4),
    chapter("Electrons at work", "power", 4),
    chapter("The big picture", "space", 5),
  ],
];
