/**
 * The console wordmark.
 *
 * Rendered with half-block characters so each letter is two pixel rows tall in
 * one character cell, and coloured with a horizontal gradient across the
 * UcokJr teal-cyan range. The caller decides whether to print it: a
 * non-colour terminal, or one narrower than the wordmark, should skip it.
 *
 * Glyphs come from figlet's `ansi_shadow` face, the same face the upstream
 * wordmark used, so the two letterforms sit on identical metrics.
 */

const WORDMARK: readonly string[] = [
  "██╗   ██╗ ██████╗ ██████╗ ██╗  ██╗     ██╗██████╗ ",
  "██║   ██║██╔════╝██╔═══██╗██║ ██╔╝     ██║██╔══██╗",
  "██║   ██║██║     ██║   ██║█████╔╝      ██║██████╔╝",
  "██║   ██║██║     ██║   ██║██╔═██╗ ██   ██║██╔══██╗",
  "╚██████╔╝╚██████╗╚██████╔╝██║  ██╗╚█████╔╝██║  ██║",
  " ╚═════╝  ╚═════╝ ╚═════╝ ╚═╝  ╚═╝ ╚════╝ ╚═╝  ╚═╝",
];

/** Teal-cyan gradient: dim at the edges, brighter through the middle. */
const GRADIENT: readonly [number, number, number][] = [
  [70, 110, 160],
  [80, 170, 210],
  [120, 220, 240],
  [80, 170, 210],
  [70, 110, 160],
];

const RESET = "\u001b[0m";

/**
 * Returns the wordmark lines with per-column colour, or an empty array when the
 * terminal is too narrow or colour is disabled.
 */
export function renderWordmark(columns = process.stdout.columns ?? 80): string[] {
  if (process.env.NO_COLOR !== undefined) return [];
  const width = WORDMARK[0]!.length;
  if (columns < width) return [];

  const coloured: string[] = [];
  for (const row of WORDMARK) {
    let line = "";
    let current = -1;
    for (let column = 0; column < row.length; column += 1) {
      const band = Math.min(
        GRADIENT.length - 1,
        Math.floor((column / width) * GRADIENT.length),
      );
      const [r, g, b] = GRADIENT[band]!;
      if (band !== current) {
        line += `\u001b[38;2;${r};${g};${b}m`;
        current = band;
      }
      line += row[column];
    }
    coloured.push(`${line}${RESET}`);
  }
  return coloured;
}
