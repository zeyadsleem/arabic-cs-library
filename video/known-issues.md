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
