# SyllabusBridge

An interactive transfer-credit review concept for registrars and faculty. The opening film, course comparison, brand assets, and all site pages are included in `dist/`. The workbench uses fictional records. Decisions and inquiry drafts are stored in the visitor’s browser. Sign-in is a concept screen.

## Brand assets

[Download the complete brand kit](https://github.com/PrajaktaAdlytica/syllabusbridge/raw/refs/heads/main/SyllabusBridge-brand-assets.zip) or browse the [logos](dist/assets/brand/logos/), [standalone icons](dist/assets/brand/icons/), and [favicons](dist/assets/brand/favicons/).

## Run locally

From the repository root, run `python3 -m http.server 8000 --directory dist` and open http://localhost:8000/.

## Edit and publish

Edit the Python templates and run `python3 build.py` to regenerate HTML. Styles, scripts, fonts, and media live in `dist/`. Commit the generated pages alongside template changes.

In Vercel, choose **Add New → Project**, import **PrajaktaAdlytica/syllabusbridge**, and deploy the **main** branch from the repository root. The included vercel.json selects the static output directory **dist** and skips install and build commands. No environment variables are required. After deployment, test the homepage and a direct visit to `/demo/cases/CE-017/`.

## Hostinger production

The production domain is syllabusbridge.com. Hostinger follows the `hostinger` branch, whose root contains the published files. The GitHub workflow updates this branch when `dist/` changes on `main`. Commit generated HTML with its source. To verify the release, compare the tree of the Hostinger branch with the `dist` tree on main.
