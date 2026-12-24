# Log

What changed, why, and how it was checked. Newest first. Add an entry at every stage of work, before you commit.

Copy this for a new entry:

    ## <date>: <what changed, in a few words>

    What: the change, and the files it touched.
    Why: the reason, or the request it answers.
    Checked: what you ran and what you looked at. Say what you did not check.
    Next: anything left open.


## 24 December 2026: shorter “How it works”

What: the room, the README and `AGENTS.md` now say what the code does and that it runs in your browser (`src/room/Room.tsx`, `README.md`, `AGENTS.md`).
Why: the owner asked for the site not to discuss how its code was made.
Checked: `npm test` and `npm run build`.
Next: nothing planned.

## 24 December 2026: two corrections

What: the start screen now says exactly what is kept: your recording is never saved or sent, though you can save the finished piece. The README no longer says “seven players” (`Room.tsx`, `README.md`).
Why: both were wrong.
Checked: `npm test` and `npm run build`.
Next: nothing planned.

## 24 December 2026: first version

What: moved out of the portfolio into its own repository, with a live site at https://priyanshu-mishra.github.io/hum-it/ and a workflow that runs the checks before every publish.
Why: so it can be read, run and developed alone, like the other side quests.
Checked: `npm test`, `npm run build`, and the live page in Chromium at 1440 and 390 px wide: no errors, nothing cut off at the sides. Not checked: real humming, by a real person, on a real microphone.
Next: try it with several voices and note which notes it mishears.
