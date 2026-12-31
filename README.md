# SortLab — Interactive DSA Sorting Visualizer

Learn how five sorting algorithms work by visualizing comparisons, writes, and array states. This is an AI-assisted educational project for exploring algorithm design and JavaScript.

## Features

- Bubble, selection, insertion, merge, and quick sort.
- Play, pause, step, reset, and scrub through the recorded operations.
- Adjust the array size and playback speed; reuse the same input across algorithms.
- Live comparison and write counts (algorithmic operations, not wall-clock benchmarks).
- Complexity notes and pseudocode for each algorithm.
- Responsive, dependency-free web interface.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000 from the repository directory. JavaScript modules need a local web server.

## Tests

```bash
node --test algorithms.test.mjs
```

The tests cover five algorithms, replayable traces, duplicates, empty arrays, reverse-sorted inputs, negative numbers, and invalid inputs.

## Architecture

| Module | Purpose |
| --- | --- |
| `algorithms.mjs` | Sorting implementations and operation traces |
| `app.mjs` | Browser controls, playback and rendering |
| `index.html` | Accessible controls and chart structure |
| `styles.css` | Responsive layout and visual states |
| `algorithms.test.mjs` | Automated unit tests |

## Learning questions

- Why does insertion sort perform well on nearly sorted arrays?
- Why is merge sort usually O(n log n), while quick sort can become O(n²)?
- Why does recording a full operation trace use extra memory?
- Try adding heap sort, then write a test to verify its trace.

The chart intentionally uses small arrays so that individual operations remain understandable.
