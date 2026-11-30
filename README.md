# Tutor — Practical Canvas Interview.

## Start the project

Prerequisite: Node.js 20.19+ within the 20.x series, or 22.12+ (a supported LTS release is recommended).

```sh
npm install
npm run dev
```

Open the local address printed by Vite (usually http://localhost:5173). Setup is not part of the timed exercise. To check TypeScript, run `npm run typecheck`.

## Objective: Fetch drawing instructions from a local JSON file and use the returned data to draw a line on an HTML Canvas.

1. Given JSON file
public/line.json

``` {
  "start": {
    "x": 50,
    "y": 100
  },
  "end": {
    "x": 300,
    "y": 200
  },
  "color": "blue",
  "lineWidth": 4
}
```

Given HTML

```
<canvas id="board" width="400" height="300"></canvas>

<button id="draw">Draw Line</button>
```
Candidate requirements
- Fetch the line.json file using the Fetch API.
- Define a TypeScript type or interface representing the JSON data (if using TypeScript).
- Create a reusable function that receives the data and draws the line on the Canvas.
- Apply the color and line width provided in the JSON.
- Execute the operation when the Draw Line button is clicked.