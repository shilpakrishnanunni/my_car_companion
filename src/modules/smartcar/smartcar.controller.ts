import { Controller, Get, Query, Res } from "@nitrostack/core";
import { SmartcarService } from "../../services/smartcar.controller.ts";
import { SQLiteService } from "../../services/sqlite.service";  

@Controller("smartcar")
export class SmartcarController {

    constructor(
        private smartcar: SmartcarService,
        private sqlite: SQLiteService
    ) {}

    @Get("callback")
    async callback(
        @Query("code") code: string,
        @Query("state") state: string,
        @Res() res: any
    ) {

        const [ownerId, vehicleId] = state.split(":");

        const tokens =
            await this.smartcar.exchangeCode(code);

        const vehicles =
            await this.smartcar.getVehicles(tokens.accessToken);

        if (!vehicles.vehicles.length) {
            throw new Error("No Smartcar vehicles found.");
        }

        await this.sqlite.connectSmartcarVehicle({
            ownerId,
            vehicleId,
            smartcarVehicleId: vehicles.vehicles[0],
            accessToken: tokens.accessToken,
            refreshToken: tokens.refreshToken
        });

        res.send(`
            <html>
                <body style="font-family:sans-serif">
                    <h2>Vehicle connected successfully!</h2>
                    <p>You may now close this window.</p>
                </body>
            </html>
        `);
    }
}