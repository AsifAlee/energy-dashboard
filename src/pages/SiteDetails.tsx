import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchSiteAsync } from '../features/siteSlice';
import { EnergyBarChart } from '../components/EnergyBarChart';
import { MaintenanceDrawer } from '../components/MaintenanceDrawer';
import { ArrowLeft, Plus } from 'lucide-react';
import '../styles/SiteDetails.css';

export function SiteDetails() {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();
    const { siteInfo, loading, error } = useAppSelector((state) => state.site);

    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    useEffect(() => {
        if (id) {
            dispatch(fetchSiteAsync(id));
        }
    }, [id, dispatch]);

    if (loading && !siteInfo) return <div className="loading-screen">Loading Site Details...</div>;
    if (error) return <div className="error-screen">Error: {error}</div>;
    if (!siteInfo) return null;

    return (
        <div className="site-details-container">
            <header className="site-header">
                <div className="header-left">
                    <Link to="/" className="back-link"><ArrowLeft size={20} /> Dashboard</Link>
                    <div className="site-title">
                        <h1>{siteInfo.name}</h1>
                        <span className={`mode-badge ${siteInfo.operatingMode.toLowerCase().replace(' ', '-')}`}>
                            {siteInfo.operatingMode}
                        </span>
                    </div>
                </div>
                <div className="header-right">
                    <button className="create-ticket-btn" onClick={() => setIsDrawerOpen(true)}>
                        <Plus size={16} /> Create Ticket
                    </button>
                </div>
            </header>

            <main className="site-content">
                {/* Alarm Summary Cards (Using static data for UI demo as alarm logic is separate or global) */}
                {/* In updates, this could fetch real counts from alarmSlice filtered by site */}
                <div className="summary-cards">
                    <div className="card down">
                        <span className="count">1</span>
                        <span className="label">Site Down</span>
                    </div>
                    <div className="card critical">
                        <span className="count">2</span>
                        <span className="label">Critical</span>
                    </div>
                    <div className="card major">
                        <span className="count">0</span>
                        <span className="label">Major</span>
                    </div>
                    <div className="card minor">
                        <span className="count">3</span>
                        <span className="label">Minor</span>
                    </div>
                </div>

                <div className="energy-section">
                    <div className="section-header">
                        <h2>Energy Report 1.0</h2>
                        <div className="total-energy">
                            <span>Total Energy:</span>
                            <strong>1.2 MWh</strong>
                        </div>
                    </div>
                    <div className="chart-box">
                        <EnergyBarChart />
                    </div>
                </div>
            </main>

            <MaintenanceDrawer
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
                siteId={id || ''}
            />
        </div>
    );
}
