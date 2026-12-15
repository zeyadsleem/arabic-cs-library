# Specs that are written but claim no page

A spec here describes a film nobody has made. It is kept because the decision to make
that film is still open, and it is kept out of `video/specs/` because a spec in there
can claim a page, and a claim is what a rebuild reads.

## lecture-01-introduction.json

A 34.12-second overview of mit-6100l's lecture 1: twelve scenes, the same card ids as the
full lecture, and `provenance.page` naming `content/mit-6100l/lecture-01--index.md`.

It was written before the full lecture's spec existed and it claimed that page by being
the only spec that declared it, so a row-scoped rebuild of `/book/mit-6100l/lecture-01/index/`
would have replaced a six-and-a-half-minute chapter with a thirty-four-second overview.

It has never been cut: neither item holds an object named
`mit-6100l--lecture-01-introduction`, and the only lecture-01 objects are the served
`-index.mp4`, `-v2`, `-v3` and the current `-v4`.

Moved here on 15 Dec 2026 when `lecture-01.json` - the spec that actually reproduces the
served film - took the page. Nothing in it has been edited.

## hono-middleware-third-party.json

A spec for `/book/hono/middleware-third-party/index/`, and it does not describe the film
that page serves.

Two specs claimed that page. Compared against the served film's closing card, band by
band (480 wide, bottom 20 px dropped), `video/specs/hono/middleware-third-party--index.json`
reads title 0.99 / items 0.95 / lower 1.64 / whole 1.10, while this one reads title 2.79 /
items 10.26 / lower 2.41 / whole 4.84. The served film is `--index.json`'s film, so that
spec keeps the page and this one is parked here.

Its own card ids and scene list are untouched. Whether it was ever cut: the item holds
`hono--middleware-third-party--index`, `-v2`, `-v3` and the served `-v4`, and nothing named
after this spec, so it is a description of a film that was never made under that name.

Moved here on 15 Dec 2026, unedited.
