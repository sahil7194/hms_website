// Self-host the dotLottie player's WebAssembly so the site never fetches it from a third-party CDN.
// Runs before dev and build; the copy is git-ignored and always matches the installed package version.
import { copyFileSync, mkdirSync } from 'node:fs';

mkdirSync('public/lottie', { recursive: true });
copyFileSync('node_modules/@lottiefiles/dotlottie-web/dist/dotlottie-player.wasm', 'public/lottie/dotlottie-player.wasm');
