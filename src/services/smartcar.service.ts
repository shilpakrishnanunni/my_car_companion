import { Injectable } from "@nitrostack/core";

@Injectable()
export class SmartcarService {

    /**
     * Generate a mock authorization URL.
     */
    getAuthorizationUrl(state: string) {
        return `https://connect.smartcar.com/oauth/authorize?mock=true&state=${encodeURIComponent(state)}`;
    }

    /**
     * Mock OAuth token exchange.
     */
    async exchangeCode(code: string) {
        return {
            accessToken: "mock-access-token",
            refreshToken: "mock-refresh-token",
            expiresIn: 7200,
            tokenType: "Bearer",
            code
        };
    }

    /**
     * Mock connected vehicles.
     */
    async getVehicles(accessToken: string) {
        return {
            accessToken,
            vehicles: [
                "mock-vehicle-001"
            ]
        };
    }

    /**
     * Mock vehicle information.
     */
    async getVehicleInfo(
        vehicleId: string,
        accessToken: string
    ) {
        return {
            id: vehicleId,
            make: "Toyota",
            model: "Camry SE",
            year: 2021,
            vin: "JTDB11HK0M3000001",
            accessToken
        };
    }

    /**
     * Mock odometer.
     */
    async getOdometer(
        vehicleId: string,
        accessToken: string
    ) {
        return {
            vehicleId,
            distance: 70250,
            unit: "km",
            accessToken,
            updatedAt: new Date().toISOString()
        };
    }
}