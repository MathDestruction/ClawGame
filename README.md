# Claw Club

Serve the repository root with `python3 -m http.server 4173` and open http://localhost:4173. Drag the joystick to lower and steer. Hold Grab while lifting, then release over the chute. The arrow keys and Space also work.

Run `node --test tuning.test.mjs` for control geometry, grip thresholds and adaptive resolution checks.

## Editing

The original development tree was unavailable. This version separates the recovered physics runtime (engine.mjs) from the game loop, controls and renderer (game.js). Some recovered identifiers are still abbreviated. Edit game.css for layout and tuning.mjs for stick geometry, overload thresholds and resolution limits. Physics advances at 60 steps per simulated second independently of canvas resolution.

## Static build

Serve the source directly or create the compact playtest bundle from the repository root.

```sh
mkdir -p dist
cp -R index.html game.css art assets dist/
npx --yes esbuild@0.28.2 game.js --bundle --minify --format=esm --outfile=dist/game.js
```

Check portrait layouts at 320–412 CSS pixels wide. On touch devices, verify simultaneous joystick and grab, drop alignment, three misses followed by replay, and recovery after closing help. Check sustained frame rates on real phones separately from simulated input tests.
