import { Injectable } from "@nitrostack/core";
import smartcar from "smartcar";

@Injectable()
export class SmartcarService {
    private client: smartcar.AuthClient;

    constructor() {
        this.client = new smartcar.AuthClient({
            clientId: process.env.SMARTCAR_CLIENT_ID!,
            clientSecret: process.env.SMARTCAR_CLIENT_SECRET!,
            redirectUri: process.env.SMARTCAR_REDIRECT_URI!,
            mode: process.env.SMARTCAR_MODE === "live" ? "live" : "test"
        });
    }

    /**
     * Generate the Smartcar OAuth URL.
     */
    getAuthorizationUrl(state: string) {
        return this.client.getAuthUrl([
            "read_vehicle_info",
            "read_odometer"
        ], state);
    }

    /**
     * Exchange OAuth authorization code for tokens.
     */
    async exchangeCode(code: string) {
        return this.client.exchangeCode(code);
    }

    /**
     * Retrieve all vehicles linked to the authenticated Smartcar account.
     */
    async getVehicles(accessToken: string) {
        return smartcar.getVehicles(accessToken);
    }

    /**
     * Basic vehicle information.
     */
    async getVehicleInfo(
        vehicleId: string,
        accessToken: string
    ) {
        const vehicle = new smartcar.Vehicle(
            vehicleId,
            accessToken
        );

        return vehicle.info();
    }

    /**
     * Current odometer reading.
     */
    async getOdometer(
        vehicleId: string,
        accessToken: string
    ) {
        const vehicle = new smartcar.Vehicle(
            vehicleId,
            accessToken
        );

        return vehicle.odometer();
    }
}