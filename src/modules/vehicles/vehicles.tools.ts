import { Injectable } from "@nitrostack/core";

@Injectable()
export class SmartcarService {

    constructor() {
        console.log("======================================");
        console.log("🚗 Smartcar Demo Mode Enabled");
        console.log("Using hardcoded vehicle data");
        console.log("======================================");
    }

    /**
     * Generate a demo authorization URL.
     */
    getAuthorizationUrl(state: string) {
        return "https://demo.smartcar.local/connect";
    }

    /**
     * Return a fake access token.
     */
    async exchangeCode(code: string) {
        return {
            accessToken: "demo-access-token",
            refreshToken: "demo-refresh-token",
            expiresIn: 3600,
            tokenType: "Bearer"
        };
    }

    /**
     * Return a fake vehicle list.
     */
    async getVehicles(accessToken: string) {
        return {
            vehicles: [
                "demo-vehicle-001"
            ]
        };
    }

    /**
     * Return demo vehicle information.
     */
    async getVehicleInfo(
        vehicleId: string,
        accessToken: string
    ) {
        return {
            id: vehicleId,
            make: "Tesla",
            model: "Model 3",
            year: 2024,
            vin: "5YJ3E1EA0RF123456"
        };
    }

    /**
     * Return demo odometer.
     */
    async getOdometer(
        vehicleId: string,
        accessToken: string
    ) {
        return {
            distance: 15432,
            unit: "km"
        };
    }
}