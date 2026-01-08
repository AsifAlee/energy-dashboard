import type { PowerDataPoint } from '../features/powerSlice';
import type { Alarm } from '../features/alarmSlice';
import type { SiteInfo, EnergyStat } from '../features/siteSlice';
import type { Ticket } from '../features/maintenanceSlice';

// --- Power Mock Data ---
let lastTimestamp = Date.now();
let phase = 0;

export const fetchLivePowerData = async (): Promise<PowerDataPoint[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const points: PowerDataPoint[] = [];
            // Generating 20 points. The interval is 60s, so points cover the last 60s?
            // Or just 20 points ahead? Typically polling fetches *recent* history.
            // Let's generate 20 points spaced by 3 seconds ending at 'now'.
            // But if we do that every time, we might have gaps or overlaps if network is slow.
            // For a mock, let's just generate 20 points following the previous timestamp.

            const intervalPerPoint = 3000; // 3 seconds

            for (let i = 0; i < 20; i++) {
                lastTimestamp += intervalPerPoint;
                phase += 0.2; // Phase increment for sine wave

                // Simulating sinusoidal Active Power (10-50kW base) + noise
                const active = 30 + 15 * Math.sin(phase) + (Math.random() * 4 - 2);

                // Simulating Reactive Power (shifted phase)
                const reactive = 10 + 5 * Math.sin(phase + Math.PI / 2) + (Math.random() * 2 - 1);

                points.push({
                    timestamp: lastTimestamp,
                    active: parseFloat(active.toFixed(2)),
                    reactive: parseFloat(reactive.toFixed(2)),
                });
            }
            resolve(points);
        }, 500); // 500ms latency
    });
};

// --- Alarms Mock Data ---
const MOCK_ALARMS: Alarm[] = [
    { id: '1', code: 'E001', description: 'Inverter Overheating', siteName: 'Site A', severity: 'Critical', timestamp: Date.now() - 100000, tags: ['Hardware'] },
    { id: '2', code: 'W002', description: 'Low Battery Voltage', siteName: 'Site B', severity: 'Major', timestamp: Date.now() - 200000, tags: ['Battery'] },
    { id: '3', code: 'I003', description: 'Firmware Update Available', siteName: 'Site A', severity: 'Info', timestamp: Date.now() - 300000, tags: ['System'] },
    { id: '4', code: 'E004', description: 'Grid Frequency Instability', siteName: 'Site C', severity: 'Critical', timestamp: Date.now() - 400000, tags: ['Grid'] },
    { id: '5', code: 'W005', description: 'Panel Efficiency Drop', siteName: 'Site A', severity: 'Minor', timestamp: Date.now() - 500000, tags: ['Solar'] },
    { id: '6', code: 'E006', description: 'Communication Lost', siteName: 'Site B', severity: 'Major', timestamp: Date.now() - 600000, tags: ['Network'] },
];

export const fetchAlarms = async (search?: string): Promise<Alarm[]> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            if (!search) {
                resolve([...MOCK_ALARMS]);
                return;
            }
            const lower = search.toLowerCase();
            // Server-side search simulation
            const filtered = MOCK_ALARMS.filter(a =>
                a.code.toLowerCase().includes(lower) ||
                a.description.toLowerCase().includes(lower) ||
                a.siteName.toLowerCase().includes(lower)
            );
            resolve(filtered);
        }, 400); // 400ms latency
    });
};

// --- Site Details Mock Data ---
export const fetchSiteDetails = async (id: string): Promise<{ info: SiteInfo; stats: EnergyStat[] }> => {
    return new Promise((resolve) => {
        setTimeout(() => {
            const info: SiteInfo = {
                id,
                name: `Site ${id === '1' ? 'Alpha' : 'Beta'}`,
                location: 'California, USA',
                operatingMode: 'Microgrid',
            };

            // Generate 7 days of energy data
            const stats: EnergyStat[] = [];
            const today = new Date();
            for (let i = 6; i >= 0; i--) {
                const d = new Date(today);
                d.setDate(today.getDate() - i);
                stats.push({
                    date: d.toISOString().split('T')[0],
                    solar: Math.floor(Math.random() * 50) + 100, // 100-150 kWh
                    grid: Math.floor(Math.random() * 30) + 50,   // 50-80 kWh
                });
            }

            resolve({ info, stats });
        }, 600);
    });
};

// --- Maintenance Mock Data ---
export const submitTicketApi = async (ticketData: Omit<Ticket, 'id' | 'createdAt' | 'status'>): Promise<Ticket> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() > 0.9) {
                reject('Network Error: Failed to submit ticket'); // 10% chance fail
                return;
            }
            resolve({
                ...ticketData,
                id: Math.random().toString(36).substr(2, 9),
                status: 'Open',
                createdAt: Date.now(),
            });
        }, 1000);
    });
};
