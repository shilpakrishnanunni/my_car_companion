import {
    ToolDecorator as Tool,
    ExecutionContext,
    Injectable,
    UseGuards,
    z
} from "@nitrostack/core";

import { OAuthGuard } from "../../guards/oauth.guard.js";
import { SmartcarService } from "../../services/smartcar.controller.ts/index.js";
import { SQLiteService } from "../../services/sqlite.service.js";

const ConnectVehicleSchema = z.object({
    vehicleId: z.string().describe("The garage vehicle to connect to Smartcar.")
});

type ConnectVehicleInput = z.infer<typeof ConnectVehicleSchema>;

const SyncOdometerSchema = z.object({
    vehicleId: z.string().describe("The connected garage vehicle.")
});

type SyncOdometerInput = z.infer<typeof SyncOdometerSchema>;

@Injectable({
    deps: [
        SmartcarService,
        SQLiteService
    ]
})
export class SmartcarTools {

    constructor(
        private smartcar: SmartcarService,
        private sqlite: SQLiteService
    ) {}

    @Tool({
        name: "connect_vehicle",
        description: "Generate a Smartcar authorization URL to connect one of the user's vehicles.",
        inputSchema: ConnectVehicleSchema
    })
    @UseGuards(OAuthGuard)
    async connectVehicle(
        input: ConnectVehicleInput,
        ctx: ExecutionContext
    ) {
        const ownerId = ctx.auth?.subject;

        if (!ownerId) {
            throw new Error("User is not authenticated.");
        }

        const vehicle = await this.sqlite.getVehicle(
            input.vehicleId,
            ownerId
        );

        if (!vehicle) {
            throw new Error("Vehicle not found.");
        }

        // In production this state should be stored and validated.
        const state = `${ownerId}:${vehicle.id}`;

        const authorizationUrl =
            this.smartcar.getAuthorizationUrl(state);

        return {
            success: true,
            authorizationUrl
        };
    }

    @Tool({
        name: "sync_odometer",
        description: "Synchronize the latest odometer reading from Smartcar.",
        inputSchema: SyncOdometerSchema
    })
    @UseGuards(OAuthGuard)
    async syncOdometer(
        input: SyncOdometerInput,
        ctx: ExecutionContext
    ) {
        const ownerId = ctx.auth?.subject;

        if (!ownerId) {
            throw new Error("User is not authenticated.");
        }

        const vehicle = await this.sqlite.getVehicle(
            input.vehicleId,
            ownerId
        );

        if (!vehicle) {
            throw new Error("Vehicle not found.");
        }

        // TODO:
        // Retrieve the stored Smartcar access token and smartcar vehicle ID
        // from SQLite once the OAuth callback has been implemented.

        throw new Error(
            "Vehicle is not yet connected to Smartcar."
        );

        /*
        const odometer = await this.smartcar.getOdometer(
            vehicle.smartcarVehicleId,
            accessToken
        );

        await this.sqlite.updateVehicleOdometer(
            vehicle.id,
            ownerId,
            odometer.distance
        );

        return {
            success: true,
            odometer
        };
        */
    }
}