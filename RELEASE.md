# Release notes for maintainers

The extension ID is `linkbunny.linkbunny-exchange`. Its public source
repository is [hboon/linkbunny-exchange-vscode](https://github.com/hboon/linkbunny-exchange-vscode).
Export this directory as the public repository root. The build and tests are
self-contained. This guide and the test probe stay out of the VSIX.

## Build, test and package

```sh
pnpm i --frozen-lockfile
bun run type-check
bun run test
bun run lint
bun run package <output>.vsix
probe_root="$(mktemp -d /tmp/linkbunny-probe.XXXXXX)"
bun run verify:install <output>.vsix "$probe_root/run"
```

The background install probe uses disposable VS Code user-data and extensions
directories. Keep the profile path short enough for the VS Code IPC socket.
Retain the probe summary and logs with the tested VSIX. The probe checks
that the extension stays inactive at startup and activates through
`onMcpCollection:linkbunnyExchange` when the editor’s MCP server list opens.
It disables MCP autostart, discovery and gallery access and leaves the server
stopped. Keep VS Code logging below trace to avoid recording resolved
environment variables.

## Release acceptance

Install the exact VSIX in a fresh disposable desktop VS Code profile and select
the Copilot harness. Verify the extension-provided **LinkBunny Exchange** appears
in **MCP: List Servers**. Use browser sign-in through
`npx -y @linkbunny/mcp@0.1.12 login` on the launch host and keep native server
trust and tool approvals enabled. Select only Exchange's `get_status` in
Copilot and authorize one read. Record VSIX digest, harness and provider
identity, and a sanitized record of the successful tool event. See the
release handoff for the exact test and publication payload.

## Publication

Use the same accepted VSIX on both stores. Recheck the exact extension ID and
version in the signed-in publisher views and public registries before each
effect. Preserve any existing listing or ambiguous submission and reconcile
it through readback.

- [Visual Studio Marketplace](https://code.visualstudio.com/api/working-with-extensions/publishing-extension)
  uses GitHub Actions Trusted Publishing. Bind the policy to the Exchange
  repository and workflow and use `vsce publish --oidc --packagePath`.
- [Open VSX](https://github.com/eclipse-openvsx/openvsx/wiki/Publishing-Extensions)
  requires the signed Publisher Agreement and publishing access to the
  existing `linkbunny` namespace. First publication can use an approved
  registry token delivered via `OVSX_PAT`. [Trusted Publishing](https://github.com/eclipse-openvsx/openvsx/wiki/Trusted-Publishing)
  requires namespace ownership and an active extension version.
