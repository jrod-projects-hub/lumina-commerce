import React, { useState, useEffect } from 'react';
import { ShoppingBag, Package, Users, LayoutDashboard, Plus, Search, Menu, X, ArrowRight } from 'lucide-react';
import { Product, Customer, Order } from './types';
import { MOCK_PRODUCTS, MOCK_CUSTOMERS, MOCK_ORDERS } from './constants';
import { ProductCard } from './components/ProductCard';
import { AdminProductForm } from './components/AdminProductForm';

type ViewState = 'store' | 'admin-products' | 'admin-orders' | 'admin-customers';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewState>('store');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // App State (Simulated Database)
  const [products, setProducts] = useState<Product[]>(MOCK_PRODUCTS);
  const [customers] = useState<Customer[]>(MOCK_CUSTOMERS); // Read-only for demo
  const [orders] = useState<Order[]>(MOCK_ORDERS); // Read-only for demo
  const [cartCount, setCartCount] = useState(0);

  // Admin State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  const handleAddToCart = (product: Product) => {
    setCartCount(prev => prev + 1);
    // In a real app, we'd add to a cart object.
    // Simple toast simulation:
    const el = document.createElement('div');
    el.innerText = `Added ${product.name} to cart`;
    el.className = 'fixed bottom-4 right-4 bg-slate-900 text-white px-4 py-2 rounded shadow-lg z-50 animate-bounce';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 2000);
  };

  const handleSaveProduct = (product: Product) => {
    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === product.id ? product : p));
    } else {
      setProducts(prev => [...prev, product]);
    }
    setIsAddingProduct(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id: string) => {
      if(confirm('Are you sure you want to delete this product?')) {
          setProducts(prev => prev.filter(p => p.id !== id));
      }
  }

  // --- Renders ---

  const renderStore = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-slate-900 mb-4">Curated Essentials</h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto">Explore our catalog of meticulously crafted goods, powered by modern technology and sustainable practices.</p>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {products.filter(p => p.status === 'Active').map(product => (
          <div key={product.id} className="h-full">
             <ProductCard product={product} onAddToCart={handleAddToCart} />
          </div>
        ))}
      </div>
    </div>
  );

  const renderAdminProducts = () => {
    if (isAddingProduct || editingProduct) {
      return (
        <AdminProductForm 
          initialProduct={editingProduct || undefined}
          onSave={handleSaveProduct}
          onCancel={() => { setIsAddingProduct(false); setEditingProduct(null); }}
        />
      );
    }

    return (
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex justify-between items-center">
          <h2 className="text-xl font-bold text-slate-800">Product Catalog</h2>
          <button 
            onClick={() => setIsAddingProduct(true)}
            className="flex items-center gap-2 bg-accent text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition-colors"
          >
            <Plus size={18} /> Add Product
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 uppercase font-medium text-slate-500">
              <tr>
                <th className="px-6 py-3">Product</th>
                <th className="px-6 py-3">SKU</th>
                <th className="px-6 py-3">Price</th>
                <th className="px-6 py-3">Stock</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {products.map(product => (
                <tr key={product.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-3">
                    <img src={product.imageUrls[0]} className="w-10 h-10 rounded object-cover bg-slate-200" alt="" />
                    {product.name}
                  </td>
                  <td className="px-6 py-4 font-mono text-xs">{product.sku}</td>
                  <td className="px-6 py-4">${product.standardPrice.toFixed(2)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${product.stockLevel <= product.lowStockThreshold ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                      {product.stockLevel}
                    </span>
                  </td>
                  <td className="px-6 py-4">{product.status}</td>
                  <td className="px-6 py-4 text-right space-x-2">
                    <button onClick={() => setEditingProduct(product)} className="text-indigo-600 hover:underline">Edit</button>
                    <button onClick={() => handleDeleteProduct(product.id)} className="text-red-600 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderAdminOrders = () => (
    <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-800">Recent Orders</h2>
        </div>
        <table className="w-full text-left text-sm text-slate-600">
            <thead className="bg-slate-50 uppercase font-medium text-slate-500">
              <tr>
                <th className="px-6 py-3">Order ID</th>
                <th className="px-6 py-3">Customer</th>
                <th className="px-6 py-3">Date</th>
                <th className="px-6 py-3">Total</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
                {orders.map(order => (
                    <tr key={order.id}>
                        <td className="px-6 py-4 font-mono text-accent">{order.id}</td>
                        <td className="px-6 py-4">{customers.find(c => c.id === order.customerId)?.firstName || 'Guest'}</td>
                        <td className="px-6 py-4">{new Date(order.orderDate).toLocaleDateString()}</td>
                        <td className="px-6 py-4 font-bold">${order.grandTotal.toFixed(2)}</td>
                        <td className="px-6 py-4">
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-bold">{order.status}</span>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center gap-8">
              <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => setActiveView('store')}>
                <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-white font-bold font-serif">L</div>
                <span className="font-serif font-bold text-xl text-slate-900">Lumina</span>
              </div>
              
              {/* Desktop Nav */}
              <div className="hidden md:flex space-x-4">
                <button 
                    onClick={() => setActiveView('store')} 
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeView === 'store' ? 'bg-slate-100 text-slate-900' : 'text-slate-500 hover:text-slate-900'}`}
                >
                    Storefront
                </button>
                 <button 
                    onClick={() => setActiveView('admin-products')} 
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${activeView.startsWith('admin') ? 'bg-indigo-50 text-indigo-700' : 'text-slate-500 hover:text-indigo-600'}`}
                >
                    Admin Panel
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4">
               <button className="p-2 text-slate-400 hover:text-slate-600 relative">
                 <ShoppingBag />
                 {cartCount > 0 && (
                   <span className="absolute top-0 right-0 block h-4 w-4 rounded-full ring-2 ring-white bg-red-500 text-center text-[10px] font-bold text-white leading-tight">
                     {cartCount}
                   </span>
                 )}
               </button>
               
               <div className="md:hidden">
                   <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="p-2 text-slate-600">
                       {isMobileMenuOpen ? <X /> : <Menu />}
                   </button>
               </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
            <div className="md:hidden bg-white border-b border-slate-200 px-4 py-2 space-y-1">
                 <button onClick={() => {setActiveView('store'); setIsMobileMenuOpen(false);}} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">Store</button>
                 <button onClick={() => {setActiveView('admin-products'); setIsMobileMenuOpen(false);}} className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:bg-slate-50">Admin</button>
            </div>
        )}
      </nav>

      {/* Main Content */}
      <div className="flex-grow flex">
          {/* Admin Sidebar (Only visible in admin views) */}
          {activeView.startsWith('admin') && (
             <aside className="hidden md:block w-64 bg-white border-r border-slate-200 pt-6 pb-10 px-4 flex-shrink-0">
                 <div className="space-y-1">
                    <button 
                        onClick={() => setActiveView('admin-products')}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium ${activeView === 'admin-products' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}
                    >
                        <Package size={18} /> Products
                    </button>
                    <button 
                        onClick={() => setActiveView('admin-orders')}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium ${activeView === 'admin-orders' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}
                    >
                        <LayoutDashboard size={18} /> Orders
                    </button>
                     <button 
                        onClick={() => setActiveView('admin-customers')}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium ${activeView === 'admin-customers' ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50'}`}
                    >
                        <Users size={18} /> Customers
                    </button>
                 </div>
                 
                 <div className="mt-8 px-3">
                     <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl p-4 text-white">
                         <h4 className="font-bold text-sm mb-1">AI Assistant</h4>
                         <p className="text-xs opacity-90 mb-3">Generate product descriptions in seconds.</p>
                         <div className="text-xs font-mono bg-white/20 rounded p-1 inline-block">Gemini 2.5 Flash</div>
                     </div>
                 </div>
             </aside>
          )}

          <main className="flex-grow p-4 md:p-8">
            {activeView === 'store' && renderStore()}
            {activeView === 'admin-products' && renderAdminProducts()}
            {activeView === 'admin-orders' && renderAdminOrders()}
            {activeView === 'admin-customers' && (
                <div className="text-center py-12 text-slate-500">
                    <Users size={48} className="mx-auto mb-4 opacity-20" />
                    <h3 className="text-lg font-medium">Customer Management</h3>
                    <p>Customer data management view would be implemented here.</p>
                </div>
            )}
          </main>
      </div>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-slate-400 text-sm">
            <p>&copy; 2023 Lumina Commerce. Powered by React, Tailwind & Gemini.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;