import { COURSE_PARTS } from "@/lib/lessons";

/** A part of the course by the names of its lessons only. The lessons themselves are far too big to send to a browser. */
export interface CoursePart {
  title: string;
  lessons: { slug: string; title: string }[];
}
export const courseParts = (): CoursePart[] => COURSE_PARTS.map(({ title, lessons }) => ({ title, lessons: lessons.map(({ slug, title: name }) => ({ slug, title: name })) }));
