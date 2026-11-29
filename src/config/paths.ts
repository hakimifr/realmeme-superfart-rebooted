import path from "node:path";
import { fileURLToPath } from "node:url";

const currentFile = fileURLToPath(import.meta.url);
const currentDir = path.dirname(currentFile);

// Layout: src/config/paths.ts -> APP_ROOT = src/, PROJECT_ROOT = repo root
export const MODULE_EXT = path.extname(currentFile);
export const APP_ROOT = path.resolve(currentDir, "..");
export const PROJECT_ROOT = path.resolve(currentDir, "..", "..");
export const ENV_FILE = path.join(PROJECT_ROOT, ".env");
export const MISC_DIR = path.join(PROJECT_ROOT, "misc");
export const COMMANDS_DIR = path.join(APP_ROOT, "commands");
export const EVENTS_DIR = path.join(APP_ROOT, "events");
export const MESSAGES_DIR = path.join(APP_ROOT, "messages");
