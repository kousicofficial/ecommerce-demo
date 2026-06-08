import { DashboardLayout } from './Profile';
import { Package, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Dashboard.css';

export default function OrderHistory() {
  const mockOrders = [
    {
      id: 'ORD-2026-8945',
      date: 'May 15, 2026',
      total: 345.99,
      status: 'Delivered',
      items: 3
    },
    {
      id: 'ORD-2026-6732',
      date: 'April 22, 2026',
      total: 129.50,
      status: 'Processing',
      items: 1
    },
    {
      id: 'ORD-2026-1123',
      date: 'March 10, 2026',
      total: 899.00,
      status: 'Delivered',
      items: 2
    }
  ];

  return (
    <DashboardLayout>
      <div className="dashboard-panel">
        <h2 className="panel-title">Order History</h2>
        
        <div className="orders-list mt-6">
          {mockOrders.map(order => (
            <div key={order.id} className="order-card">
              <div className="order-header">
                <div>
                  <span className="order-id">{order.id}</span>
                  <span className="order-date text-muted text-sm">{order.date}</span>
                </div>
                <div className={`order-status ${order.status.toLowerCase()}`}>
                  {order.status}
                </div>
              </div>
              
              <div className="order-body">
                <div className="order-info">
                  <div className="info-block">
                    <span className="text-muted text-sm">Total Amount</span>
                    <strong>${order.total.toFixed(2)}</strong>
                  </div>
                  <div className="info-block">
                    <span className="text-muted text-sm">Items</span>
                    <strong>{order.items} Items</strong>
                  </div>
                </div>
                
                <div className="order-actions">
                  <Link to={`/track?order=${order.id}`} className="btn btn-outline-white text-main" style={{ borderColor: 'var(--color-border)', color: 'var(--color-text-main)' }}>
                    Track Order
                  </Link>
                  <button className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
