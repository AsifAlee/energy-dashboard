import { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { fetchAlarmsAsync, setSearchTerm, setViewMode, toggleFavorite } from '../features/alarmSlice';
import { useDebounce } from '../hooks/useDebounce';
import { Star, AlertTriangle, Info, AlertOctagon, AlertCircle } from 'lucide-react';
import '../styles/AlarmsTable.css';

const SEVERITY_ICONS = {
    'Critical': <AlertOctagon color="#cf222e" size={18} />,
    'Major': <AlertTriangle color="#d29922" size={18} />,
    'Minor': <AlertCircle color="#dbab09" size={18} />,
    'Info': <Info color="#0969da" size={18} />,
};

const SEVERITY_STYLES = {
    'Critical': 'severity-critical',
    'Major': 'severity-major',
    'Minor': 'severity-minor',
    'Info': 'severity-info',
};

export function AlarmsTable() {
    const dispatch = useAppDispatch();
    const { filteredAlarms, loading, viewMode, favorites } = useAppSelector((state) => state.alarms);

    const [searchInput, setSearchInput] = useState('');
    const debouncedSearch = useDebounce(searchInput, 400);

    // Effect: When debounced search changes, fetch data from server
    useEffect(() => {
        dispatch(fetchAlarmsAsync(debouncedSearch));
        dispatch(setSearchTerm(debouncedSearch));
    }, [debouncedSearch, dispatch]);

    const handleToggleFavorite = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        dispatch(toggleFavorite(id));
    };

    const handleViewToggle = (mode: 'all' | 'favorites') => {
        dispatch(setViewMode(mode));
    };

    const formatTime = (ts: number) => {
        return new Date(ts).toLocaleString('en-US', {
            month: 'short', day: 'numeric',
            hour: '2-digit', minute: '2-digit', second: '2-digit'
        });
    };

    return (
        <div className="alarms-container">
            <div className="alarms-header">
                <h3>System Events & Alarms</h3>
                <div className="alarms-controls">
                    <input
                        type="text"
                        placeholder="Search by code, desc, site..."
                        value={searchInput}
                        onChange={(e) => setSearchInput(e.target.value)}
                        className="search-input"
                    />
                    <div className="view-toggles">
                        <button
                            className={`toggle-btn ${viewMode === 'all' ? 'active' : ''}`}
                            onClick={() => handleViewToggle('all')}
                        >
                            All Events
                        </button>
                        <button
                            className={`toggle-btn ${viewMode === 'favorites' ? 'active' : ''}`}
                            onClick={() => handleViewToggle('favorites')}
                        >
                            Favorites
                        </button>
                    </div>
                </div>
            </div>

            <div className="table-wrapper">
                <table className="alarms-table">
                    <thead>
                        <tr>
                            <th style={{ width: 40 }}></th>
                            <th>Severity</th>
                            <th>Time</th>
                            <th>Code</th>
                            <th>Description</th>
                            <th>Site</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <tr><td colSpan={6} className="loading-cell">Loading alarms...</td></tr>
                        ) : filteredAlarms.length === 0 ? (
                            <tr><td colSpan={6} className="empty-cell">No alarms found</td></tr>
                        ) : (
                            filteredAlarms.map((alarm) => {
                                const isFav = favorites.includes(alarm.id);
                                return (
                                    <tr key={alarm.id} className="alarm-row">
                                        <td className="fav-cell">
                                            <button
                                                className={`star-btn ${isFav ? 'active' : ''}`}
                                                onClick={(e) => handleToggleFavorite(alarm.id, e)}
                                            >
                                                <Star
                                                    size={16}
                                                    fill={isFav ? '#e3b341' : 'none'}
                                                    color={isFav ? '#e3b341' : '#666'}
                                                />
                                            </button>
                                        </td>
                                        <td className={`severity-cell ${SEVERITY_STYLES[alarm.severity]}`}>
                                            <span className="sev-icon">{SEVERITY_ICONS[alarm.severity]}</span>
                                            {alarm.severity}
                                        </td>
                                        <td className="time-cell">{formatTime(alarm.timestamp)}</td>
                                        <td className="code-cell">{alarm.code}</td>
                                        <td className="desc-cell">{alarm.description}</td>
                                        <td className="site-cell">{alarm.siteName}</td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
