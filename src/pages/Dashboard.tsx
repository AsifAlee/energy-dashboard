import { LivePowerChart } from '../components/LivePowerChart';
import { AlarmsTable } from '../components/AlarmsTable';
import { Link } from 'react-router-dom';
import '../styles/Dashboard.css';

export function Dashboard() {
    return (
        <div className="dashboard-container">
            <header className="main-header">
                <div className="logo-area">
                    <h1>Energy<b>Dashboard</b></h1>
                    <span className="badge-live">LIVE</span>
                </div>
                <nav className="nav-links">
                    <a href="#" className="active">Overview</a>
                    {/* Example link to site 1 for demo purposes */}
                    <Link to="/site/1">Site Alpha details</Link>
                </nav>
            </header>

            <main className="dashboard-content">
                <section className="section-chart">
                    <LivePowerChart />
                </section>

                <section className="section-alarms">
                    <AlarmsTable />
                </section>
            </main>
        </div>
    );
}
