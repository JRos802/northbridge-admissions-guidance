# GitHub Pages Deployment

## Chosen deployment mode

This repo is set up for **GitHub Pages branch publishing from `main` using the repository root (`/`)**.

## Why this mode was chosen

This project is already a pure static site:

- HTML pages at the repo root
- shared CSS in `css/`
- shared JavaScript in `js/`
- static assets in `images/`
- no `package.json`
- no build tooling
- no generated output folder

GitHub's current Pages guidance recommends publishing from a branch when you do not need control over a build process, and using GitHub Actions only when you need a custom build step. This repo does not need a build step, so branch publishing is the simplest and most robust option.

## Repo checks completed

- Confirmed the site is static HTML, CSS, and vanilla JavaScript only.
- Confirmed there is no build step.
- Confirmed local asset paths are relative, so the site works under a project Pages URL such as `/repo-name/`.
- Confirmed there are no router base-path issues because this site uses separate HTML files, not client-side routing.
- Left the existing metadata placeholder domain in place for now. Functional site paths are already safe for Pages, but `og:url`, `og:image`, and the structured-data URL should be updated after the final GitHub repo URL or custom domain is known.

## How to redeploy

Once GitHub Pages is configured to publish from `main` and `/(root)`:

1. Commit your changes locally.
2. Push to `main`.
3. GitHub Pages will publish the updated files from the root of the branch.

## GitHub UI settings

After the repository exists on GitHub:

1. Open the repository on GitHub.
2. Go to **Settings -> Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch **`main`**.
5. Select folder **`/(root)`**.
6. Click **Save**.

## Custom domain later

### Placeholder

Custom domain placeholder: `yourdomain.example`

Do not add a live `CNAME` file until you know the exact domain you want to use.

### When you are ready

1. Set the custom domain in **Settings -> Pages**.
2. If you want the domain tracked in git, add a root-level `CNAME` file containing the domain on one line.
3. Configure DNS:
   - For a `www` or other subdomain, use a **CNAME** record.
   - For an apex domain like `example.com`, use the DNS record type your provider supports for apex routing, such as **A**, **ALIAS**, or **ANAME**.
4. Prefer configuring `www` as well, even if you also use an apex domain.
5. After DNS resolves, enable **Enforce HTTPS** in the Pages settings if GitHub makes it available.

## Notes

- No GitHub Actions workflow was added because it would be unnecessary complexity for this repo.
- If you later add a build step, move to a Pages Actions workflow at that time.
