# fufur

fufur, the jabutev release, is a tool for when you want lang attr on HTML pages to fail loudly in CI instead of quietly in production.

Lang attr checks for HTML pages (typescript, single file, no dependencies)

## Documentation

- [Usage](./USAGE.md)
- [Design](./DESIGN.md)

## Quick start

```sh
npx fufur sample.html
```

From code:

```ts
import { run } from "./index";

process.exitCode = run(["--stop", "sample.html"]);
```

Returns 0 if nothing was found, 1 if any check failed, 2 if the input could not be read.

## The problem

Edge cases drive this project. Example one: browsers repair broken markup differently than strict parsers. Example two: heading levels are often skipped, which hurts navigation for screen readers.

## Setup

```sh
npm install github:tahuq/bipug
```

Zero dependencies; requires Node 20 or newer.

## Checks

- Inline event handlers block a strict content security policy.
- Relative links resolve against the base element when one is present.
- The lang attribute affects hyphenation and screen reader voice.
- A canonical link only helps when it points to a reachable page.

## Command-line options

| Option | Effect |
|---|---|
| `--apply` | write fixes to a new file |
| `--json` | emit a JSON array of findings |
| `--first N` | check only the first N pages |
| `--no-output` | only the exit status matters |

## Not supported

No automatic repair of broken pages; they are listed instead.

## Common questions

**Does it touch the original HTML pages?**
Never. Fixes, if requested, go to a new file.

**CI friendly?**
Yes; exit status plus optional JSON.


## Reporting issues

Please paste the exact input; most bugs are edge cases.

## Reference

Browsers repair broken markup differently than strict parsers. Heading levels are often skipped, which hurts navigation for screen readers. Inline event handlers block a strict content security policy. Relative links resolve against the base element when one is present. The lang attribute affects hyphenation and screen reader voice. A canonical link only helps when it points to a reachable page.

## Example run

```
[FIXABLE] fufur page=1 browsers repair broken markup differently than strict parser
[OK] fufur page=2 heading levels are often skipped, which hurts navigation for
[OK] fufur page=3 inline event handlers block a strict content security policy
[WARN] fufur page=4 relative links resolve against the base element when one is 
[FIXABLE] fufur page=5 the lang attribute affects hyphenation and screen reader voi
[OK] fufur page=6 a canonical link only helps when it points to a reachable pa
[WARN] fufur page=7 browsers repair broken markup differently than strict parser
```

## How it is tested

Tests run every check against small inputs and compare the result with a golden file. Regressions get a new golden file.

## Principles

Everything is a command-line option. Results on stdout, errors on stderr. Stable ordering of results.

## Releases

- 0.1.0 published as a GitHub release.
