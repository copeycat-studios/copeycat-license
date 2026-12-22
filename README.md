<p align="center"><img src="assets/ccl.png" width="218" alt="CopeyCat License"></p>

# CopeyCat License 1.0

A source-available software license for developers who want attribution, a commercial revenue limit and a choice about AI training.

[Generate a license online](https://copeycat.com/licenses/) · [Read the complete terms](CCL-1.0.txt) · [Contact CopeyCat Studio](https://copeycat.com/contact/)

## Does CCL fit your project?

| Question | What CCL 1.0 provides |
| --- | --- |
| Can I keep changes private? | Yes. Distribution and hosted uses carry notice obligations. |
| Can a business use it? | Up to ₹10 lakh in worldwide group operating revenue over the preceding 12 months, subject to the other terms. See section 3 for checks, transition and separate permission. |
| Can I sell a rebrand? | Cosmetic changes alone do not qualify for paid redistribution. See section 5. |
| Can I train AI on the code? | Only the exact choice “Allowed” grants training rights under CCL. Independent legal rights remain unaffected. |
| Is it open source? | No. Commercial and resale restrictions apply. |

The full text governs. Check third-party licenses and get legal advice before adoption. Only license work you have authority to license.

## Generate locally

With Node.js 22.1+ and Git installed, clone the CLI outside your project and run it from the directory that needs a license.

```sh
git clone https://github.com/copeycat-studios/copeycat-license.git ../copeycat-license
node ../copeycat-license/cli.mjs init
```

Once version 1.0.0 is published to npm, the registry commands are

```sh
npx create-ccl
npx create-ccl verify LICENSE.txt
npx create-ccl badge
```

Use Node.js 22.1 or newer. Download the repository, extract it and open a terminal in your project directory. Replace the path with the actual location of the extracted CLI.

```sh
node "/path/to/copeycat-license/cli.mjs" init
node "/path/to/copeycat-license/cli.mjs" verify LICENSE.txt
node "/path/to/copeycat-license/cli.mjs" badge
```

The CLI runs offline without dependencies. It creates LICENSE.txt in the current directory. The badge command copies ccl.svg and prints Markdown to paste into your README. Existing files are protected. Review and sign the completed grant as appropriate before publishing. Your project link and licensing email will be visible to recipients. Never include a secret URL.

For scripts, supply all required fields. Year defaults to the current year and AI training defaults to permission required.

```sh
node "/path/to/copeycat-license/cli.mjs" init --project "Example" --url "https://example.org/app" --release "v1.0" --holder "Example Studio" --contact "licenses@example.org" --choice "Permission required"
```

## What verification checks

The offline check validates notice fields and compares the terms with the bundled template, tolerating line endings, an initial BOM and trailing newlines. Exit code 0 means the check passed. A change to a valid notice field can still pass. This does not prove identity, ownership, a signature, a live URL or compliance. Sharing a project on the website is optional and separate.

## Badge gallery

| Style | Preview | Files |
| --- | --- | --- |
| Plum | ![Plum CCL 1.0](assets/ccl.svg) | [SVG](assets/ccl.svg) · [PNG](assets/ccl-plum.png) |
| Dark | ![Dark CCL 1.0](assets/ccl-dark.svg) | [SVG](assets/ccl-dark.svg) · [PNG](assets/ccl-dark.png) |
| Light | ![Light CCL 1.0](assets/ccl-light.svg) | [SVG](assets/ccl-light.svg) · [PNG](assets/ccl-light.png) |

[Copy Markdown or download badges](https://copeycat.com/licenses/#badges)

Use one badge alongside the matching license file. It identifies the license only.

```md
[![CopeyCat License 1.0](./ccl.svg)](./LICENSE.txt)
```

## Development

Run `node --test` from this repository. No npm installation is required for the downloaded CLI. See [distribution permissions](LICENSE.md) for the template, tools and artwork.
