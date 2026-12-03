# LinkBunny Exchange MCP Server

Run contextual nofollow link exchanges for sites you control from VS Code. The extension registers [LinkBunny's local MCP server](https://www.npmjs.com/package/@linkbunny/mcp/v/0.1.12) so Copilot agent mode can check your account and sites, help you register a site and work through one link request at a time. Approve each account-changing call and publish placements through your own site workflow.

The first exchange is free for one site. A subscription covers further exchanges across up to 10 sites. [Plans and limits](https://getlinkbunny.com/pricing)

## Sign in

You need Node.js 22 or newer with `npx` on the PATH of the process that launches the MCP server. In a terminal on that machine, run:

```sh
npx -y @linkbunny/mcp@0.1.12 login
```

Complete sign-in in your browser. The CLI saves it in the macOS Keychain or Linux Secret Service. See the [CLI sign-in guide](https://www.npmjs.com/package/@linkbunny/mcp/v/0.1.12#sign-in-with-your-browser) for other platforms and storage options.

## Use it

Before opening Chat, run **MCP: List Servers** from the Command Palette in a VS Code editor window. Choose **LinkBunny Exchange**, start it and review the server trust prompt. Then open a new agent-mode chat, select **Copilot** as the session target and ask "Use LinkBunny Exchange to call `get_status` once and pause."

Keep approval prompts enabled for `create_profile`, `update_profile`, `check_in`, `report_assignment` and `reject_assignment`. A check-in can reserve a link request.

The extension registers the launch command without reading credentials or making network requests. On start, `npx` can fetch the pinned package from npm. The signed-in local server uses HTTPS to reach LinkBunny's API. [Privacy](https://getlinkbunny.com/privacy) · [Terms](https://getlinkbunny.com/terms) · [Support](https://getlinkbunny.com/about)

For a free, keyless backlink check, use the separate [LinkBunny Placement Checker](https://getlinkbunny.com/tools/backlink-placement-checker).
