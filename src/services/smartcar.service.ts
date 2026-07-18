import { Injectable } from "@nitrostack/core";

@Injectable()
export class SmartcarService {

    private readonly vehicles = [
        {
            make: "Toyota",
            model: "Camry SE",
            year: 2021,
            vin: "JTDB11HK0M3000001",
            baseOdometer: 70250
        },
        {
            make: "Honda",
            model: "Civic Sport",
            year: 2022,
            vin: "2HGFE2F59NH000001",
            baseOdometer: 48320
        },
        {
            make: "Volkswagen",
            model: "Passat",
            year: 2020,
            vin: "WVWZZZ3CZLE000001",
            baseOdometer: 91180
        },
        {
            make: "Hyundai",
            model: "Creta SX",
            year: 2023,
            vin: "MALPC81BLLM000001",
            baseOdometer: 22740
        },
        {
            make: "Kia",
            model: "Seltos GTX",
            year: 2022,
            vin: "KNAPU81BPN7000001",
            baseOdometer: 31560
        }
    ];

    private randomVehicle() {
        return this.vehicles[
            Math.floor(Math.random() * this.vehicles.length)
        ];
    }

    getAuthorizationUrl(state: string) {
        return `https://connect.smartcar.com/oauth/authorize?mock=true&state=${encodeURIComponent(state)}`;
    }

    async exchangeCode(code: string) {
        return {
            accessToken: "mock-access-token",
            refreshToken: "mock-refresh-token",
            expiresIn: 7200,
            tokenType: "Bearer",
            code
        };
    }

    async getVehicles(accessToken: string) {
        return {
            accessToken,
            vehicles: [
                `mock-${Math.random().toString(36).slice(2, 10)}`
            ]
        };
    }

    async getVehicleInfo(
        vehicleId: string,
        accessToken: string
    ) {
        const vehicle = this.randomVehicle();

        return {
            id: vehicleId,
            make: vehicle.make,
            model: vehicle.model,
            year: vehicle.year,
            vin: vehicle.vin,
            accessToken
        };
    }

    async getOdometer(
        vehicleId: string,
        accessToken: string
    ) {
        const vehicle = this.randomVehicle();

        const variation = Math.floor(Math.random() * 400) - 200;

        return {
            vehicleId,
            distance: vehicle.baseOdometer + variation,
            unit: "km",
            accessToken,
            updatedAt: new Date().toISOString()
        };
    }
}