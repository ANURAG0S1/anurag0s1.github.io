import type { SimpleIcon } from "simple-icons";
import {
  siAngular,
  siBitbucket,
  siCss,
  siExpress,
  siGit,
  siGoogleads,
  siGoogleanalytics,
  siHtml5,
  siJavascript,
  siJira,
  siLighthouse,
  siLinux,
  siMongodb,
  siMui,
  siNewrelic,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siRazorpay,
  siReact,
  siTypescript,
} from "simple-icons";

/**
 * Brand icons for skill and stack names used in site.ts. Names without a
 * brand mark (e.g. "REST APIs") fall back to a generic icon in the UI.
 */
const byPrefix: [string, SimpleIcon][] = [
  ["react", siReact],
  ["next", siNextdotjs],
  ["angularjs", siAngular],
  ["angular", siAngular],
  ["typescript", siTypescript],
  ["javascript", siJavascript],
  ["html", siHtml5],
  ["css", siCss],
  ["mui", siMui],
  ["node", siNodedotjs],
  ["express", siExpress],
  ["mongodb", siMongodb],
  ["python", siPython],
  ["razorpay", siRazorpay],
  ["google analytics", siGoogleanalytics],
  ["google ads", siGoogleads],
  ["performance (lighthouse", siLighthouse],
  ["lighthouse", siLighthouse],
  ["new relic", siNewrelic],
  ["bitbucket", siBitbucket],
  ["ci/cd", siBitbucket],
  ["git", siGit],
  ["linux", siLinux],
  ["jira", siJira],
];

export function brandFor(name: string): SimpleIcon | undefined {
  const key = name.toLowerCase();
  return byPrefix.find(([prefix]) => key.startsWith(prefix))?.[1];
}
