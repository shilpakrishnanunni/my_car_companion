'use client';

import { useWidgetSDK, useTheme } from '@nitrostack/widgets';

/**
 * Flight Details Widget - Compact view with segments, baggage, and fare conditions
 */

interface Vehicle {
    id: string;
    nickname: string;
    make: string;
    model: string;
    year: number;
    vin: string;
    currentOdometer: string;
    createdAT: string;
    uodatedAt: string;
}

interface VehicleDetailsData {
    success: boolean;
    vehicle: Vehicle;
}

export default function VehicleDetails() {
    const { getToolOutput } = useWidgetSDK();
    const theme = useTheme();
    const data = getToolOutput<VehicleDetailsData>();

    const isDark = theme === 'dark';

    const formatDuration = (duration: string) => {
        const match = duration.match(/PT(\d+H)?(\d+M)?/);
        if (!match) return duration;
        const hours = match[1] ? parseInt(match[1]) : 0;
        const minutes = match[2] ? parseInt(match[2]) : 0;
        return `${hours}h ${minutes}m`;
    };

    const formatTime = (isoString: string) => {
        const date = new Date(isoString);
        return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false });
    };

    const formatDate = (isoString: string) => {
        const date = new Date(isoString);
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    if (!data) {
        return <div style={{ padding: '24px', textAlign: 'center' }}>Loading...</div>;
    }

    return (
    <div
        className={isDark ? "dark" : ""}
        style={{
            padding: "16px",
            background: isDark ? "#020617" : "#FFFFFF",
            color: isDark ? "#F8FAFC" : "#020617",
        }}
    >
        {/* Header */}
        <div className="card" style={{ marginBottom: "16px" }}>
            <h2 style={{ margin: 0 }}>🚗 Vehicle Details</h2>

            <p
                style={{
                    marginTop: "6px",
                    fontSize: "12px",
                    color: isDark ? "#94A3B8" : "#64748B",
                }}
            >
                Vehicle ID: {data.vehicle.id}
            </p>
        </div>

        {/* Vehicle Information */}
        <div className="card" style={{ marginBottom: "16px" }}>
            <h3>Vehicle Information</h3>

            <div style={{ display: "grid", gap: "10px" }}>
                <div>
                    <strong>Nickname</strong>
                    <br />
                    {data.vehicle.nickname}
                </div>

                <div>
                    <strong>Make</strong>
                    <br />
                    {data.vehicle.make}
                </div>

                <div>
                    <strong>Model</strong>
                    <br />
                    {data.vehicle.model}
                </div>

                <div>
                    <strong>Year</strong>
                    <br />
                    {data.vehicle.year}
                </div>

                <div>
                    <strong>VIN</strong>
                    <br />
                    {data.vehicle.vin}
                </div>

                <div>
                    <strong>Current Odometer</strong>
                    <br />
                    {data.vehicle.currentOdometer.toLocaleString()} km
                </div>
            </div>
        </div>

        {/* Timeline */}
        <div className="card">
            <h3>Vehicle Record</h3>

            <div
                style={{
                    display: "grid",
                    gap: "12px",
                }}
            >
                <div>
                    <strong>Created</strong>
                    <br />
                    {new Date(data.vehicle.createdAt).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                    })}
                </div>

                <div>
                    <strong>Last Updated</strong>
                    <br />
                    {new Date(data.vehicle.updatedAt).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "2-digit",
                        year: "numeric",
                    })}
                </div>
            </div>
        </div>
    </div>
);
}
