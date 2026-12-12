# We listen, we don't judge

safespace2speak is an emotional support platform for Nigerian teens and young adults. I designed and built it end to end: anonymous accounts, daily mood check-ins and a private journal, peer support rooms, booking and private chat with counsellors, and a crisis page anyone can open without signing up. Every part of it is designed around one question: will someone who is struggling feel safe here?

![](/work/safespace2speak/01.jpg)

![](/work/safespace2speak/02.jpg)

#### The problem

## Young people carry a lot, and say very little

Many young people in Nigeria deal with exam pressure, family expectations, relationships and questions of faith and identity without anyone to talk to. Stigma makes it hard to speak up under your own name, professional help can feel out of reach, and general social media is not a safe place to be vulnerable.

The people who want to help, a small team of counsellors and peer supporters, had no private, organised way to reach them: just phone numbers passed around and chats spread across personal apps.

### Design goal

Give young people a calm, anonymous place to check in with themselves, talk to peers and reach a counsellor, make the right level of help obvious at every moment, and be honest about who can see what and what the team can and can't offer.

#### Who it's for

## Three roles, and one team on call

Most of the design work was about trust between these groups: what each one can see, and what each one is responsible for.

#### Members

### Teens & young adults

Sign up with a generated nickname like QuietRiver23. Check in, journal, post in rooms and book a counsellor, and choose if and when to reveal who they are.

#### Counsellors

### The support team

Accept sessions, chat privately with clients, and send each session's outcome and level of concern to the admins.

#### Admins

### Safeguarding

Manage roles and counsellor profiles, review counsellor reports and reported posts, and step in when someone may be at risk.

#### Crisis line

### Two named people

Samuel and Ifeoluwa's numbers sit on a public crisis page next to emergency services, with honest availability.

#### Part one

## UI/UX design

Designing a space that feels warm rather than clinical, routes people to the right kind of help, and never asks for more than someone is ready to share.

#### The core flow

## From "how are you?" to the right kind of help

The product isn't organised around features; it's organised around how someone feels right now. Every entry point leads to one of three levels of support, and the most urgent one is always one tap away.

- Check inOne tap on the dashboard: Awful, Low, Okay, Good or Great

- A gentle replyLow moods get a soft nudge towards support; good days get a gratitude prompt

- Choose a pathWrite privately, talk to peers, or book a counsellor

- Urgent help"Need Immediate Help?" is on every screen, signed in or not

### A wellness space, not a stats page

- The first question is the one that matters: "How are you feeling today?" One tap logs it, with no forms.

- Four actions phrased as needs (express my thoughts, talk to someone, connect with others, take a quiet moment) instead of feature names.

- A rotating affirmation ("You are not alone", "One small step at a time") and a weekly emoji strip replace counts. No streaks, no scores.

![Dashboard greeting HopefulSunrise98 with an affirmation, a five-option mood check-in, four needs-based cards and a seven-day mood strip](/work/safespace2speak/03.jpg)

*The member dashboard*

### Three levels of urgency, one honest page

- Split by how someone feels: in immediate danger (call 112), overwhelmed (call or text the team), or struggling but not urgent (book, journal, talk to peers).

- It says plainly that the team are volunteers, not a 24-hour service, and when confidentiality might have to be broken. Trust comes from not over-promising.

- Breathing exercises are optional, and two of the three avoid holding the breath, which can make anxiety worse for some people.

![Crisis page with a red emergency services 112 card, two team contacts with an availability note, non-urgent options and an optional breathing exercise with three choices](/work/safespace2speak/04.jpg)

*Public crisis page, no account needed*

### Peer support with guard rails

- Each room says what it is: peer support from other members, not professional advice, with the room guidelines one tap away.

- If a draft mentions self-harm or suicide, a gentle note appears with 112 and the team's contacts. It never blocks the post or shames the writer.

- Every post can be reported. "Someone may be at risk" is the first reason in the list, and those reports go to the top of the admin inbox.

![Anxiety Support room with a guidelines note, a draft post that triggered a gentle crisis note, and posts with report buttons](/work/safespace2speak/05.jpg)

*A crisis note appears while typing*

![Admin dashboard with a reported posts inbox; a post flagged as may be at risk is highlighted at the top, above a spam report](/work/safespace2speak/06.jpg)

*At-risk reports reach admins first*

### Anonymous by default, personal by choice

- Booking a counsellor opens a private chat with read receipts and file sharing. Only the two people in the conversation can open what's sent.

- Members can reveal their identity to one counsellor, choosing exactly what to share (a first name, a phone number, a note), and can stop sharing at any time.

- The counsellor sees a clear card reminding them the details are confidential. Nobody else, including other counsellors, sees them.

![Counsellor's view of a private conversation with a card showing the client chose to share the name Maya and a note, above the message thread](/work/safespace2speak/07.jpg)

*A client chose to share their name*

### Reflection, not measurement

- One mood scale in words everywhere. An early version showed "8/10" on the dashboard and five faces on the check-in; turning feelings into scores felt like a test.

- Guided prompts ("What would you say to a friend feeling the way you do?") help with the blank-page problem.

- Every entry can be edited or deleted, and a lock line says who can read it: only you, not counsellors or admins.

![Wellness page on a phone with the mood check-in and weekly strip](/work/safespace2speak/08.jpg)

*Wellness on a phone*

![Dashboard on a phone with mood check-in, needs cards, a compact Help button and bottom navigation](/work/safespace2speak/09.jpg)

*Bottom navigation*

### Say exactly who can see what

- The profile page spells it out for this person: what other members, counsellors and admins can see, based on their own anonymity setting.

- Members can download everything the platform holds about them, or permanently delete their account, from the same page.

- A plain-language privacy notice, terms and community guidelines describe what the code actually does.

![Profile page with account details, a Who can see what panel, password change, and Download my data and Delete my account buttons](/work/safespace2speak/10.jpg)

*Profile with privacy controls*

#### Iterating on feedback

## An outside review, and what changed

After the first live version, an independent reviewer went through the platform and wrote a product and UX review. Its message was clear: keep the brand and the features, and put the effort into trust, clarity and safeguarding. I worked through it point by point.

The review said

What I changed

Verify homepage statistics and testimonials; clarify what "24/7" means.

Removed unverified numbers and placeholder quotes. Replaced them with "Who you'll talk to", separating peers, counsellors and crisis support, and an FAQ that says the website is open 24/7 but the team isn't.

The dashboard feels like a conventional dashboard.

Led with "How are you feeling today?", needs-based actions and a weekly mood strip; moved counts out.

Mood switches between five options and a score out of ten.

One word-based scale everywhere, shared from a single module.

Distinguish immediate danger, crisis and distress; avoid implying round-the-clock help.

Rebuilt the crisis page in three tiers with 112, honest availability and confidentiality limits.

Make reporting easy; establish moderation and escalation.

Report button on every post, an admin inbox with at-risk reports first, room guidelines and crisis prompts.

Explain anonymity; add data export and account deletion.

"Who can see what" on the profile and a privacy notice; one-click data download; password-confirmed deletion.

Bottom navigation on phones; check contrast and focus.

Added a bottom bar, a darker coral for text that passes WCAG AA, and a stronger focus outline.

Counsellor ratings should be genuine.

Removed the default 5.0 ratings; cards show specialties and whether they're taking new clients.

#### Visual system

## Soft enough to feel safe, clear enough to act on

The logo, two people forming a heart, sets the tone: coral and sky on a calm, airy background, rounded shapes and friendly type. The challenge was keeping that softness without losing readability or making urgent actions look gentle.

### Coral for buttons, a darker coral for words

Brand coral on white fails contrast for text, so links and labels use a deeper coral that passes WCAG AA, while buttons keep the bright brand colour with dark text.

### Red is reserved for urgent help

Only the "Need Immediate Help?" button, the emergency card and at-risk reports use red, so it always means "this is the urgent thing".

### Language that doesn't judge

"Anonymous friend", "Okay is okay", "Not sure how to start? Tap one." The copy avoids clinical terms and never assumes how someone should feel.

### Motion that calms, and can be turned off

Affirmations fade in word by word and the breathing circle grows slowly. All animation respects the device's reduced-motion setting.

#### Part two

## Full-stack development

A React app and an Express API on PostgreSQL, where privacy rules live on the server, files are never public, and the whole thing runs on free hosting.

#### Stack

## Small, proven tools, kept simple

- React 19

- Vite

- React Router

- Tailwind CSS 4

- Node.js

- Express 5

- PostgreSQL

- Socket.io

- JWT & bcrypt

- Zod

- S3-compatible storage

- Neon

- Render

#### In the browser

### One React app, three roles

- Navigation is built from the signed-in user's roles

- Live chat, read receipts and inbox updates over a socket

- Phone-first layouts with a bottom bar below the large breakpoint

#### The API

### Every rule checked on the server

- Each query is filtered by the user's id and role

- Not-yours returns 404, so ids can't be probed

- Input validated with Zod; sign-in and sign-up rate-limited

#### Data & files

### Postgres and a private bucket

- 12 tables with cascading deletes for account removal

- Additive, re-runnable migrations

- Attachments in object storage, streamed through permission checks

#### Hard problems

## What I had to solve

### Rebuilding a prototype into a product I own

Supabase to Express

The first version was a no-code prototype on hosted auth and row-level security. I rewrote it as a React app with its own Express API: bcrypt and JWT for login, permission checks in the API in place of database policies, Socket.io in place of hosted realtime, and permission-checked downloads in place of public file links. That made every privacy rule explicit, testable and in one place.

### Moving databases without rewriting the app

MySQL to PostgreSQL

The API was first written for MySQL. To move to PostgreSQL (and free hosting on Neon) without touching every route, I wrote a small database layer that keeps the old interface: it converts ? placeholders, adds RETURNING id to inserts, and returns the same row counts. Routes changed only where SQL really differed.

### Anonymity that holds up everywhere

One rule for names

Whether a counsellor sees a nickname, a display name or a name the client chose to share depends on three settings. That decision is written once, as a single SQL expression used by every query that shows a client's name, so the inbox, the chat, session lists and counsellor reports can't disagree or leak a name.

### Files only the two people can open

Private object storage

Attachments are stored under random keys and never served directly. Every download goes through the API, which checks the person is in that conversation, then streams the file. A storage module switches between local disk in development and any S3-compatible bucket in production, and deleting an account removes its files too.

### Safeguarding built into the data

Reports, reviews, limits

Counsellors file a report on each session with an outcome and a level of concern; admins see high concern first and editing sends a report back for review. Members can report posts once each, with at-risk reports sorted to the top. Sign-in, sign-up and password attempts are rate-limited, and the last admin can't delete their own account.

### Free hosting that still works

Neon + Render

One Express service serves the API, the live chat and the built React app on Render's free tier, with Postgres on Neon. I made the connection code tolerant of quoted connection strings and made sure errors never print them, after a deploy log once exposed one. Schema changes ship as additive migrations run before each deploy.

#### Where it stands

## Live, and getting ready for a careful pilot

The platform is live with the review's changes in place. The next steps are about people and process as much as code.

- Controlled pilotOpen to a small group with the team on hand, and watch where people hesitate or drop off.

- Safeguarding processAgree who responds to at-risk reports and how fast, verify counsellor credentials, and review the privacy notice against Nigerian data protection law.

- Account safetyPassword reset by email, two-step sign-in for admins, and blocking and muting in rooms.

What I learned

> On a platform like this, honesty is a design feature. Saying "we're not a 24-hour service", showing exactly who can see what, and removing numbers I couldn't back up did more for trust than any illustration.