# Known issues outside the pipeline

Content defects found while building videos, logged rather than fixed in the same
pass. Each names the page so whoever owns the content can find it.

## xv6, `content/xv6/unix--index.md`, a truncated code snippet

Line 140 opens `if(n` and the fence closes on the next line, so the snippet ends
mid-expression and the prose resumes underneath it. A code card built from that
snippet would show a broken line, so the lesson's cards use the page's other
snippets and avoid this one.

    $ sed -n '136,142p' content/xv6/unix--index.md
      if(n == 0)
        break;
      if(n
    ```

Reported by the worker that built /book/xv6/unix/index/, 2026-12-12.

## cryptopals, `content/cryptopals/set-1--index.md`, a stray CSS line where a data file belongs

Line 105 holds `li { padding-top: 1em; }` directly under the "Break repeating-key
XOR" heading, which is where challenge 6's base64 data file belongs. The paragraph
above says the file is there and it is not, so challenge 6 cannot be attempted from
the page as it stands. The lesson's cards avoid that spot.

    $ sed -n '104,106p' content/cryptopals/set-1--index.md
    ## Break repeating-key XOR (6. كسر XOR متكرر المفتاح)

    li { padding-top: 1em; }

Reported by the worker that built /book/cryptopals/set-1/index/, 2026-12-12, and
appended here because it could not write to this file from its own clone.
