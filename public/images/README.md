# Images

Drop images in this folder, then set the matching `image` path
(for example `image: "/images/hero.jpg"`). Any slot with `image: null` shows a styled placeholder.

| File           | Where to set it                                       | Size (approx) |
| -------------- | ----------------------------------------------------- | ------------- |
| hero.jpg       | `lib/content.js` → `hero.image`                       | 1000 x 1200   |
| aesthetic.jpg  | `services[0].image` + `lib/programs.js` aesthetic     | 1200 x 900    |
| hijamah.jpg    | `services[1].image` + `lib/programs.js` hijamah       | 1200 x 900    |
| courses.jpg    | `services[2].image` + `lib/programs.js` professional  | 1200 x 900    |
| academic.jpg   | `services[3].image` + `lib/programs.js` academic      | 1200 x 900    |
| skills.jpg     | `services[4].image` + `lib/programs.js` skill dev     | 1200 x 900    |
| welfare.jpg    | `services[5].image` + `welfare.image`                 | 1200 x 900    |
| academy.jpg    | `academy.image`                                       | 1200 x 900    |
| building.jpg   | `about.image` (home "Our Mission")                    | 1200 x 900    |
| about.jpg      | `aboutPage.image` (About page; falls back to building)| 1200 x 900    |
