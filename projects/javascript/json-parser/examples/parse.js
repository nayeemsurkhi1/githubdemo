import { parseJson } from "../src/parser.js";

const input = `{
  "project": "Build Your Own JSON Parser",
  "author": "Nayeemuddin",
  "topics": ["recursive descent", "JavaScript", "testing"],
  "published": true,
  "metadata": { "version": 1 }
}`;

console.log(parseJson(input));
