/** "482913" as "482 913", with a space that never breaks across lines. */
export const spaced = (code: string): string => `${code.slice(0, 3)}\u00a0${code.slice(3)}`;
