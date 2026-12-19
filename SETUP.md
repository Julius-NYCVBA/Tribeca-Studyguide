# Tribeca Studyguide: setup

The study site for Tribeca Team 1 and Team 2. Players pick their name, read the guide for each day,
pass a check to open the next day, and take the final test on Dec 28. The coach page shows everyone's progress.

## 1. Put the site on GitHub (5 minutes)

1. On github.com, make a new public repository called `Tribeca-Studyguide` (GitHub turns the space into a dash).
2. Click "uploading an existing file" and drag in everything from this folder, including the `icons` folder.
   Commit.
3. Settings, then Pages: Source "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. About a minute later the site is at https://julius-nycvba.github.io/Tribeca-Studyguide/

## 2. Turn on progress tracking (10 minutes, free)

1. Sign in at supabase.com and make a new project (any name, free plan).
2. Open the SQL Editor, paste all of `tribeca.sql` (sent separately, not in this folder) and press Run.
   Keep that file private: it holds the coach code.
3. Project Settings, then API Keys: copy the Project URL and the publishable key (starts with `sb_publishable_`).
4. On GitHub, open `config.js`, click the pencil, paste both values between the quotes, and commit.

## 3. Check it

- Coach page: https://julius-nycvba.github.io/Tribeca-Studyguide/coach.html (enter the coach code once per device).
- Try the whole road yourself without saving anything: https://julius-nycvba.github.io/Tribeca-Studyguide/?preview

## 4. Send the players the link

https://julius-nycvba.github.io/Tribeca-Studyguide/

## Changing things

- Dates: `start` in `config.js` is Day 1. Day 10 (the final test) is 9 days later.
- Names, numbers and lineups: `data.js`, copied from the rotation packets.
- Coach code: edit it at the bottom of `tribeca.sql` and run the file again in Supabase.
