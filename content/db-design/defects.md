# DB design: defects found while auditing

Collected during the direction sweep. Not fixed there; each gets its own pass.

- `appendix-d--index`: the worked SQL script under question 1 collapsed into one run-on paragraph in `content/db-design/appendix-d--index.md`, the line that begins `Use Orders CREATE TABLE [dbo].[tblEmployee](https://`. The same script appears earlier on the page as a fenced code block; this copy needs to be one too. The stray `(https://` inside it is source damage, most likely a line break or a link pasted over the opening paren of the column list, and it is the reason the paragraph was found at all: a scan for bare addresses in prose picked it up.
