import test from "node:test";
import assert from "node:assert/strict";
import { parseJson, JsonParseError } from "../src/parser.js";

test("parses all JSON primitive values", () => {
  assert.equal(parseJson('"hello"'), "hello");
  assert.equal(parseJson("42"), 42);
  assert.equal(parseJson("-3.5e2"), -350);
  assert.equal(parseJson("true"), true);
  assert.equal(parseJson("false"), false);
  assert.equal(parseJson("null"), null);
});

test("parses nested arrays and objects with whitespace", () => {
  const source = `{
    "name": "Nayeem",
    "active": true,
    "scores": [10, 20, {"final": 99.5}],
    "meta": null
  }`;
  assert.deepEqual(parseJson(source), {
    name: "Nayeem",
    active: true,
    scores: [10, 20, { final: 99.5 }],
    meta: null
  });
});

test("decodes valid string escapes and unicode", () => {
  const input = String.raw`"line\nquote: \"\u0041"`;
  assert.equal(parseJson(input), 'line\nquote: "A');
  assert.equal(parseJson(String.raw`"slash: \/"`), "slash: /");
});

test("handles empty arrays and objects", () => {
  assert.deepEqual(parseJson("[]"), []);
  assert.deepEqual(parseJson("{}"), {});
});

test("treats __proto__ as an ordinary own data property", () => {
  const value = parseJson('{"__proto__": {"safe": true}}');
  assert.equal(Object.hasOwn(value, "__proto__"), true);
  assert.equal(value.__proto__.safe, true);
});

test("rejects invalid JSON syntax", () => {
  for (const source of [
    "", "undefined", "{a:1}", "[1,]", '{"a":1,}', "01", "+1",
    '"bad\\x"', '"unterminated', "1 2", "true false", "1.", "1e"
  ]) {
    assert.throws(() => parseJson(source), JsonParseError, source);
  }
});

test("rejects unescaped control characters", () => {
  const input = '"hello' + String.fromCharCode(10) + 'world"';
  assert.throws(() => parseJson(input), JsonParseError);
});

test("reports line and column for syntax errors", () => {
  assert.throws(
    () => parseJson('{"valid": true,\n invalid}'),
    (error) => error instanceof JsonParseError && error.line === 2 && error.column > 0
  );
});

test("requires a string input", () => {
  assert.throws(() => parseJson({}), TypeError);
});
