# Who films what

Two rules, both written down because both have already cost a build. The live
record is `video/claims.tsv`; this page says what it means and how a book is
split when more than one builder is on it.

## A page is claimed before it is filmed

A builder adds its row to `video/claims.tsv` **before** it starts a page, and
reads the file before it picks its next one. First claim wins; a second builder
on the same id moves on. The rows are in queue order, so a builder's next page is
the first unclaimed row of its own run.

`scripts/video/check_claims.py` runs in the chain. It fails on a claim that names
no spec, on one spec with two different claimants, and on a malformed row. It
reports, without failing, a duplicate row for the same claimant and a claim on a
page that already has a film.

Why: four pages were filmed twice by two builders on 19 Dec — model-logisch,
breaking-turings-code-version-1, computing-eulers-function, and the diagonal
argument, where both archive items hold a film of the same name with different
bytes. With 191 specs unfilmed, every duplicate film is a page that was not
built.

## The share rule: which author owns a page

When a book is split between authors, the split is arithmetic, not negotiation:

1. Take the book's page paths, sorted as strings.
2. Number them from zero.
3. `index % 3` is the offset.
4. Offset 0 goes to author 0, offset 1 to author 1, offset 2 to author 2.

Residues are computed over the *page path*, so a page keeps its owner whatever
happens to its spec, and two authors cannot land on the same page. That is how
kinney was split three ways, and it is the answer to "which author owns this
page" every time a card in that book is wrong.

| offset | owner |
| --- | --- |
| 0 | agent-01MA751EK6K3YB3DBRTJ4ZT3P7 |
| 1 | recorded by main |
| 2 | recorded by main |

The offsets are stable; the agent ids beside them change when an author's run
ends and another takes its share. Fill them from main's current roster rather
than from this table if they disagree.

A re-cut of a card in a shared book goes to that page's offset owner, and the
re-cut is delivered as the author's own tar, not folded into another author's
work.

## A poster that does not match its spec: two faults, not one

`scripts/video/check_poster_follows_spec.py` reports both, and they are different
work:

- **a new spec on the branch.** The page already serves a film made earlier, so
  the committed poster belongs to that film. The page is a **queue item**: the
  poster is re-sampled when the page's own film is built, and nobody has made a
  mistake.
- **an edited spec whose poster was not re-drawn.** Someone moved the poster's
  moment and left the old image in place. That is a **mistake**, and it ships a
  thumbnail of a frame the film no longer shows.

The gate says which of the two it found, in those words. Keep that distinction:
it has already been re-argued once, and a queue item read as a mistake sends
someone looking for an edit that never happened.
