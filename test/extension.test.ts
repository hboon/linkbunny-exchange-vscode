import { beforeAll, describe, expect, mock, test } from "bun:test";

type Registration = {
  id: string;
  provider: { provideMcpServerDefinitions: () => unknown };
};

const registrations: Registration[] = [];

class McpStdioServerDefinition {
  constructor(
    readonly label: string,
    readonly command: string,
    readonly args?: string[],
    readonly env?: Record<string, string | number | null>,
    readonly version?: string,
  ) {}
}

mock.module("vscode", () => ({
  lm: {
    registerMcpServerDefinitionProvider(
      id: string,
      provider: Registration["provider"],
    ) {
      registrations.push({ id, provider });
      return { dispose() {} };
    },
  },
  McpStdioServerDefinition,
}));

const extension = await import("../src/extension.ts");

describe("activate", () => {
  const subscriptions: unknown[] = [];

  beforeAll(() => {
    extension.activate({ subscriptions } as never);
  });

  test("registers one provider that returns only the pinned Exchange server over stdio", async () => {
    expect(registrations).toHaveLength(1);
    expect(subscriptions).toHaveLength(1);
    const [registration] = registrations;
    expect(registration!.id).toBe("linkbunnyExchange");

    const definitions =
      (await registration!.provider.provideMcpServerDefinitions()) as McpStdioServerDefinition[];
    expect(definitions).toHaveLength(1);
    const [definition] = definitions;
    expect(definition).toBeInstanceOf(McpStdioServerDefinition);
    expect(definition!.label).toBe("LinkBunny Exchange");
    expect(definition!.command).toBe("npx");
    expect(definition!.args).toEqual(["-y", "@linkbunny/mcp@0.1.11"]);
    expect(definition!.env).toBeUndefined();
  });

  test("does not register a resolver that could prompt for credentials", () => {
    const provider = registrations[0]!.provider as Record<string, unknown>;
    expect(provider.resolveMcpServerDefinition).toBeUndefined();
    expect(provider.onDidChangeMcpServerDefinitions).toBeUndefined();
  });
});
