'use client';

import { useState } from 'react';
import { useTheme } from '@nitrostack/widgets';

export default function AddVehicle() {
    const theme = useTheme();
    const isDark = theme === 'dark';

    const currentYear = new Date().getFullYear();

    const [nickname, setNickname] = useState('');
    const [make, setMake] = useState('');
    const [model, setModel] = useState('');
    const [year, setYear] = useState(currentYear.toString());
    const [vin, setVin] = useState('');
    const [odometer, setOdometer] = useState('');

    const isValid =
        make.trim() !== '' &&
        model.trim() !== '' &&
        Number(year) >= 1900 &&
        Number(year) <= currentYear + 1;

    const inputStyle = {
        width: '100%',
        padding: '12px',
        borderRadius: '10px',
        border: `1px solid ${isDark ? '#334155' : '#CBD5E1'}`,
        background: isDark ? '#020617' : '#FFFFFF',
        color: isDark ? '#F8FAFC' : '#020617',
        fontSize: '14px',
        outline: 'none',
        boxSizing: 'border-box' as const
    };

    return (
        <div
            className={isDark ? 'dark' : ''}
            style={{
                padding: '24px',
                background: isDark ? '#020617' : '#FFFFFF',
                color: isDark ? '#F8FAFC' : '#020617',
                display: 'flex',
                justifyContent: 'center',
                overflowY: 'auto'
            }}
        >
            <div
                style={{
                    width: '100%',
                    maxWidth: '520px',
                    background: isDark ? '#0F172A' : '#F8FAFC',
                    borderRadius: '16px',
                    padding: '24px',
                    border: `1px solid ${isDark ? '#334155' : '#E2E8F0'}`
                }}
            >
                <div
                    style={{
                        width: '80px',
                        height: '80px',
                        margin: '0 auto 20px',
                        borderRadius: '50%',
                        background: 'linear-gradient(135deg,#3B9FFF 0%,#2563EB 100%)',
                        display: 'flex',
                        justifyContent: 'center',
                        alignItems: 'center',
                        fontSize: '38px'
                    }}
                >
                    🚗
                </div>

                <h2
                    style={{
                        textAlign: 'center',
                        marginBottom: '8px'
                    }}
                >
                    Add Vehicle
                </h2>

                <p
                    style={{
                        textAlign: 'center',
                        marginBottom: '24px',
                        color: isDark ? '#94A3B8' : '#64748B'
                    }}
                >
                    Register a new vehicle in your garage.
                </p>

                <div style={{ display: 'grid', gap: '18px' }}>

                    <div>
                        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600 }}>
                            Nickname
                        </label>
                        <input
                            value={nickname}
                            onChange={(e) => setNickname(e.target.value)}
                            placeholder="Daily Driver"
                            style={inputStyle}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600 }}>
                            Make *
                        </label>

                        <select
                            value={make}
                            onChange={(e) => setMake(e.target.value)}
                            style={inputStyle}
                        >
                            <option value="">Select Make</option>
                            <option>Hyundai</option>
                            <option>Toyota</option>
                            <option>Honda</option>
                            <option>Tata</option>
                            <option>Mahindra</option>
                            <option>Suzuki</option>
                            <option>Kia</option>
                            <option>BMW</option>
                            <option>Mercedes-Benz</option>
                            <option>Audi</option>
                        </select>
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600 }}>
                            Model *
                        </label>
                        <input
                            value={model}
                            onChange={(e) => setModel(e.target.value)}
                            placeholder="i20 N Line"
                            style={inputStyle}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600 }}>
                            Year *
                        </label>

                        <input
                            type="number"
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                            min={1900}
                            max={currentYear + 1}
                            style={inputStyle}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600 }}>
                            VIN (Optional)
                        </label>

                        <input
                            value={vin}
                            onChange={(e) => setVin(e.target.value)}
                            maxLength={17}
                            placeholder="17-character VIN"
                            style={inputStyle}
                        />
                    </div>

                    <div>
                        <label style={{ display: 'block', marginBottom: '6px', fontWeight: 600 }}>
                            Current Odometer (km)
                        </label>

                        <input
                            type="number"
                            value={odometer}
                            onChange={(e) => setOdometer(e.target.value)}
                            min={0}
                            placeholder="15432"
                            style={inputStyle}
                        />
                    </div>

                </div>

                <div
                    style={{
                        display: 'flex',
                        gap: '12px',
                        marginTop: '28px'
                    }}
                >
                    <button
                        className="btn-primary"
                        disabled={!isValid}
                        style={{
                            flex: 1,
                            opacity: isValid ? 1 : 0.5,
                            cursor: isValid ? 'pointer' : 'not-allowed'
                        }}
                    >
                        🚗 Add Vehicle
                    </button>

                    <button
                        className="btn-secondary"
                        style={{
                            flex: 1
                        }}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
} 
