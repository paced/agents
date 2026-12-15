import { Plugin } from "@opencode/plugin";
import { createApply } from "./src/apply.ts";
import type { Options } from "./src/rules.ts";

export default Plugin.define({
	id: "local.strip-instructions",
	async setup(ctx) {
		const registration = await ctx.session.hook(
			"context",
			createApply((ctx.options ?? {}) as Options),
		);
		return () => void registration.dispose();
	},
});
