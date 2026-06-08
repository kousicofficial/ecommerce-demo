import { BarChart3, Users, Package, ShoppingCart } from 'lucide-react';
import { DashboardLayout } from './Profile';
import './Dashboard.css';

export default function Admin() {
  return (
    <div className="container section-padding animate-fade-in">
      <div className="dashboard-panel">
        <h1 className="font-display mb-8">Admin Dashboard Preview</h1>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
          <div className="p-6 border rounded-lg bg-surface flex flex-col gap-2" style={{ padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)' }}>
            <div className="flex items-center justify-between text-muted">
              <span>Total Revenue</span>
              <BarChart3 size={20} className="text-primary" />
            </div>
            <div className="text-2xl font-bold font-display">$24,599.00</div>
            <div className="text-sm text-success">+15% from last month</div>
          </div>
          
          <div className="p-6 border rounded-lg bg-surface flex flex-col gap-2" style={{ padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)' }}>
            <div className="flex items-center justify-between text-muted">
              <span>Active Orders</span>
              <ShoppingCart size={20} className="text-primary" />
            </div>
            <div className="text-2xl font-bold font-display">145</div>
            <div className="text-sm text-success">+5% from last month</div>
          </div>
          
          <div className="p-6 border rounded-lg bg-surface flex flex-col gap-2" style={{ padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)' }}>
            <div className="flex items-center justify-between text-muted">
              <span>Total Products</span>
              <Package size={20} className="text-primary" />
            </div>
            <div className="text-2xl font-bold font-display">2,431</div>
            <div className="text-sm text-muted">12 pending review</div>
          </div>
          
          <div className="p-6 border rounded-lg bg-surface flex flex-col gap-2" style={{ padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--color-surface)' }}>
            <div className="flex items-center justify-between text-muted">
              <span>Total Users</span>
              <Users size={20} className="text-primary" />
            </div>
            <div className="text-2xl font-bold font-display">8,945</div>
            <div className="text-sm text-success">+12% from last month</div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="border rounded-lg p-6" style={{ padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
            <h3 className="mb-4">Recent Orders</h3>
            <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <th style={{ padding: '0.5rem 0' }}>Order ID</th>
                  <th style={{ padding: '0.5rem 0' }}>Customer</th>
                  <th style={{ padding: '0.5rem 0' }}>Amount</th>
                  <th style={{ padding: '0.5rem 0' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '0.75rem 0' }}>#ORD-2026-8945</td>
                  <td style={{ padding: '0.75rem 0' }}>John Doe</td>
                  <td style={{ padding: '0.75rem 0' }}>$345.99</td>
                  <td style={{ padding: '0.75rem 0' }}><span className="order-status delivered">Delivered</span></td>
                </tr>
                <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                  <td style={{ padding: '0.75rem 0' }}>#ORD-2026-8946</td>
                  <td style={{ padding: '0.75rem 0' }}>Jane Smith</td>
                  <td style={{ padding: '0.75rem 0' }}>$129.50</td>
                  <td style={{ padding: '0.75rem 0' }}><span className="order-status processing">Processing</span></td>
                </tr>
                <tr>
                  <td style={{ padding: '0.75rem 0' }}>#ORD-2026-8947</td>
                  <td style={{ padding: '0.75rem 0' }}>Mike Johnson</td>
                  <td style={{ padding: '0.75rem 0' }}>$899.00</td>
                  <td style={{ padding: '0.75rem 0' }}><span className="order-status processing">Processing</span></td>
                </tr>
              </tbody>
            </table>
          </div>
          
          <div className="border rounded-lg p-6" style={{ padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
            <h3 className="mb-4">Top Products</h3>
            <div className="flex flex-col gap-4">
              <div className="flex items-center gap-4">
                <div style={{ width: '50px', height: '50px', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-sm)' }}></div>
                <div className="flex-1">
                  <div className="font-medium">Sony Noise Cancelling Headphones</div>
                  <div className="text-sm text-muted">124 sales</div>
                </div>
                <div className="font-bold">$348.00</div>
              </div>
              <div className="flex items-center gap-4">
                <div style={{ width: '50px', height: '50px', backgroundColor: 'var(--color-surface)', borderRadius: 'var(--radius-sm)' }}></div>
                <div className="flex-1">
                  <div className="font-medium">Minimalist Chronograph Watch</div>
                  <div className="text-sm text-muted">98 sales</div>
                </div>
                <div className="font-bold">$199.99</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
