'use client';

import { useState, useSyncExternalStore } from 'react';
import AuthGate from '@/components/AuthGate';
import Header, { type ActiveTab } from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import StorefrontView from '@/components/StorefrontView';
import HacksCatalogView from '@/components/HacksCatalogView';
import OrdersHistoryView from '@/components/OrdersHistoryView';
import ProfileView from '@/components/ProfileView';
import QrCheckoutModal from '@/components/QrCheckoutModal';
import HtmlPreviewModal from '@/components/HtmlPreviewModal';
import {
  getActiveUser,
  getUserOrders,
  logoutUser,
  type OrderRecord,
  type UserAccount,
} from '@/lib/auth-store';
import type { HackProduct } from '@/lib/store-data';

const emptySubscribe = () => () => {};

export default function HomePage() {
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const [userOverride, setUserOverride] = useState<UserAccount | null | undefined>(undefined);
  const [ordersOverride, setOrdersOverride] = useState<OrderRecord[] | undefined>(undefined);
  const [activeTab, setActiveTab] = useState<ActiveTab>('store');
  const [checkoutProduct, setCheckoutProduct] = useState<HackProduct | null>(null);
  const [previewProduct, setPreviewProduct] = useState<HackProduct | null>(null);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center text-sm text-slate-500">
        Loading ANIKET-SELER...
      </div>
    );
  }

  const user = userOverride === undefined ? getActiveUser() : userOverride;
  const orders =
    ordersOverride !== undefined ? ordersOverride : user ? getUserOrders(user.email) : [];

  function handleAuthSuccess(loggedUser: UserAccount) {
    setUserOverride(loggedUser);
    setOrdersOverride(getUserOrders(loggedUser.email));
    setActiveTab('store');
  }

  function handleLogout() {
    logoutUser();
    setUserOverride(null);
    setOrdersOverride([]);
    setActiveTab('store');
    setCheckoutProduct(null);
    setPreviewProduct(null);
  }

  function handleOrderCreated(newOrder: OrderRecord) {
    setOrdersOverride((prev) => {
      const base = prev !== undefined ? prev : orders;
      return [newOrder, ...base];
    });
  }

  if (!user) {
    return <AuthGate onSuccess={handleAuthSuccess} />;
  }

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Header activeTab={activeTab} onChangeTab={setActiveTab} ordersCount={orders.length} />

      {activeTab === 'store' && (
        <StorefrontView
          orders={orders}
          onBuyProduct={(product) => setCheckoutProduct(product)}
          onLaunchHtml={(product) => setPreviewProduct(product)}
          onOpenHacksTab={() => setActiveTab('hacks')}
          onOpenOrdersTab={() => setActiveTab('orders')}
        />
      )}

      {activeTab === 'hacks' && (
        <HacksCatalogView
          orders={orders}
          onBuyProduct={(product) => setCheckoutProduct(product)}
          onLaunchHtml={(product) => setPreviewProduct(product)}
        />
      )}

      {activeTab === 'orders' && (
        <OrdersHistoryView
          orders={orders}
          onLaunchHtml={(product) => setPreviewProduct(product)}
          onGoToHacks={() => setActiveTab('hacks')}
        />
      )}

      {activeTab === 'profile' && (
        <ProfileView
          user={user}
          orders={orders}
          onUserUpdated={(updated) => setUserOverride(updated)}
          onLogout={handleLogout}
          onLaunchHtml={(product) => setPreviewProduct(product)}
          onBuyProduct={(product) => setCheckoutProduct(product)}
        />
      )}

      <BottomNav activeTab={activeTab} onChangeTab={setActiveTab} ordersCount={orders.length} />

      {checkoutProduct && (
        <QrCheckoutModal
          product={checkoutProduct}
          user={user}
          onClose={() => setCheckoutProduct(null)}
          onOrderCreated={handleOrderCreated}
          onLaunchHtml={(product) => setPreviewProduct(product)}
        />
      )}

      {previewProduct && (
        <HtmlPreviewModal product={previewProduct} onClose={() => setPreviewProduct(null)} />
      )}
    </div>
  );
}
