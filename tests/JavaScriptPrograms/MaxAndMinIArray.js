const arr = [3, 7, 1, 9, 4, 6, 2, 8, 5];

// ── Method 1: Math.max / Math.min ──────────────────────────
console.log("Method 1 — Math.max/min:");
console.log("Max:", Math.max(...arr));  // 9
console.log("Min:", Math.min(...arr));  // 1

// ── Method 2: reduce() ─────────────────────────────────────
console.log("\nMethod 2 — reduce():");
console.log("Max:", arr.reduce((a, b) => a > b ? a : b));  // 9
console.log("Min:", arr.reduce((a, b) => a < b ? a : b));  // 1

// ── Method 3: sort() ───────────────────────────────────────
console.log("\nMethod 3 — sort():");
const sorted = [...arr].sort((a, b) => a - b);
console.log("Max:", sorted[sorted.length - 1]);  // 9
console.log("Min:", sorted[0]);                  // 1

// ── Method 4: Without built-in (manual loop) ───────────────
console.log("\nMethod 4 — Manual loop:");
let max = arr[0];
let min = arr[0];
for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
    if (arr[i] < min) min = arr[i];
}
console.log("Max:", max);  // 9
console.log("Min:", min);  // 1