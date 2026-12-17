# Tailwind Social

Prepare social posts with AI agents, inspect connected channels and review drafts before publishing.

[Workspace](https://social.tailwind.reviews) · [API reference](https://social.tailwind.reviews/api) · [MCP guide](https://social.tailwind.reviews/docs/mcp) · [Official MCP Registry](https://registry.modelcontextprotocol.io/v0.1/servers/reviews.tailwind.social%2Fpublisher/versions/latest)

## Automation integrations

[Install the n8n node](automation/n8n/) · [Make app and blueprints](automation/make/) · [Cloud workflows](automation/)

## First private draft

Download the [latest release](https://github.com/ivanshyla/tailwind-social/releases/latest) or clone this repository. Use Node.js 20+ or Python 3.9+. Both clients use the standard library only.

Create a workspace key in **Agents & API** and store it as `TAILWIND_SOCIAL_API_KEY` in the environment of your server process. Keep it out of browser code, logs, prompts and version control. Use one key per integration.

### JavaScript

```js
import { client } from './tailwind_social.mjs';
const api = client();
console.log('Connected:', (await api.accounts()).length);
const post = await api.draft('Product preview for review');
console.log(post.id, post.status);
```

Run `node example.mjs` from the repository root.

### Python

```python
from tailwind_social import Client
api = Client()
print('Connected:', len(api.accounts()))
post = api.draft('Product preview for review')
print(post['id'], post['status'])
```

Run `python3 example.py` from the repository root. Each example creates one private draft. Find its ID in Posts. If a request times out, check Posts before retrying.

## Client methods

| Method | Result |
| --- | --- |
| `accounts()` | Connected accounts in the current workspace |
| `drafts()` | Recent private drafts |
| `media()` | Workspace media assets |
| `draft(text)` | A private text draft without scheduling or delivery |

JavaScript methods return promises. Use the [publishing API](https://social.tailwind.reviews/docs/publishing) for delivery.

## Connect an MCP client

Use the Streamable HTTP endpoint `https://social.tailwind.reviews/api/mcp`. Set the Authorization header to `Bearer` followed by a space and your workspace key using the client's secret store. The [server manifest](server.json) describes the header. Check tool permissions before enabling writes.

Public discovery tools include `list_plans_and_credits` and `search_ugc_creators`. For a local stdio bridge, follow the [setup guide](https://social.tailwind.reviews/docs/mcp).

## Troubleshooting

On HTTP 401, check that your key belongs to Tailwind Social. Revoke any exposed key immediately. Never include a key in a support request.
