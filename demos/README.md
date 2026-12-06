# Demo builds

Sample n8n workflows by Shams Ul Haq for GoHighLevel automation. These are **demo templates, not client projects**. Each one is a starting point: import it into n8n, replace the `YOUR_...` placeholders with your own keys, IDs and links, and test before going live.

- [`speed-to-lead.json`](speed-to-lead.json) — **Speed to lead: Facebook lead to GoHighLevel with instant SMS.** A new ad lead is cleaned, saved to GoHighLevel and texted inside a minute, with a second nudge if they stay quiet.
- [`ai-lead-scoring.json`](ai-lead-scoring.json) — **AI lead scoring: OpenAI rates each enquiry and tags it in GoHighLevel.** OpenAI reads the enquiry, scores it hot, warm or cold with a one-line reason, and the tag lands on the GoHighLevel contact.
- [`missed-call-text-back.json`](missed-call-text-back.json) — **Missed call text back with team alert.** When a call goes unanswered the caller gets a text straight away and the team gets a Slack alert to ring back.
- [`stripe-payment-to-pipeline.json`](stripe-payment-to-pipeline.json) — **Stripe payment to GoHighLevel: mark paid and notify.** A successful Stripe checkout tags the contact as a customer in GoHighLevel and tells the team in Slack.
- [`review-request.json`](review-request.json) — **Review request two hours after a completed appointment.** Two hours after an appointment is marked complete, the customer gets a friendly text with the review link.
- [`daily-pipeline-digest.json`](daily-pipeline-digest.json) — **Daily pipeline digest: open opportunities summarised to Slack.** Every morning at 8, open opportunities are pulled from GoHighLevel, totalled by stage and posted to Slack.

## How to use

1. In n8n, open a new workflow and choose **Import from File**.
2. Replace every `YOUR_...` value (GoHighLevel private integration token, location ID, Slack webhook, OpenAI key, booking and review links).
3. Point the trigger at your source (ad platform, GoHighLevel workflow webhook, Stripe).
4. Run once with test data, then activate.

Need one of these built into your account? [Book a free 30-minute call](https://link.automationhub.solutions/widget/bookings/30-min-consultation-call-calendar).
