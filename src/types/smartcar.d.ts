declare module "smartcar" {
    export class AuthClient {
        constructor(options: any);
        getAuthUrl(scopes: string[], state: string): string;
        exchangeCode(code: string): Promise<any>;
    }

    export class Vehicle {
        constructor(vehicleId: string, accessToken: string);
        info(): Promise<any>;
        odometer(): Promise<any>;
    }

    export function getVehicles(accessToken: string): Promise<any>;
}