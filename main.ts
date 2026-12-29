import fs from "node:fs";

const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
const lines = text.split("\n").map((line) => line.replace(/(.)(.)/gsu, "$2$1"));
fs.writeFileSync("/output/" + file.replace(".in", ".out"), lines.join("\n"));
