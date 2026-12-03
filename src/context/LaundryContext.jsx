import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const LaundryContext = createContext(null);

function mapOrderFromDb(row) {
  return {
    id: row.id,
    customerName: row.customer_name,
    phone: row.phone,
    serviceId: row.service_id,
    serviceName: row.service_name,
    qty: row.qty,
    unit: row.unit,
    addons: Array.isArray(row.addons) ? row.addons : [],
    deliveryMethod: row.delivery_method,
    address: row.address,
    pickupSlot: row.pickup_slot,
    notes: row.notes || '',
    totalPrice: row.total_price,
    status: row.status,
    handledBy: row.handled_by || 'Online',
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapOrderToDb(order) {
  return {
    id: order.id,
    customer_name: order.customerName,
    phone: order.phone,
    service_id: order.serviceId,
    service_name: order.serviceName,
    qty: order.qty,
    unit: order.unit,
    addons: order.addons || [],
    delivery_method: order.deliveryMethod,
    address: order.address,
    pickup_slot: order.pickupSlot,
    notes: order.notes || '',
    total_price: order.totalPrice,
    status: order.status,
    handled_by: order.handledBy || 'Online',
    created_at: order.createdAt,
    updated_at: order.updatedAt,
  };
}

export function LaundryProvider({ children }) {
  const [services, setServices] = useState([]);
  const [addons, setAddons] = useState([]);
  const [outlets, setOutlets] = useState([]);
  const [tariffs, setTariffs] = useState([]);
  const [orders, setOrders] = useState([]);
  const [reviews, setReviews] = useState([]);

  const [staffUser, setStaffUser] = useState(null);
  const [dbStatus, setDbStatus] = useState('connecting'); // 'connecting' | 'connected' | 'error'
  const [dbError, setDbError] = useState('');
  const [selectedServiceId, setSelectedServiceId] = useState('');

  const fetchAllFromDb = useCallback(async () => {
    if (!isSupabaseConfigured || !supabase) {
      setDbStatus('error');
      setDbError('Konfigurasi VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY belum ditemukan.');
      return;
    }

    setDbStatus('connecting');
    setDbError('');

    try {
      const [servicesRes, addonsRes, outletsRes, tariffsRes, ordersRes, reviewsRes] =
        await Promise.all([
          supabase.from('services').select('*').order('price', { ascending: true }),
          supabase.from('addons').select('*').order('price', { ascending: true }),
          supabase.from('outlets').select('*').order('name', { ascending: true }),
          supabase.from('tariffs').select('*').order('sort_order', { ascending: true }),
          supabase.from('orders').select('*').order('created_at', { ascending: false }),
          supabase.from('reviews').select('*').order('created_at', { ascending: false }),
        ]);

      const firstErr =
        servicesRes.error ||
        addonsRes.error ||
        outletsRes.error ||
        tariffsRes.error ||
        ordersRes.error ||
        reviewsRes.error;

      if (firstErr) {
        setDbStatus('error');
        setDbError(firstErr.message);
        return;
      }

      const mappedServices = (servicesRes.data || []).map((s) => ({
        id: s.id,
        name: s.name,
        tagline: s.tagline,
        price: s.price,
        unit: s.unit,
        minQty: s.min_qty,
        duration: s.duration,
        popular: s.popular,
        features: Array.isArray(s.features) ? s.features : [],
      }));

      setServices(mappedServices);
      if (mappedServices.length > 0) {
        setSelectedServiceId((prev) => prev || mappedServices[0].id);
      }

      setAddons(
        (addonsRes.data || []).map((a) => ({
          id: a.id,
          name: a.name,
          price: a.price,
        }))
      );

      setOutlets(
        (outletsRes.data || []).map((o) => ({
          id: o.id,
          name: o.name,
          city: o.city,
          address: o.address,
          distance: o.distance,
          img: o.img_url,
          isOpen: o.is_open,
        }))
      );

      setTariffs(
        (tariffsRes.data || []).map((t) => ({
          id: t.id,
          category: t.category,
          speed: t.speed,
          serviceId: t.service_id,
          note: t.note,
          name: t.item_name,
          price: t.price,
          unit: t.unit,
        }))
      );

      setOrders((ordersRes.data || []).map(mapOrderFromDb));

      setReviews(
        (reviewsRes.data || []).map((r) => ({
          id: r.id,
          name: r.name,
          role: r.role,
          rating: r.rating,
          service: r.service,
          comment: r.comment,
          date: new Date(r.created_at).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          }),
        }))
      );

      setDbStatus('connected');
    } catch (err) {
      setDbStatus('error');
      setDbError(err?.message || 'Gagal terhubung ke database Supabase.');
    }
  }, []);

  // Load initial database tables & restore Supabase Auth session
  useEffect(() => {
    fetchAllFromDb();

    if (!supabase) return;

    async function hydrateStaff(user) {
      if (!user) {
        setStaffUser(null);
        return;
      }
      const { data: profile } = await supabase
        .from('staff_profiles')
        .select('*')
        .eq('id', user.id)
        .maybeSingle();

      const resolvedRole =
        profile?.role || (user.email?.toLowerCase().includes('admin') ? 'admin' : 'kasir');
      setStaffUser({
        id: user.id,
        email: user.email,
        name: profile?.full_name || (resolvedRole === 'admin' ? 'Admin Utama' : 'Kasir Outlet'),
        role: resolvedRole,
      });
    }

    supabase.auth.getSession().then(({ data }) => {
      if (data?.session?.user) {
        hydrateStaff(data.session.user);
      }
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      hydrateStaff(session?.user || null);
    });

    return () => {
      authListener?.subscription?.unsubscribe();
    };
  }, [fetchAllFromDb]);

  const addOrder = async (orderInput) => {
    const uniqueSuffix = String(Date.now()).slice(-4);
    const id = `FL-2026-${uniqueSuffix}`;
    const now = new Date().toISOString();
    const newOrder = {
      ...orderInput,
      id,
      status: orderInput.status || 'Dijemput',
      handledBy: orderInput.handledBy || staffUser?.name || 'Online',
      createdAt: now,
      updatedAt: now,
    };

    if (!supabase) {
      throw new Error('Supabase belum terkonfigurasi.');
    }

    const { data, error } = await supabase
      .from('orders')
      .insert([mapOrderToDb(newOrder)])
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    const saved = mapOrderFromDb(data);
    setOrders((prev) => [saved, ...prev]);
    return saved;
  };

  const updateOrderStatus = async (orderId, newStatus) => {
    if (!supabase) return;
    const now = new Date().toISOString();
    const { error } = await supabase
      .from('orders')
      .update({ status: newStatus, updated_at: now })
      .eq('id', orderId);

    if (!error) {
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, status: newStatus, updatedAt: now } : order
        )
      );
    }
  };

  const deleteOrder = async (orderId) => {
    if (!supabase) return;
    const { error } = await supabase.from('orders').delete().eq('id', orderId);
    if (!error) {
      setOrders((prev) => prev.filter((order) => order.id !== orderId));
    }
  };

  const addReview = async (reviewInput) => {
    if (!supabase) {
      throw new Error('Supabase belum terkonfigurasi.');
    }

    const { data, error } = await supabase
      .from('reviews')
      .insert([
        {
          name: reviewInput.name,
          role: reviewInput.role,
          rating: reviewInput.rating,
          service: reviewInput.service,
          comment: reviewInput.comment,
        },
      ])
      .select()
      .single();

    if (error) {
      throw new Error(error.message);
    }

    const savedReview = {
      id: data.id,
      name: data.name,
      role: data.role,
      rating: data.rating,
      service: data.service,
      comment: data.comment,
      date: new Date(data.created_at).toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    setReviews((prev) => [savedReview, ...prev]);
    return savedReview;
  };

  const loginStaff = async ({ email, password }) => {
    if (!supabase) {
      return { ok: false, error: 'Supabase belum terkonfigurasi.' };
    }
    if (!email || !password) {
      return { ok: false, error: 'Email dan password wajib diisi.' };
    }

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      return { ok: false, error: error.message };
    }

    const { data: profile } = await supabase
      .from('staff_profiles')
      .select('*')
      .eq('id', data.user.id)
      .maybeSingle();

    const resolvedRole =
      profile?.role || (email.toLowerCase().includes('admin') ? 'admin' : 'kasir');
    const userObj = {
      id: data.user.id,
      email: data.user.email,
      name: profile?.full_name || (resolvedRole === 'admin' ? 'Admin Utama' : 'Kasir Outlet'),
      role: resolvedRole,
    };
    setStaffUser(userObj);
    return { ok: true, user: userObj };
  };

  const logoutStaff = async () => {
    if (supabase) {
      await supabase.auth.signOut();
    }
    setStaffUser(null);
  };

  return (
    <LaundryContext.Provider
      value={{
        services,
        addons,
        outlets,
        tariffs,
        orders,
        reviews,
        staffUser,
        dbStatus,
        dbError,
        selectedServiceId,
        setSelectedServiceId,
        addOrder,
        updateOrderStatus,
        deleteOrder,
        addReview,
        loginStaff,
        logoutStaff,
        refreshAll: fetchAllFromDb,
      }}
    >
      {children}
    </LaundryContext.Provider>
  );
}

export function useLaundry() {
  const ctx = useContext(LaundryContext);
  if (!ctx) throw new Error('useLaundry must be used inside LaundryProvider');
  return ctx;
}
