# The Missing Minute

A solo-first daily mystery for Reddit. Everyone gets the same four possible times and three evidence cards. One minute fits the evidence.

[Play on Reddit](https://www.reddit.com/r/missing_minute_dev/comments/1yf9qfb/the_missing_minute_open_todays_case/) · [Devvit app](https://developers.reddit.com/apps/missing-minute-game)

## Play
1. Open a playable Reddit post and choose **Open today’s case**.
2. Read the three evidence cards. Cross out times with the small × buttons. You can restore any crossed-out time.
3. Pick a time and select **File my verdict**. The answer and reasoning appear immediately. A hint is available, but never required.
4. Compare results and discuss the case in the comments. The share text does not reveal the answer. Please use spoiler formatting in the discussion.

A new case opens at 00:00 UTC. This edition contains seven short authored cases. It can be solved alone without waiting for other players. The public payload never gives away the answer before a verdict. Redis records at most one signed-in verdict per UTC day per subreddit; logged-out play can reveal an explanation without saving a score.

## Develop and deploy
Use Node 24. Run `npm ci`, `npm run test:types`, `npm run lint`, `npm run test:unit`, and `npm run build`. The game UI calls `GET /api/case` and `POST /api/verdict`; a standalone static server needs mocked HTTP responses for preview. Real play runs through Devvit Web.

Create a Devvit app with the desired slug and set that verified slug in `devvit.json`. With the official Devvit CLI authenticated on the correct account, privately upload using `npx devvit upload` and install into a small test subreddit. Do not publish the app to the App Directory to enter the hackathon. The installation trigger creates a start post; if needed use **Post The Missing Minute** from the moderator menu. Keep the judging post accessible and test a full round.

Built with Reddit's Devvit React starter. See the starter license in LICENSE.
