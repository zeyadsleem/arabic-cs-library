# crafting-interpreters — defects and known non-defects

## Known non-defects

- **lexer and scanner share one Arabic name on purpose.**
  `content/crafting-interpreters/a-map-of-the-territory--index.md:85` glosses
  scanner as المُحلِّل المعجمي, and
  `content/crafting-interpreters/inheritance--index.md:82` glosses lexer the same
  way. The source does the same thing: Crafting Interpreters renames one
  component between its two implementations, scanner in jlox and lexer in clox.
  One Arabic name is faithful to the book; a second name would invent a
  distinction the source never makes. `check-term-collisions` reports this pair
  every run; it is expected and is not to be fixed.
