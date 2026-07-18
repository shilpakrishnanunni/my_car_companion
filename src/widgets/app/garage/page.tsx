'use client';

import { useTheme, useWidgetSDK } from "@nitrostack/widgets";

interface Vehicle {
    id: string;
    ownerId: string;
    nickname?: string | null;
    vin?: string | null;
    year: number;
    make: string;
    model: string;
    currentOdometer?: number | null;
    createdAt: string;
    updatedAt: string;
}

interface GarageData {
    success: boolean;
    count: number;
    vehicles: Vehicle[];
}

export default function GarageWidget() {
    const { getToolOutput } = useWidgetSDK();
    const theme = useTheme();

    const isDark = theme === "dark";

    const data = getToolOutput<GarageData>();

    if (!data?.vehicles) {
        return (
            <div style={{
                padding: 24,
                textAlign: "center"
            }}>
                No vehicles found.
            </div>
        );
    }

    return (
        <div
            style={{
                padding: 20,
                background: isDark ? "#020617" : "#fff",
                color: isDark ? "#fff" : "#111827"
            }}
        >
            <h2 style={{ marginBottom: 20 }}>
                🚗 My Garage ({data.count})
            </h2>

            <div
                style={{
                    display: "grid",
                    gap: 16
                }}
            >
                {data.vehicles.map(vehicle => (
                    <div
                        key={vehicle.id}
                        style={{
                            border: `1px solid ${isDark ? "#334155" : "#e5e7eb"}`,
                            borderRadius: 12,
                            padding: 16,
                            background: isDark ? "#0f172a" : "#f8fafc"
                        }}
                    >
                        <div
                            style={{
                                fontWeight: 700,
                                fontSize: 18
                            }}
                        >
                            {vehicle.year} {vehicle.make} {vehicle.model}
                        </div>

                        {vehicle.nickname && (
                            <div
                                style={{
                                    color: "#3B82F6",
                                    marginTop: 4
                                }}
                            >
                                "{vehicle.nickname}"
                            </div>
                        )}

                        <div style={{ marginTop: 12 }}>
                            <strong>VIN:</strong>{" "}
                            {vehicle.vin ?? "Not set"}
                        </div>

                        <div>
                            <strong>Odometer:</strong>{" "}
                            {vehicle.currentOdometer != null
                                ? `${vehicle.currentOdometer.toLocaleString()} km`
                                : "Unknown"}
                        </div>

                        <div
                            style={{
                                marginTop: 12,
                                fontSize: 11,
                                opacity: 0.6,
                                wordBreak: "break-all"
                            }}
                        >
                            {vehicle.id}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}