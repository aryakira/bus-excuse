import { writeFileSync } from "fs";

const excuse =
  "Sorry I sailed right past you, but I was chasing a timetable written by an optimist, the man asleep on my stop button never woke, and my brakes were saving their one good squeeze for the depot.";

writeFileSync((process.env.MAKEFUN_OUTPUT_DIR ?? "/output") + "/entry.txt", excuse + "\n");
