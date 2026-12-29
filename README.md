# Subhash Roy · Full-stack developer

[Portfolio](https://subhashroy378-sys.github.io/) · [Kisaan Connect case study](https://subhashroy378-sys.github.io/#case-study) · [Contact](https://subhashroy378-sys.github.io/#contact)

My portfolio introduces my MERN development work and documents how I built [Kisaan Connect](https://kisaan-connect-api.onrender.com/), a grocery marketplace for shoppers and farmers. The [marketplace source](https://github.com/subhashroy378-sys/Kisaan-Connect-Pvt.-Ltd.) lives in a separate repository.

## Project structure

| File or folder | Purpose |
| --- | --- |
| [index.html](index.html) | Page content, project links, social metadata and initial theme selection |
| [assets/css/portfolio.css](assets/css/portfolio.css) | Responsive layout, frosted navbar and light and dark themes |
| [assets/js/portfolio.js](assets/js/portfolio.js) | Theme switch, mobile menu, case study and copy-email action |
| [assets/images](assets/images) | Profile photo and marketplace preview |
| [assets/licenses](assets/licenses) | Bootstrap Icons license |
| [Pages workflow](.github/workflows/static.yml) | Publishes the website from main |

## Local preview

Run this command from the repository root with Python 3 installed.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open http://127.0.0.1:8000/ in your browser. The site uses HTML, CSS, JavaScript, Bootstrap 5 and Google Fonts. Bootstrap and fonts load from external servers. No package installation is required.

## Updating the site

Edit the relevant files, then check the mobile menu, theme switch, images, case study and contact links. Keep private information and credentials out of the repository. Push to main and check the [Pages deployment](https://github.com/subhashroy378-sys/subhashroy378-sys.github.io/actions). The workflow publishes index.html and assets only.
