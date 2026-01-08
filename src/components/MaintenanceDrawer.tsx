import { useState, useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '../app/hooks';
import { submitTicketAsync, clearLastSubmitted } from '../features/maintenanceSlice';
import { X, CheckCircle, AlertTriangle } from 'lucide-react';
import '../styles/MaintenanceDrawer.css';

interface MaintenanceDrawerProps {
    isOpen: boolean;
    onClose: () => void;
    siteId: string;
}

export function MaintenanceDrawer({ isOpen, onClose, siteId }: MaintenanceDrawerProps) {
    const dispatch = useAppDispatch();
    const { submitting, lastSubmitted, error } = useAppSelector((state) => state.maintenance);

    const [formData, setFormData] = useState({
        subject: '',
        description: '',
        priority: 'Medium' as 'High' | 'Medium' | 'Low',
    });

    const [showSuccess, setShowSuccess] = useState(false);

    // Reset success message when drawer opens
    useEffect(() => {
        if (isOpen) {
            setShowSuccess(false);
            dispatch(clearLastSubmitted());
        }
    }, [isOpen, dispatch]);

    useEffect(() => {
        if (lastSubmitted) {
            setShowSuccess(true);
            // Reset form
            setFormData({ subject: '', description: '', priority: 'Medium' });
            // Close after delay or let user close? Prompt says: "On success, close drawer (or reset form) and show success".
            // I'll close after a short delay to show success state in drawer or toast.
            // Re-read: "close drawer (or reset form) and show success notification (toast/snackbar)".
            // I'll show a "Success" overlay in the drawer then close.
            const timer = setTimeout(() => {
                onClose();
                setShowSuccess(false);
                dispatch(clearLastSubmitted());
            }, 1500);
            return () => clearTimeout(timer);
        }
    }, [lastSubmitted, onClose, dispatch]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(submitTicketAsync({
            siteId,
            subject: formData.subject,
            description: formData.description,
            priority: formData.priority,
        }));
    };

    return (
        <>
            {/* Backdrop */}
            <div className={`drawer-backdrop ${isOpen ? 'open' : ''}`} onClick={onClose} />

            {/* Drawer */}
            <div className={`drawer-panel ${isOpen ? 'open' : ''}`}>
                <div className="drawer-header">
                    <h2>New Maintenance Ticket</h2>
                    <button className="close-btn" onClick={onClose}><X size={24} /></button>
                </div>

                <div className="drawer-content">
                    {showSuccess ? (
                        <div className="success-state">
                            <CheckCircle size={48} color="#2da44e" />
                            <h3>Ticket Submitted!</h3>
                            <p>ID: {lastSubmitted?.id}</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="ticket-form">
                            {error && (
                                <div className="error-banner">
                                    <AlertTriangle size={16} />
                                    <span>{error}</span>
                                </div>
                            )}

                            <div className="form-group">
                                <label>Subject</label>
                                <input
                                    type="text"
                                    value={formData.subject}
                                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                                    required
                                    placeholder="Issue summary..."
                                />
                            </div>

                            <div className="form-group">
                                <label>Priority</label>
                                <select
                                    value={formData.priority}
                                    onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}
                                >
                                    <option value="High">High</option>
                                    <option value="Medium">Medium</option>
                                    <option value="Low">Low</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    required
                                    rows={5}
                                    placeholder="Detailed layout..."
                                />
                            </div>

                            <div className="form-actions">
                                <button type="button" className="cancel-btn" onClick={onClose} disabled={submitting}>
                                    Cancel
                                </button>
                                <button type="submit" className="submit-btn" disabled={submitting}>
                                    {submitting ? 'Submitting...' : 'Submit Ticket'}
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </>
    );
}
