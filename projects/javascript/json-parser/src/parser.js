/**
 * A small JSON parser implemented with recursive descent.
 * It intentionally does not call JSON.parse for parsing.
 */

export class JsonParseError extends SyntaxError {
  constructor(message, source, position) {
    const before = source.slice(0, position);
    const line = before.split("\n").length;
    const lastNewline = before.lastIndexOf("\n");
    const column = position - lastNewline;
    super(`${message} at line ${line}, column ${column} (position ${position})`);
    this.name = "JsonParseError";
    this.position = position;
    this.line = line;
    this.column = column;
  }
}

export function parseJson(source) {
  if (typeof source !== "string") {
    throw new TypeError("JSON source must be a string");
  }

  let index = 0;

  const fail = (message) => {
    throw new JsonParseError(message, source, index);
  };

  const peek = () => source[index];
  const consume = () => source[index++];

  function skipWhitespace() {
    while (peek() === " " || peek() === "\n" || peek() === "\r" || peek() === "\t") {
      consume();
    }
  }

  function expect(character) {
    if (consume() !== character) fail(`Expected '${character}'`);
  }

  function parseValue() {
    skipWhitespace();
    const character = peek();

    if (character === '"') return parseString();
    if (character === "{") return parseObject();
    if (character === "[") return parseArray();
    if (character === "t") return parseLiteral("true", true);
    if (character === "f") return parseLiteral("false", false);
    if (character === "n") return parseLiteral("null", null);
    if (character === "-" || isDigit(character)) return parseNumber();

    fail(character === undefined ? "Unexpected end of input" : "Unexpected token");
  }

  function parseLiteral(literal, value) {
    for (const expected of literal) {
      if (consume() !== expected) fail(`Invalid literal; expected ${literal}`);
    }
    return value;
  }

  function parseString() {
    expect('"');
    let result = "";

    while (index < source.length) {
      const character = consume();

      if (character === '"') return result;
      if (character === "\\") {
        if (index >= source.length) fail("Unterminated escape sequence");
        const escaped = consume();
        const escapes = {
          '"': '"',
          "\\": "\\",
          "/": "/",
          b: "\b",
          f: "\f",
          n: "\n",
          r: "\r",
          t: "\t"
        };

        if (Object.hasOwn(escapes, escaped)) {
          result += escapes[escaped];
        } else if (escaped === "u") {
          const hex = source.slice(index, index + 4);
          if (!/^[0-9a-fA-F]{4}$/.test(hex)) fail("Invalid Unicode escape");
          result += String.fromCharCode(Number.parseInt(hex, 16));
          index += 4;
        } else {
          fail("Invalid escape character");
        }
      } else {
        if (character.charCodeAt(0) < 0x20) {
          fail("Unescaped control character in string");
        }
        result += character;
      }
    }

    fail("Unterminated string");
  }

  function parseNumber() {
    const start = index;

    if (peek() === "-") consume();

    if (peek() === "0") {
      consume();
      if (isDigit(peek())) fail("Leading zero is not allowed");
    } else {
      if (!isDigitOneToNine(peek())) fail("Expected a digit");
      while (isDigit(peek())) consume();
    }

    if (peek() === ".") {
      consume();
      if (!isDigit(peek())) fail("Expected a digit after decimal point");
      while (isDigit(peek())) consume();
    }

    if (peek() === "e" || peek() === "E") {
      consume();
      if (peek() === "+" || peek() === "-") consume();
      if (!isDigit(peek())) fail("Expected exponent digits");
      while (isDigit(peek())) consume();
    }

    const value = Number(source.slice(start, index));
    if (!Number.isFinite(value)) fail("Number is outside the supported range");
    return value;
  }

  function parseArray() {
    expect("[");
    skipWhitespace();
    const values = [];

    if (peek() === "]") {
      consume();
      return values;
    }

    while (true) {
      values.push(parseValue());
      skipWhitespace();

      if (peek() === "]") {
        consume();
        return values;
      }

      expect(",");
      skipWhitespace();
      if (peek() === "]") fail("Trailing commas are not allowed");
    }
  }

  function parseObject() {
    expect("{");
    skipWhitespace();
    const object = {};

    if (peek() === "}") {
      consume();
      return object;
    }

    while (true) {
      if (peek() !== '"') fail("Object keys must be strings");
      const key = parseString();
      skipWhitespace();
      expect(":");
      const value = parseValue();

      // Define properties explicitly so a "__proto__" key is treated as data.
      Object.defineProperty(object, key, {
        value,
        enumerable: true,
        configurable: true,
        writable: true
      });

      skipWhitespace();
      if (peek() === "}") {
        consume();
        return object;
      }

      expect(",");
      skipWhitespace();
      if (peek() === "}") fail("Trailing commas are not allowed");
    }
  }

  const result = parseValue();
  skipWhitespace();
  if (index !== source.length) fail("Unexpected content after JSON value");
  return result;
}

function isDigit(character) {
  return character !== undefined && character >= "0" && character <= "9";
}

function isDigitOneToNine(character) {
  return character !== undefined && character >= "1" && character <= "9";
}
