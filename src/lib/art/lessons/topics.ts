/** The colors of every lesson topic, and which topic each lesson belongs to. Safe to use in the browser. */

export interface TopicLook {
  /** Top of the picture, shown until it has loaded. The title sits on it. */
  sky: string;
  /** The deep color the picture runs down into. Graphs and sliders sit here, in white. */
  ground: string;
  /** The lit line on top of the ground. */
  edge: string;
  /** The title and header, over the sky. */
  title: string;
}

const look = (sky: string, ground: string, edge: string, title = "#FFFFFF"): TopicLook => ({ sky, ground, edge, title });

export const TOPICS = {
  heat: look("#3A1744", "#2A1030", "#8A3B4E"),
  motion: look("#43377F", "#3B2A66", "#8A5FA0"),
  slopes: look("#1E4C86", "#143A66", "#CFE6F5"),
  spin: look("#5A1650", "#320F38", "#C9417A"),
  swing: look("#FBD48A", "#173F3C", "#4F9F7C", "#3A230C"),
  space: look("#1B1759", "#15123F", "#3B339A"),
  relativity: look("#122A5C", "#0D1C44", "#4C6FC4"),
  chance: look("#0E4B45", "#0A3431", "#D9A441"),
  light: look("#0F4C63", "#0A3546", "#E0A860"),
  sky: look("#1D5A9A", "#153B57", "#7FC3A6"),
  radio: look("#134A55", "#0D3138", "#4FA38F"),
  sound: look("#4A1220", "#33100F", "#C9803F"),
  water: look("#0F6478", "#083F49", "#8FE3D6"),
  storm: look("#26304F", "#161F38", "#5E7699"),
  magnet: look("#123E57", "#0C2C40", "#5FA8BF"),
  power: look("#152650", "#101A3D", "#5B78B8"),
  crystal: look("#2B1B57", "#1B1140", "#8E6FE0"),
  quantum: look("#1A1E55", "#121540", "#7D7BEA"),
  atom: look("#0D3B52", "#09283A", "#3F9DB0"),
  engine: look("#F9D98A", "#46260F", "#A8662B", "#3A230C"),
} satisfies Record<string, TopicLook>;

export type Topic = keyof typeof TOPICS;
