/**
 * Public source and distribution links, in one place.
 *
 * `ciko01/UcokJr-Console` is the primary repository and the destination of every public
 * surface — header links, the GitHub badge, and the star/fork counts.
 *
 * Only destinations that actually resolve belong in this file. Two entries were
 * removed before the first public release because they pointed nowhere:
 *
 *   - `risunCode/UcokJr` — the account no longer exists (GitHub answers 404),
 *     so the "historical mirror" link was dead. It also documented that the
 *     original repository had been hidden by GitHub for star manipulation;
 *     publishing that story next to a fresh fork invites the same treatment.
 *   - `gitlab.com/risuncode/ucokjr` — 302 to GitLab's sign-in page, no project
 *     behind it.
 *
 * An entry may only be added here after the URL has been fetched and returns
 * the thing it claims to be.
 */

/** The primary repository, publicly reachable. */
export const GITHUB_REPO = "ciko01/UcokJr-Console";
export const GITHUB_REPO_URL = `https://github.com/${GITHUB_REPO}`;
export const GITHUB_RELEASES_URL = `https://github.com/${GITHUB_REPO}/releases`;

export const DISCORD_INVITE_URL = "https://discord.gg/zFcNPJM6qM";
export const NPM_PACKAGE = "ucokjr";
export const NPM_PACKAGE_URL = `https://www.npmjs.com/package/${NPM_PACKAGE}`;

/**
 * The command an operator runs to upgrade a global install.
 *
 * Kept here so the console, the CLI's printed instructions, and the docs cannot
 * disagree about the flag: `-g` is npm's alias for `--global`, and the shorter
 * one is what people copy by hand.
 */
export const NPM_UPDATE_COMMAND = `npm update -g ${NPM_PACKAGE}`;

/** One place a reader can obtain the project. */
export interface SourceLink {
  readonly id: "github" | "npm" | "discord";
  readonly label: string;
  readonly href: string;
  /** Shown under the label in the menu; says what the destination is. */
  readonly hint: string;
}

/** The split button's menu, primary destination first. */
export const SOURCE_LINKS: readonly SourceLink[] = [
  {
    id: "github",
    label: "GitHub",
    href: GITHUB_REPO_URL,
    hint: "Source and releases",
  },
  {
    id: "npm",
    label: "npm",
    href: NPM_PACKAGE_URL,
    hint: `Package — ${NPM_PACKAGE}`,
  },
  {
    id: "discord",
    label: "Discord",
    href: DISCORD_INVITE_URL,
    hint: "Community — questions, setups, and bug reports",
  },
];
