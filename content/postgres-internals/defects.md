# postgres-internals: defects found during the terminology pass

Problems in the Arabic pages that are not terminology, so the labelling pass left them alone. Each row is a fix for whoever does the content pass.

| page | what is wrong | suggested correction |
| --- | --- | --- |
| `content/postgres-internals/pgsql05--index.md` | Line 1019 says "للمعملتين" (for the two laboratories) where the sentence is about two transactions, so the word is missing its alif. It sits in a clause the commit pass touched (تُودِعا became تلتزما), and was left as written because a labelling diff should not also carry a spelling fix. | "للمعاملتين" |
