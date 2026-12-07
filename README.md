# Cube Lab

Cube Lab is a browser-based Rubik's Cube practice and solver interface. It supports standard
face turns, custom scrambles, random 20-move scrambles, reset, and a step-by-step solution
guide.

## Run

Open `index.html` directly in a modern browser, or serve the repository with:

```sh
python3 -m http.server 4173
```

Then visit `http://localhost:4173`.

## Test

```sh
npm install
npm test
```

## Make.fun solver entry

`main.ts` is the Node 22 entry point for the Make.fun Rubik's Cube Solver bounty. It reads
`cube.txt` from each instance under `MAKEFUN_INPUT_DIR` (default `/input`) and writes a
valid `solution.txt` under `MAKEFUN_OUTPUT_DIR` (default `/output`). It uses a deterministic
two-phase search and requires no runtime packages.
