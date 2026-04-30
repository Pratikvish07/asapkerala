import { useState } from 'react';
import { ShoppingBag, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ActionFeedback, PageHeader, SurfaceSection } from '../../components/ui';
import { cartItems } from '../../data/mockData';

export function StudentCartPage() {
  const navigate = useNavigate();
  const [message, setMessage] = useState('');
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Marketplace"
        title="My cart"
        description="Static cart preview for shortlisted courses, quantity, skill coin redemption, and checkout summary."
      />

      <ActionFeedback message={message} />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <SurfaceSection title="Cart items">
          <div className="space-y-4">
            {cartItems.map((item) => (
              <div key={item.productId} className="flex flex-col gap-4 rounded-xl border border-grayBorder p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary-dark">
                    <ShoppingBag className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-900">{item.name}</p>
                    <p className="mt-1 text-sm text-slate-500">Redeem eligible with {item.redeemCoins} coins</p>
                    <p className="mt-2 text-sm text-slate-600">Quantity: {item.quantity}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <p className="text-lg font-bold text-slate-900">Rs. {item.price.toLocaleString()}</p>
                  <button
                    type="button"
                    className="rounded-lg border border-grayBorder p-2 text-slate-500"
                    onClick={() => setMessage(`${item.name} removed from cart in this demo checkout flow.`)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </SurfaceSection>

        <SurfaceSection title="Checkout summary">
          <div className="space-y-4 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-900">Rs. {subtotal.toLocaleString()}</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Skill coin discount</span>
              <span className="font-semibold text-emerald-700">Rs. 220</span>
            </div>
            <div className="flex items-center justify-between border-t border-grayBorder pt-4">
              <span>Total payable</span>
              <span className="text-xl font-bold text-slate-900">Rs. {(subtotal - 220).toLocaleString()}</span>
            </div>
            <button
              type="button"
              className="btn-primary mt-2 w-full justify-center"
              onClick={() => {
                setMessage('Checkout started successfully. Opening payment history and payment flow.');
                navigate('/student/payment-history');
              }}
            >
              Proceed to checkout
            </button>
          </div>
        </SurfaceSection>
      </div>
    </div>
  );
}
