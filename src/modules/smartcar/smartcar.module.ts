import { Module } from "@nitrostack/core";

import { SmartcarTools } from "./smartcar.tools.js";
import { SmartcarService } from "../../services/smartcar.service.js";
import { SQLiteService } from "../../services/sqlite.service.js";

@Module({
    name: "smartcar",
    description: "Smartcar vehicle connectivity and telemetry",
    controllers: [SmartcarTools],
    providers: [
        SmartcarService,
        SQLiteService
    ]
})
export class SmartcarModule {}