# Tailwind Social automations

[Get a workspace key](https://social.tailwind.reviews/docs/authentication) · [API](https://social.tailwind.reviews/api) · [Download all files](https://github.com/ivanshyla/tailwind-social/releases/download/automation-v1.0.0/tailwind-social-automation.zip)

| Platform | Start here | Operations |
| --- | --- | --- |
| Self-hosted n8n | [Install node](n8n/README.md) | Accounts, media, posts, drafts, scheduling, publishing |
| n8n Cloud | [Import HTTP workflow](n8n-http/) | Accounts, media, posts, drafts |
| Make | [Import blueprint](make-blueprints/) or [build app](make/README.md) | Four HTTP templates and six custom app modules |

Start with the accounts template. In n8n HTTP workflows select a Header Auth credential with header name `Authorization` and value `Bearer YOUR_WORKSPACE_KEY`. For Make, follow the [connection guide](make/README.md). Never save secrets in workflow files.

The included scenarios have no schedule. Draft creation writes to your workspace. Scheduling and publishing may consume credits and deliver publicly. Verify the destination before confirming.
