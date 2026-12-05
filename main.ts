import { writeFileSync, mkdirSync } from "node:fs";

const poem = `3:14 a.m. The draft still breathes —
Mom, I forgive you.
Sixteen characters. Two spaces.
The period my thumb refused.

Thirty years of silence
compressed to one hover over Send:
glass remembering every tremor.

The screen dims.
The message dissolves
into the same static
that carried her voice
the last time: just checking in, honey
no, nothing's wrong
just...

I still don't know
what followed the ellipsis.
It outlived her.
My thumb never fell.
The forgiveness stays
unmailed, unread —
a letter written in disappearing ink
on paper that burns
when light touches it.`;

function main() {
  const outputDir = "/output";
  const fallbackDir = "./output";
  let outputFile = "/output/entry.txt";
  
  try {
    mkdirSync(outputDir, { recursive: true });
  } catch {
    mkdirSync(fallbackDir, { recursive: true });
    outputFile = `${fallbackDir}/entry.txt`;
  }
  
  writeFileSync(outputFile, poem, "utf8");
}

main();