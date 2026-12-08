import * as vscode from "vscode";

export const PROVIDER_ID = "linkbunnyExchange";
export const SERVER_LABEL = "LinkBunny Exchange";
export const PACKAGE_SPEC = "@linkbunny/mcp@0.1.15";

export function activate(context: vscode.ExtensionContext): void {
  context.subscriptions.push(
    vscode.lm.registerMcpServerDefinitionProvider(PROVIDER_ID, {
      provideMcpServerDefinitions() {
        return [
          new vscode.McpStdioServerDefinition(SERVER_LABEL, "npx", [
            "-y",
            PACKAGE_SPEC,
          ]),
        ];
      },
    }),
  );
}

export function deactivate(): void {}
