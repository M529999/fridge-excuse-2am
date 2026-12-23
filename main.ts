// The 2 AM Fridge Excuse
// A smart fridge, out of snacks at 2 AM, files its excuse in deadpan
// customer-service / system-log voice — and quietly blames the owner.

const excuse =
  "Error 404: snacks not found. Incident report: you ate the backup snacks too.";

// Bounty rule: one line, fifteen words at most. Count before printing and
// trim defensively so the output can never break the limit.
const words = excuse.trim().split(/\s+/);
const line = words.length <= 15 ? excuse : words.slice(0, 15).join(" ");

console.log(line);
