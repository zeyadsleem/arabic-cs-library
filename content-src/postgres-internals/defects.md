# Defects found while settling terms

One line each: page, the exact string, what is wrong. These are translation
damage, not naming decisions, so they are logged here rather than fixed inside a
terminology pass.

- `pgsql12--index.md` line 916: "**DEFAULT (مفتاح أساسي)**" — the gloss describes what the REPLICA IDENTITY option resolves to (the English table row reads "DEFAULT: Uses the Primary Key columns as the identifier"), not what the keyword means. The keyword gloss is `DEFAULT` = `القيمة الافتراضية`; the effect belongs in the sentence beside it, as the table already says.
