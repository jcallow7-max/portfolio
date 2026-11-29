# JSC / Portfolio — Version 1.8

A two-page, dependency-free personal portfolio. The featured case study is StagePass. All website assets are bundled; no build process or paid service is required.

## Preview on your Mac

1. Double-click the downloaded ZIP in Finder to extract the `portfolio` folder. If you already have an empty folder named portfolio, keep this completed folder separate or rename the empty one.
2. Open VS Code. Choose File > Open Folder (or press Command + O) and select the extracted `portfolio` folder.
3. Select `index.html` in the Explorer. Right-click and choose Open with Live Server (or click Go Live in the status bar).
4. Click View case study to explore StagePass. Click a screenshot to enlarge it. Press Escape or Close to dismiss it.
5. In Chrome, open DevTools with Command + Option + I, then press Command + Shift + M to preview mobile widths. Check both pages at 320, 390 and 768 pixels; also check desktop. Run Lighthouse on both pages if desired.

## Publish with GitHub Desktop / GitHub Pages

1. Open GitHub Desktop and sign into your GitHub account.
2. Choose File > Add Local Repository, then choose the extracted `portfolio` folder. If it isn't a repository, select the option to create a repository there. If Desktop asks for a parent location and name instead, use the folder's parent as the local path and `portfolio` as the name so it initializes the existing folder. Avoid creating a nested `portfolio/portfolio` directory.
3. Review the files. If GitHub Desktop shows uncommitted files, enter `Initial portfolio release` and click Commit to main. If the initial commit already exists, proceed directly to publishing.
4. Click Publish repository. Name it `portfolio` and uncheck Keep this code private for public GitHub Pages hosting. Publish.
5. Open the repository on GitHub.com. Go to Settings > Pages. Under Build and deployment, select Deploy from a branch, then main and / (root). Click Save.
6. When the deployment is complete, GitHub Pages displays the public URL in Settings > Pages. If your account is `jcallow7-max`, the expected URL is https://jcallow7-max.github.io/portfolio/ (assuming the repository is named portfolio).
7. Open the deployed homepage in an incognito window. Check that StagePass opens, the images load, the live demo link works, and navigation works on a phone. Submit the working homepage URL.

If you already have a repository named `portfolio`, copy the contents of this release into that existing local repository, preserving its hidden `.git` folder. Review the changes in GitHub Desktop, commit them, and push origin. Do not create a second repository or overwrite unrelated work.

## Files

- `index.html` – personal homepage, selected work and about section.
- `stagepass.html` – full case study with eight narrative sections.
- `styles/style.css` – shared design system, responsive layout and homepage graphics.
- `styles/stagepass.css` – case study layout, research evidence and statistics.
- `scripts/main.js` – sphere motion, screenshot enlargement and active section navigation.
- `images/stagepass/` – final interface captures and cropped historical evidence.
- The homepage sphere is rendered entirely in CSS; MIA stands for Make It. Always.
- `images/favicon.svg` – original JSC browser icon.
- `.nojekyll` – static GitHub Pages deployment.

## Evidence and content notes

The case study uses the original team heuristic evaluation, paper testing notes, wireframe revisions, the four-participant prototype report and the November 23/24 homepage Lighthouse audits. The original annotated Ticketmaster critique is the higher-resolution screenshot supplied on November 28. Final interface images come from the November 28 screenshots supplied by the portfolio owner. The final single-ticket view, action screens and purchased-event overview are from November 28. The older lavender homepage and checkout screenshots are earlier implementation captures supplied November 28, not final interface screenshots. The original combined wireframe was cropped into individual screens for readability. The published copy describes a collaborative educational prototype, not a commercial service. The task completion statistic is 19 of 20; checkout time is the mean of 10, 10, 15 and 20 seconds. These are prototype observations, not comparative performance claims. The Lighthouse scores belong to StagePass, not this portfolio.

Before public publication, confirm you have permission to publish the supplied project imagery and any participant photo. The paper prototype image shows hands and the wireframe rather than a face; if permission is unavailable, replace it with an image of the paper prototype alone. Verify the GitHub profile and StagePass live link. NANOS is presented as a compact project entry. Its GitHub link is a filtered repository list until the direct repository URL is confirmed.

## Verification status

Version 1.8 updates the case study heading spacing, process evidence and feedback narrative. Static file and anchor checks, JavaScript syntax and Chromium rendering with bundled assets embedded passed at 320, 390, 768, 1440 and 1920 pixels. Heading separation, image loading, horizontal overflow, image enlargement, Escape, pointer tracking, pause/resume and reduced-motion checks passed. Direct browser navigation was blocked in the testing environment, so verify normal Live Server navigation, Lighthouse and public deployment on your Mac. The exact NANOS repository URL is still unconfirmed; the current link is explicitly a repository search.

## Homepage animation

The CSS sphere rotates its color surface slowly, floats gently and follows the mouse slightly when hovered. Use the Pause motion control below the hero to stop or resume the motion effects. Reduced-motion preferences disable the animation automatically.
