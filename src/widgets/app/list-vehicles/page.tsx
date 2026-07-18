'use client';

import { useWidgetSDK, useTheme } from '@nitrostack/widgets';

/**
 * Airport Search Widget
 * 
 * Compact display of airport search results with IATA codes and locations.
 */

interface Vehicle {
    id: string;
    nickname: string;
    make: string;
    model: string;
    year: number;
    vin?: string;
    currentOdometer?: number;
}

interface VehicleListData {
    success: boolean;
    count: number;
    vehicles: Vehicle[];
}

export default function VehicleList() {
    const { getToolOutput } = useWidgetSDK();
    const theme = useTheme();
    const data = getToolOutput<VehicleListData>();

    const isDark = theme === 'dark';

    const getVehicleIcon = (make: string) => {
    const icons: Record<string, string> = {
        Hyundai: "🚗",
        Toyota: "🚙",
        Honda: "🚘",
        Tata: "🚙",
        Mahindra: "🚙",
        BMW: "🏎️",
        Mercedes: "🚘",
    };

    return icons[make] || "🚗";
};

    if (!data) {
        return (
            <div style={{ padding: '24px', textAlign: 'center', color: isDark ? '#F8FAFC' : '#020617' }}>
                Loading...
            </div>
        );
    }

    return (
        <div className={isDark ? 'dark' : ''} style={{
            padding: '16px',
            background: isDark ? '#020617' : '#FFFFFF',
            color: isDark ? '#F8FAFC' : '#020617'
        }}>
            {/* Header */}
            <div style={{
                background: isDark ? '#0F172A' : '#F8FAFC',
                borderRadius: '12px',
                padding: '16px',
                marginBottom: '16px',
                border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`
            }}>
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    marginBottom: '8px'
                }}>
                    <span style={{ fontSize: '24px' }}>🔍</span>
                    <h2 style={{
                        margin: 0,
                        fontSize: '18px',
                        fontWeight: 700
                    }}>
                        My Garage
                    </h2>
                </div>
                <p style={{
                    margin: '8px 0 0 34px',
                    fontSize: '14px',
                    color: isDark ? '#94A3B8' : '#64748B'
                }}>
                    Manage all your registered vehicles
                </p>
                <div style={{
                    marginTop: '8px',
                    marginLeft: '34px',
                    fontSize: '12px',
                    color: isDark ? '#94A3B8' : '#64748B'
                }}>
                    {data.vehicles.length} vehicle{data.vehicles.length !== 1 ? "s" : ""}
                </div>
            </div>

            {/* Results */}
            {data.vehicles.length > 0 ? (
                <div style={{
                    display: 'flex',
                    gap: '12px',
                    overflowX: 'auto',
                    paddingBottom: '12px',
                    scrollbarWidth: 'thin',
                    scrollbarColor: isDark ? '#334155 #0F172A' : '#CBD5E1 #F1F5F9'
                }}>
                    {data.vehicles.map((vehicle) => (
                        <div key={vehicle.id} style={{
                            minWidth: '300px',
                            maxWidth: '300px',
                            background: isDark ? '#1a1a1a' : '#ffffff',
                            border: `1px solid ${isDark ? '#333' : '#e5e7eb'}`,
                            borderRadius: '12px',
                            padding: '16px',
                            boxShadow: isDark ? '0 2px 8px rgba(0,0,0,0.3)' : '0 2px 8px rgba(0,0,0,0.1)',
                            transition: 'all 0.2s ease',
                            cursor: 'pointer'
                        }}
                            onMouseEnter={(e) => {
                                e.currentTarget.style.transform = 'translateY(-2px)';
                                e.currentTarget.style.boxShadow = isDark
                                    ? '0 4px 12px rgba(59, 159, 255, 0.2)'
                                    : '0 4px 12px rgba(59, 159, 255, 0.15)';
                            }}
                            onMouseLeave={(e) => {
                                e.currentTarget.style.transform = 'translateY(0)';
                                e.currentTarget.style.boxShadow = isDark
                                    ? '0 2px 8px rgba(0,0,0,0.3)'
                                    : '0 4px 12px rgba(0,0,0,0.1)';
                            }}>
                            <div style={{
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'flex-start',
                                gap: '12px'
                            }}>
                                {/* Left side */}
<div style={{ flex: 1 }}>
    <div
        style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            marginBottom: "6px",
        }}
    >
        <span style={{ fontSize: "20px" }}>
            {getVehicleIcon(vehicle.make)}
        </span>

        <div>
            <h3
                style={{
                    margin: 0,
                    fontSize: "16px",
                    fontWeight: 600,
                }}
            >
                {vehicle.nickname || `${vehicle.make} ${vehicle.model}`}
            </h3>

            <p
                style={{
                    margin: "2px 0 0 0",
                    fontSize: "12px",
                    color: isDark ? "#94A3B8" : "#64748B",
                }}
            >
                🚘 {vehicle.make} {vehicle.model}
            </p>
        </div>
    </div>

    {/* Additional details */}
    <div
        style={{
            display: "flex",
            gap: "12px",
            marginTop: "8px",
            flexWrap: "wrap",
            fontSize: "11px",
            color: isDark ? "#94A3B8" : "#64748B",
        }}
    >
        <div>📅 {vehicle.year}</div>

        <div>
            🛣️ {vehicle.currentOdometer?.toLocaleString() ?? 0} km
        </div>
    </div>
</div>

{/* Right side */}
<div
    style={{
        display: "flex",
        flexDirection: "column",
        gap: "6px",
        alignItems: "flex-end",
    }}
>
    <div
        style={{
            background: "var(--primary)",
            color: "white",
            padding: "6px 12px",
            borderRadius: "8px",
            fontWeight: 700,
            fontSize: "14px",
        }}
    >
        {vehicle.year}
    </div>

    <div
        style={{
            background: isDark ? "#1E293B" : "#F1F5F9",
            padding: "4px 10px",
            borderRadius: "6px",
            fontSize: "10px",
        }}
    >
        {vehicle.make}
    </div>

    <div className="badge badge-info">
        {vehicle.model}
    </div>
</div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div style={{
                    background: isDark ? '#0F172A' : '#F8FAFC',
                    borderRadius: '12px',
                    padding: '32px',
                    textAlign: 'center'
                }}>
                    <div style={{ fontSize: '48px', marginBottom: '12px' }}>🔍</div>
                    <div style={{ fontSize: '16px', marginBottom: '6px' }}>
                        No vehicles found in your garage.
                    </div>
                    <div style={{ fontSize: '12px', color: isDark ? '#94A3B8' : '#64748B' }}>
                        Please add a vehicle to your garage to see it listed here.
                    </div>
                </div>
            )}

            {/* Help text */}
            <div style={{
                background: isDark ? '#0F172A' : '#F8FAFC',
                borderRadius: '8px',
                padding: '12px',
                marginTop: '12px',
                fontSize: '11px',
                color: isDark ? '#94A3B8' : '#64748B',
                textAlign: 'center',
                border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`
            }}>
                💡 <strong>Tip:</strong> Select a vehicle to view its health, maintenance schedule, and diagnostics.
            </div>
        </div>
    );
}
