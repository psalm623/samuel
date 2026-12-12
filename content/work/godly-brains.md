# A reading community that fits in a student's pocket

Godly Brains is a ministry that helps young people discover their purpose, develop their leadership and live with biblical integrity, largely through reading together in campus chapters. I designed and built its mobile app: an offline-first library, daily devotionals, chapter forums, events with live audio rooms, and tools for leaders.

![](/work/godly-brains/01.jpg)

![](/work/godly-brains/02.jpg)

![](/work/godly-brains/03.jpg)

#### The problem

## Reading together breaks down between meetings

Godly Brains chapters meet on campuses to read and discuss books. Between meetings, the reading itself happened in scattered places: PDFs forwarded in WhatsApp groups, devotionals posted as images, announcements lost in busy chats, and no way for a leader to see who was keeping up.

Students also read on modest Android phones with patchy, expensive data, so anything that only worked online would fail the people it was meant to serve.

### Design goal

Give every member one calm place to read, reflect and talk with their chapter, that keeps working without a connection, and give leaders simple tools to run their chapter without technical help.

#### Who it's for

## Three kinds of people, three levels of access

#### Member

### The student reader

Wants to download this month's book, read a few pages between lectures, see today's devotional, and know when the next meeting is. Often offline.

#### Chapter admin

### The campus leader

Coordinates one chapter: schedules meetings, hosts audio sessions, sees their members' reading and keeps the chapter's discussions healthy. Shouldn't see or change other chapters.

#### Super admin

### The ministry team

Curates the library and the daily devotionals for everyone, runs ministry-wide events, manages roles and lists books from the Godly Brains Resource Centre.

#### Part one

## UI/UX design

Turning the ministry's habits (read, reflect, gather) into a five-tab app with a clear daily rhythm.

#### Structure

## Five tabs, one daily rhythm

I organised the app around what a member does on a normal day, not around the database. Home answers "what should I do today?", Library is for reading, Community is for talking and gathering, Resources is the ministry's bookshop, and Profile holds personal settings and, for leaders, their tools.

Android's bottom bar comfortably fits five destinations, so lower-frequency screens like reading progress live one tap away from Home and Profile instead of crowding the bar.

### Every tab is labelled

Early builds showed icons only on unselected tabs. For an audience that includes first-time app users, every tab now keeps its label visible at all times. Recognition beats recall.

### Start every visit with the Word

- The Word for Today card leads the screen: the day's scripture set in Merriweather italic on Royal Purple, with one clear action, "Read devotional".

- Streak, badges and pages read sit right below as quiet, tappable stats, motivating without nagging.

- The next event and the book you're reading follow, so the two most likely next steps are always one tap away.

![Home screen with a greeting, the GB logo, a purple Word for Today card quoting Romans 12:2, reading stats and the next event](/work/godly-brains/04.jpg)

*Home*

![Devotional screen titled Renewed, Not Conformed, with the scripture in a purple panel, body text in a serif typeface and a prayer box](/work/godly-brains/05.jpg)

*Daily devotional*

### Download once, read anywhere

- Each book has one primary action that changes with its state: Download to read offline, then Continue reading.

- "Continue reading" sits at the top of the Library with a progress bar, so returning readers never hunt for their place.

- The reader is distraction-free: a slim header with Done and Bookmark, and a page counter with percentage at the bottom.

![Book details for The Pilgrim's Progress showing page 1 of 96, a Continue reading button, Remove download and Discuss this book](/work/godly-brains/06.jpg)

*Book details*

![PDF reader showing the first page of The Pilgrim's Progress with Done and Bookmark controls and a page counter](/work/godly-brains/07.jpg)

*Offline reader*

### Reward the habit, not the binge

- A day counts once you've read for five minutes, a goal small enough to hit between lectures.

- The weekly chart fills in each day you met the goal; today is outlined so you can see what's left.

- Every 7-day run earns a streak freeze that covers one missed day, so a single busy day doesn't wipe out weeks of effort.

- Locked badges show exactly what unlocks them, turning the next milestone into a clear goal.

![Progress screen with a streak card, a weekly reading chart, totals for time, pages and books, and badges](/work/godly-brains/08.jpg)

*Progress & badges*

### Make it obvious who can see what

- Boards are grouped by audience, not by topic: All chapters first, then Your chapter only (marked with a lock), then a board for every book.

- The Godly Brains Open Forum is visually featured so new members find the ministry-wide conversation first.

- Events show the date in a two-tone calendar block and a single, three-way RSVP: Going, Maybe, Can't go.

![Community screen with upcoming events, an All chapters section featuring the Godly Brains Open Forum, and a Your chapter only section](/work/godly-brains/09.jpg)

*Community*

![Event screen for a monthly book review with venue, attendance, linked book and Going, Maybe, Can't go buttons](/work/godly-brains/10.jpg)

*Event & RSVP*

### Leader tools that appear only for leaders

- Members never see admin clutter. Leaders get a "Leader tools" group on their Profile, and only the tools their role allows.

- A chapter admin sees "My chapter members"; a super admin sees "All members" and can change roles in one tap.

- The Resource Centre lists the ministry's books with a direct path to order them on the Godly Brains bookhub.

![Profile screen for a super admin with chapter details and leader tools: manage books, manage devotionals, new event, all members, review reports](/work/godly-brains/11.jpg)

*Profile & leader tools*

![Resource Centre screen with a purple bookhub banner and a button to visit the bookhub to order](/work/godly-brains/12.jpg)

*Resource Centre*

#### Visual system

## Following the Godly Brains brand guidelines

Midway through the project the ministry released new brand guidelines and a new GB monogram. I rebuilt the app's colour tokens, typography and icons to follow them exactly, which was quick because every colour in the app already came from a single theme file.

Primary · Helvetica Neue

Read. Reflect. Lead.

Interface text, headings and labels.

Secondary · Merriweather

“Be ye transformed by the renewing of your mind.”

Scripture, devotionals and long-form reading.

### Lilac needs purple, not white

Candy Lilac is a light colour. White text on it fails contrast, so every lilac surface carries Royal Purple text, and white text only ever sits on purple.

### Serif for the Word, sans for the app

Merriweather marks anything meant to be read slowly (scripture, devotionals, prayers), so the type itself signals "pause here".

### Brand shapes as quiet texture

The four rounded segments of the GB monogram appear faintly on purple feature cards, echoing the identity without competing with content.

### Logo rules respected

The lilac logo is used on dark backgrounds, and the app icon is the purple mark on lilac, exactly as the guidelines specify.

#### Part two

## Mobile development

Building an offline-first React Native app on Supabase, with security enforced in the database rather than trusted to the client.

#### Stack

## A small stack that does a lot

- React Native

- Expo SDK & Expo Router

- TypeScript

- React Query

- Supabase (Postgres, Auth, Storage, Realtime)

- Row-level security

- Edge Functions (Deno)

- pg_cron

- Expo Notifications

- LiveKit (WebRTC audio)

- react-native-pdf

#### On the device

### Works offline first

- Books saved to app storage, read without a connection

- Reading progress, bookmarks and reflections queued locally

- Cached data shown instantly; refreshed when online

#### In the database

### Rules live in Postgres

- Row-level security on every table

- Roles: member, chapter admin, super admin

- Streaks, badges and rate limits computed on the server

#### Server-side

### Jobs & real-time

- Push notifications sent from a queue by an Edge Function

- Scheduled reminders with pg_cron

- LiveKit tokens issued per event, per role

#### Hard problems

## What I had to solve

### Progress that syncs without losing pages

Offline-first sync

Every page turn is written to a local queue and pushed to the server when the phone is back online. The server keeps whichever update is newest, so reading on two devices, or offline for days, never rolls someone's place backwards.

### Streaks you can't fake

Server-side validation

Reading sessions are checked for plausibility on the server before they count towards streaks and badges, and streak "freezes" are granted by the database, not the app. The leaderboard stays fair even if a client is tampered with.

### Opening the app with no signal

Resilient startup

With an expired session and no connection, the auth library waited indefinitely and the app showed a blank screen. I added a short timeout that falls back to the stored session and a cached profile, so the app opens straight into the library offline.

### Chapter admins who only see their chapter

Role-based access in SQL

Permissions are enforced with row-level security and security definer helper functions, so a chapter admin can only create events for, and list members of, their own chapter. Even a modified app can't reach another chapter's data. I verified each rule with rolled-back SQL tests.

### Live audio rooms inside the app

WebRTC with LiveKit

An Edge Function issues short-lived LiveKit tokens with permissions based on the user's role and the event, so hosts can mute or remove participants and members join muted. Getting it right on Android meant configuring the audio session before connecting and requesting microphone permission explicitly.

### Notifications that respect people

Push pipeline

Database triggers queue notifications (new events, replies, reminders). An Edge Function sends them through Expo's push service, and members control each type from their settings. A local daily reading reminder works without the server at all.

#### Where it stands

## Feature-complete and in testing

The Android release build is being tested on members' phones, including fully offline use. The next steps are about getting it into members' hands and learning from real use.

- Launch on AndroidPublish to Google Play with production signing and push notifications enabled.

- iOS releaseThe codebase is cross-platform; the iOS build needs Apple signing and device testing.

- Measure and iterateTrack reading streaks, forum activity and event turnout to see what helps chapters read together.

What I learned

> Designing for students on patchy data changed every decision. Offline wasn't a feature to add later; it shaped the structure of the app, the data model and even the order of the buttons.