import { Module } from "@nitrostack/core";

import { GaragePrompts } from "./garage.prompts.js";

@Module({
    name: "prompts",
    description: "AI prompts for garage maintenance assistance",
    controllers: [
        GaragePrompts
    ]
})
export class PromptsModule {}