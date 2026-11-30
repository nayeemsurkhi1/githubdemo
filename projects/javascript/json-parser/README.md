# JSON Parser from Scratch

A dependency-free JSON parser written in JavaScript using recursive descent. The parser reads the source character by character and constructs JavaScript values without calling the built-in `JSON.parse`.

## Requirements

- Node.js 20+

## Run

```bash
npm test
npm run example
```

## Supported JSON grammar

- Strings, including standard escapes and four-digit Unicode escapes
- Numbers, including fractions and exponents
- `true`, `false`, and `null`
- Arrays and nested arrays
- Objects with string keys and nested values
- JSON whitespace
- Trailing-content and malformed-input detection

## Design

The parser is a recursive-descent parser. Each grammar production has a dedicated function:

| Function | Responsibility |
|---|---|
| `parseValue` | Dispatch to the correct value parser |
| `parseString` | Decode quoted strings and escapes |
| `parseNumber` | Validate JSON number syntax |
| `parseArray` | Parse comma-separated values |
| `parseObject` | Parse string-keyed members |
| `parseLiteral` | Parse true, false, and null |

A shared cursor tracks the current character. Parsing functions either return a value or throw `JsonParseError`, which reports the source position, line, and column.

## Security and correctness notes

Object members are defined with `Object.defineProperty` so a JSON key named `__proto__` is retained as ordinary data rather than mutating the object's prototype. Duplicate object keys follow the common last-value-wins behavior.

## Scope and limitations

- This is an educational implementation, not a drop-in replacement for every behavior of a production JSON engine.
- Unicode escapes are decoded as UTF-16 code units; surrogate-pair validation is not performed.
- Extremely deep input may exceed the JavaScript call stack.
- JavaScript numbers use IEEE-754 binary floating point, so very large integer precision is not preserved.

## References

- JSON data interchange syntax: https://www.json.org/
- ECMA-404, The JSON Data Interchange Syntax: https://ecma-international.org/publications-and-standards/standards/ecma-404/

The implementation in this directory is independently written for this repository.
