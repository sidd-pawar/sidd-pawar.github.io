# sidd-pawar.github.io

My portfolio and notes. Plain HTML, CSS and JavaScript. No framework, no build step and no cost.

```
index.html        home page (hero route, about, journey road, impact, projects, notes, contact)
blog.html         all notes, with category filters
post.html         a single note (renders the Markdown)
js/data.js        ← ALL CONTENT: journey stops, metrics, projects, links
js/home.js        animations: hero route, scroll-drawn road, counters
js/common.js      theme toggle, nav, reveal, helpers
css/style.css     all styling (colours are at the top)
posts/*.md        blog posts in Markdown
posts/index.json  list of posts (generated - don't edit by hand)
tools/posts.py    creates posts and rebuilds the index
assets/           resume PDF and images
```

---

## Part 1 - Run it on your Mac (local)

**Step 1. Put the folder somewhere sensible**
Unzip it to, for example, `~/Desktop/siddpawar/sidd-pawar.github.io`.

**Step 2. Start a local server**
Open Terminal and run:

```bash
cd ~/Desktop/siddpawar/sidd-pawar.github.io
python3 -m http.server 8000
```

**Step 3. Open it**
Go to **http://localhost:8000** in Chrome. Leave Terminal running; press `Ctrl + C` to stop it.

> Don't just double-click `index.html`. The page will open, but the notes need a server to load.

**Step 4. Edit and refresh**
Open the folder in VS Code (`code .`). Change something in `js/data.js` (your LinkedIn URL first), save, then refresh the browser (`Cmd + Shift + R` for a hard refresh).

- Add or remove a journey stop → edit the `journey` list. The road redraws itself.
- Change colours → the `:root` block at the top of `css/style.css`.
- Replace the resume → overwrite `assets/Siddhesh_Pawar_Resume.pdf` (keep the name).
- Profile photo → save a square, well-lit headshot as `assets/profile.jpg` (about 600×600). Until it exists, your initials show instead.
- Change the accent colour → edit `--accent` / `--accent-2` at the top of `css/style.css` (a few alternatives are listed there).

**Step 5. Write a note**
Open a second Terminal tab in the same folder:

```bash
python3 tools/posts.py new "What I learned at the dbt meetup" --category Event
```

This creates `posts/2026-xx-xx-what-i-learned-at-the-dbt-meetup.md`. Open it, write in Markdown, save, then run:

```bash
python3 tools/posts.py index
```

Refresh the page and the note appears on the home page and under Notes.
Categories: `Learning`, `Reading`, `Event`, `"Project log"`. Set `draft: true` to hide a post.
`posts/_template-event.md` is a ready-made event write-up to copy.
Images: put them in `assets/img/` and use `![caption](assets/img/photo.jpg)`.

---

## Part 2 - Put it on GitHub Pages (free)

Do this once you're happy with it locally.

1. On GitHub, create a **public** repo named exactly **`sidd-pawar.github.io`**.
2. In Terminal, inside this folder:
   ```bash
   git init
   git add .
   git commit -m "First version of portfolio"
   git branch -M main
   git remote add origin https://github.com/sidd-pawar/sidd-pawar.github.io.git
   git push -u origin main
   ```
3. On GitHub, open the repo, then **Settings → Pages → Source: Deploy from a branch → `main` / `(root)` → Save**.
4. Also **Settings → Actions → General → Workflow permissions → "Read and write"**. This lets the blog index update itself when you add posts on github.com.
5. After about a minute, the site is live at **https://sidd-pawar.github.io**.

Updating it later: edit locally, check it at localhost, then
```bash
git add . && git commit -m "Add dbt meetup note" && git push
```
