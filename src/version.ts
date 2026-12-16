// Read when the Worker is bundled, never at runtime. `npm run deploy` bumps it first.
import { version } from "../package.json";

export const APP_VERSION: string = version;
export const FOOTER_TEXT = `Agent Flare · v${APP_VERSION}`;
