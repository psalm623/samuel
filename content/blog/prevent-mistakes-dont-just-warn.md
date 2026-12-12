---
title: Design software that prevents mistakes, don't just warn about them
description: Why I build checks into the workflow itself, and what that looked like on a school management platform and a university onboarding system.
date: 2026-12-12
draft: true
---

Most software treats mistakes as the user's problem. You type something wrong, a red message appears, and it's up to you to notice it, understand it and fix it. That works when the person using the software is careful, confident and not in a hurry. In my experience, that describes almost nobody at the end of a school term.

One principle I keep coming back to is simple: **prevent errors, don't just warn about them.**

## Where mistakes actually come from

When I started designing Akadah, a school management platform for Nigerian secondary schools, the problem wasn't that teachers were careless. It was that the process gave mistakes nowhere to be caught. Scores lived in spreadsheets, someone compiled them into report cards at the end of term, and errors such as a missing CA or a score typed into the wrong column were often found by parents, not by the school.

A warning message wouldn't have fixed that. The fix was to change the workflow.

## Build the check into the process

In Akadah, exams and CAs are reviewed by heads of department before results go out. Results are only published when every class is ready. The check that schools *should* do, and usually skip under time pressure, became a step the software walks people through.

The same thinking shaped the HR onboarding system I designed for a university with more than 1,000 staff. Instead of asking people to type their staff ID (and occasionally get it wrong), the design removed typed staff IDs entirely. You can't mistype a field that isn't there.

## Three questions I ask on every project

1. **Where could this go wrong?** Walk through the real task, not the ideal one, and note every point where someone could enter the wrong thing or skip a step.
2. **Can the software make the wrong thing impossible?** Pick from a list instead of typing, pre-fill what we already know, disable actions until the prerequisites are done.
3. **If not, can it catch the mistake early?** Validate as people work, and send things for review before they reach the people who will be hurt by an error.

Warnings still have their place. But every time I replace one with a design that simply doesn't allow the mistake, the product gets calmer to use, and the people relying on it get better results.

*If you're building software for a school, a business or an organisation and want it to work this way, [let's talk](/#contact).*
