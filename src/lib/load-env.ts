import dotenv from 'dotenv';

export function loadEnv(path?: string) {
    return dotenv.config(path ? { path, quiet: true } : { quiet: true });
}
