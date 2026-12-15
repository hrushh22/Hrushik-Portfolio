# Restoring the previous portfolio

The site that was live at `https://hrushh22.github.io/Hrushik-Portfolio/` before the
v2 redesign is preserved in full. It was a single self-contained `index.html` of
1,301,188 bytes, with all five photos embedded as base64 and no local asset files,
so one file is the entire site.

It is kept in four places:

| Where | What it is |
| --- | --- |
| Tag `live-site-v1` | Annotated tag on commit `7f41169`, the exact commit that was live |
| Branch `backup/live-site-v1` | Same commit, kept as a branch so it is visible in the GitHub UI |
| `index.html` at the repo root | Still present on `main`, untouched by the redesign |
| Git history | Every earlier version of the old site |

Verified on 2026-12-14: the copy in tag `live-site-v1` is byte for byte identical to
what the live URL was serving, SHA-256 beginning `503aa44ca195d405`.

## Option 1: roll back without touching git

The old `index.html` is still at the repo root, so the previous site can be put back
by changing one setting.

1. Repository Settings, then Pages.
2. Under Build and deployment, set Source to "Deploy from a branch".
3. Choose branch `main` and folder `/ (root)`, then Save.

GitHub then serves the root `index.html`, which is the v1 site exactly as it was. The
URL does not change. To go back to the new site, set Source to "GitHub Actions" again
and re-run the Deploy portfolio workflow.

## Option 2: restore the file from the tag

If the root `index.html` has been removed or edited:

    git checkout live-site-v1 -- index.html

## Option 3: return main entirely to v1

This discards the redesign from `main`. The redesign stays on the `redesign-v2`
branch and in history either way.

    git checkout main
    git reset --hard live-site-v1
    git push --force-with-lease origin main

Then switch the Pages source back to "Deploy from a branch" as in Option 1.

## Do not do these

These are the only things that break the old URL for people who already have it:

- Renaming the `Hrushik-Portfolio` repository. The repo name is the URL path, and
  Pages URLs do not reliably follow a rename.
- Deleting the repository.
- Making the repository private. On the free plan Pages only publishes from a
  public repository.
- Disabling Pages.
