---
title: "Slop is good."
date: 2027-01-01
description: "AI makes it easier to try things we otherwise wouldn't have attempted, even when the first result is slop."
---

> And when life hurts you—because it will—remember the hurt. The hurt is good. It means you're out of that cave.
>
> — Jim Hopper, Stranger Things

Lately, I've been hooked on watching [xQc create video games with AI](https://www.youtube.com/watch?v=xn62VNS-IsM). His approach involves everything from motion capture to rage-prompting and occasionally gaslighting AI agents. It's entertaining to watch someone experiment without being constrained by how things are traditionally built.

<figure style="max-width: 320px; margin-inline: auto;">
  <a href="https://www.youtube.com/watch?v=4G2yx7JB-ww"><img src="https://abhishek-rr.github.io/blog/xqc-motion-capture.gif" alt="xQc in a bodysuit recording ping-pong swings for his AI-built game" width="320" height="307" loading="lazy" decoding="async" /></a>
</figure>

A lot of viewers criticize the games he produces for being slop. And sure enough, they are. But I find what happens afterward much more interesting.

Once he has a playable game, he starts thinking about how to position the assets, how the physics should feel, and how to make the game challenging without making it frustrating. These are small, thoughtful decisions that eventually make a game enjoyable. Having a working prototype gives him a reason to care about them.

## What happens after slop?

I recently built a prototype of a workflow orchestration tool called [Oridag](https://oridag.com). Before writing any code, I spent a considerable amount of time thinking about what I wanted to build, why, and how.

But once the prototype started taking shape, questions that had initially seemed trivial became surprisingly difficult. How should the daemon work? How should approvals work? How could it integrate seamlessly with the cloud?

I'd also delegated parts of the software design to the agent. Now that I'm making improvements, I'm going through the rather gruelling process of mapping out the codebase and understanding its execution flows so I can actually review the code being written.

In hindsight, I wish I'd understood these things before the first implementation. I would have made better decisions and been more opinionated about the design.

But I didn't have that expertise. And I'm not sure I would have attempted the project in the first place if acquiring that expertise had been a prerequisite.

## Slop doesn't guarantee learning

An obvious criticism of this approach is that you can keep generating slop to fix existing slop.

That's true. In fact, an [Anthropic study](https://www.anthropic.com/research/AI-assistance-coding-skills) found that developers learning an unfamiliar Python library with AI assistance demonstrated worse comprehension than those who worked without it. Interestingly, some participants who generated code first and then actively tried to understand it performed well.

The distinction matters.

If you genuinely care about making something useful, you're eventually going to encounter things about it that bother you. The game doesn't feel right. The interface is awkward. The code is difficult to change.

You now have a reason to understand things that might have seemed uninteresting or intimidating before. Whether you use AI to help you understand them or figure them out yourself, you still have to make thoughtful decisions about what you want to improve.

You can defer some of the work that goes into building a good product. You can't necessarily avoid it.

## Getting out of the cave

What excites me about AI is that it makes it easier to try things I otherwise wouldn't have attempted.

I worry that the growing disgust towards AI-generated slop discourages exactly this kind of experimentation. There's a difference between criticizing a bad product and making someone feel embarrassed about producing a bad first iteration.

We should still hold finished products to high standards. But I don't think we need to hold someone's first attempt at an unfamiliar craft to those same standards.

Don't be afraid of producing slop. Be curious about what bothers you about it.

At least you're out of the cave.
