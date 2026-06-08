import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { DashboardLayout } from './Profile';
import { Package, Truck, CheckCircle } from 'lucide-react';
import './Dashboard.css';

export default function TrackOrder() {
  const [searchParams] = useSearchParams();
  const orderParam = searchParams.get('order');
  
  const [orderId, setOrderId] = useState(orderParam || '');
  const [isTracking, setIsTracking] = useState(!!orderParam);

  const handleTrack = (e) => {
    e.preventDefault();
    if (orderId) setIsTracking(true);
  };

  return (
    <DashboardLayout>
      <div className="dashboard-panel">
        <h2 className="panel-title">Track Your Order</h2>
        <p className="text-muted mt-2 mb-6">Enter your order ID below to track your package status.</p>
        
        <form className="track-form" onSubmit={handleTrack}>
          <div className="input-group flex gap-2">
            <input 
              type="text" 
              placeholder="e.g. ORD-2026-8945" 
              value={orderId}
              onChange={(e) => setOrderId(e.target.value)}
              className="flex-1 p-3 border rounded-md"
              style={{ padding: '0.75rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}
              required
            />
            <button type="submit" className="btn btn-primary">Track</button>
          </div>
        </form>

        {isTracking && (
          <div className="tracking-results mt-12 animate-fade-in">
            <div className="tracking-header mb-8">
              <h3>Order <span className="text-primary">{orderId}</span></h3>
              <p className="text-muted">Estimated Delivery: May 18, 2026</p>
            </div>
            
            <div className="tracking-timeline">
              <div className="timeline-step completed">
                <div className="step-icon"><CheckCircle size={20} /></div>
                <div className="step-content">
                  <h4>Order Confirmed</h4>
                  <p className="text-sm text-muted">May 15, 2026 - 10:30 AM</p>
                </div>
              </div>
              
              <div className="timeline-step completed">
                <div className="step-icon"><Package size={20} /></div>
                <div className="step-content">
                  <h4>Processing</h4>
                  <p className="text-sm text-muted">May 15, 2026 - 02:15 PM</p>
                </div>
              </div>
              
              <div className="timeline-step active">
                <div className="step-icon"><Truck size={20} /></div>
                <div className="step-content">
                  <h4>Shipped</h4>
                  <p className="text-sm text-muted">May 16, 2026 - 09:00 AM</p>
                  <p className="text-sm mt-1">Package has left our facility in New York.</p>
                </div>
              </div>
              
              <div className="timeline-step">
                <div className="step-icon"><CheckCircle size={20} /></div>
                <div className="step-content">
                  <h4>Delivered</h4>
                  <p className="text-sm text-muted">Pending</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
