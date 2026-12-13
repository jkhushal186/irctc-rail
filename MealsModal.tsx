import React, { useEffect, useMemo, useState } from 'react';
import {
  CURATED_TRAINS,
  formatRupees,
  getMealPrice,
  getStationFoodProfile,
  MEAL_CATEGORIES,
  MEAL_PARTNERS,
  MealPartnerOffer,
  NON_VEG_MEAL_ITEMS,
} from '../data/railData';
import { MealSelection } from '../types/rail';
import { TrainFoodContext } from './RouteExplorer';

interface MealsModalProps {
  open: boolean;
  onClose: () => void;
  initialSelection: MealSelection;
  onSaveSelection: (selection: MealSelection) => void;
  onBookMealOrder?: (selection: MealSelection) => void;
  onNotify: (msg: string) => void;
  trainFoodContext?: TrainFoodContext | null;
}

interface CartEntry {
  name: string;
  qty: number;
}

interface MealReceipt {
  orderId: string;
  partnerName: string;
  promoCode: string;
  totalMeals: number;
  isBulk: boolean;
  subtotal: number;
  partnerDiscount: number;
  bulkDiscount: number;
  gst: number;
  totalPaid: number;
  paymentMethod: string;
  deliveryInfo: string;
  itemsSummary: string;
}

function toInitialCart(items: string[]): CartEntry[] {
  const counts = new Map<string, number>();
  for (const item of items) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }
  return Array.from(counts.entries()).map(([name, qty]) => ({ name, qty }));
}

function flattenCart(entries: CartEntry[]): string[] {
  const flat: string[] = [];
  for (const entry of entries) {
    for (let i = 0; i < entry.qty; i++) {
      flat.push(entry.name);
    }
  }
  return flat;
}

export const MealsModal: React.FC<MealsModalProps> = ({
  open,
  onClose,
  initialSelection,
  onSaveSelection,
  onBookMealOrder,
  onNotify,
  trainFoodContext,
}) => {
  const categories = Object.keys(MEAL_CATEGORIES);
  const [activeCategory, setActiveCategory] = useState<string>(categories[0]);
  const [diet, setDiet] = useState<'veg' | 'nonveg'>(
    initialSelection.diet === 'non-veg' ? 'nonveg' : 'veg'
  );
  const [cart, setCart] = useState<CartEntry[]>(() => toInitialCart(initialSelection.items));
  const [notes, setNotes] = useState<string>(initialSelection.notes);
  const [customItem, setCustomItem] = useState<string>('');

  // Station-stop food selector state
  const [selectedTrainNum, setSelectedTrainNum] = useState<string>(
    trainFoodContext?.trainNumber ?? CURATED_TRAINS[0].number
  );
  const [selectedStopIdx, setSelectedStopIdx] = useState<number>(0);

  // Partner app + Bulk order + Delivery + Payment Gateway state
  const [selectedPartnerId, setSelectedPartnerId] = useState<MealPartnerOffer['id']>('railrestro');
  const [bulkMode, setBulkMode] = useState<boolean>(false);
  const [bulkMultiplier, setBulkMultiplier] = useState<number>(10);
  const [deliveryPnr, setDeliveryPnr] = useState<string>('');
  const [deliveryStation, setDeliveryStation] = useState<string>('Kanpur Central (CNB)');

  const [paymentTab, setPaymentTab] = useState<'upi' | 'card' | 'wallet'>('upi');
  const [upiId, setUpiId] = useState<string>('traveler@okicici');
  const [cardLast4, setCardLast4] = useState<string>('4532 •••• •••• 8910');
  const [isPaying, setIsPaying] = useState<boolean>(false);
  const [statusError, setStatusError] = useState<string>('');
  const [receipt, setReceipt] = useState<MealReceipt | null>(null);

  useEffect(() => {
    if (trainFoodContext) {
      setSelectedTrainNum(trainFoodContext.trainNumber);
      setSelectedStopIdx(0);
      const firstStop = trainFoodContext.stops[0];
      if (firstStop) {
        setDeliveryStation(firstStop.name);
      }
    }
  }, [trainFoodContext]);

  const activeTrainStopsData = useMemo(() => {
    if (trainFoodContext && trainFoodContext.trainNumber === selectedTrainNum) {
      return {
        label: `${trainFoodContext.trainNumber} · ${trainFoodContext.trainName}`,
        stops: trainFoodContext.stops,
      };
    }
    const found =
      CURATED_TRAINS.find((t) => t.number === selectedTrainNum) ?? CURATED_TRAINS[0];
    return {
      label: `${found.number} · ${found.name}`,
      stops: found.route.map((r) => ({
        name: `${r.stationName} (${r.stationCode})`,
        arrives: r.arrives,
        departs: r.departs,
      })),
    };
  }, [trainFoodContext, selectedTrainNum]);

  const safeStopIdx = Math.min(
    selectedStopIdx,
    Math.max(0, activeTrainStopsData.stops.length - 1)
  );
  const currentStop = activeTrainStopsData.stops[safeStopIdx];
  const currentStopFood = useMemo(
    () => getStationFoodProfile(currentStop?.name ?? 'New Delhi'),
    [currentStop]
  );
  const filteredStopDishes = currentStopFood.dishes.filter((d) => d.diet === diet);

  const activePartner =
    MEAL_PARTNERS.find((p) => p.id === selectedPartnerId) ?? MEAL_PARTNERS[0];

  const itemsInCategory = (MEAL_CATEGORIES[activeCategory] ?? []).filter(
    (item) => NON_VEG_MEAL_ITEMS.has(item) === (diet === 'nonveg')
  );

  const adjustQty = (itemName: string, delta: number) => {
    setStatusError('');
    setCart((prev) => {
      const existing = prev.find((e) => e.name === itemName);
      if (!existing) {
        if (delta <= 0) return prev;
        return [...prev, { name: itemName, qty: delta }];
      }
      const nextQty = existing.qty + delta;
      if (nextQty <= 0) {
        return prev.filter((e) => e.name !== itemName);
      }
      return prev.map((e) => (e.name === itemName ? { ...e, qty: nextQty } : e));
    });
  };

  const applyBulkPackToCart = (targetPackSize: number) => {
    setBulkMultiplier(targetPackSize);
    setStatusError('');
    setCart((prev) => {
      if (prev.length === 0) {
        const defaultDish = diet === 'nonveg' ? 'Chicken thali' : 'Veg thali';
        return [{ name: defaultDish, qty: targetPackSize }];
      }
      return prev.map((entry, idx) =>
        idx === 0 ? { ...entry, qty: Math.max(entry.qty, targetPackSize) } : entry
      );
    });
  };

  const addCustom = () => {
    const trimmed = customItem.trim();
    if (!trimmed) return;
    adjustQty(trimmed, bulkMode ? bulkMultiplier : 1);
    setCustomItem('');
  };

  const totalMeals = useMemo(
    () => cart.reduce((sum, entry) => sum + entry.qty, 0),
    [cart]
  );

  const subtotal = useMemo(
    () => cart.reduce((sum, entry) => sum + getMealPrice(entry.name) * entry.qty, 0),
    [cart]
  );

  const partnerDiscount = useMemo(() => {
    if (subtotal < activePartner.minOrder) return 0;
    if (activePartner.flatDiscount) {
      return Math.min(subtotal, activePartner.flatDiscount);
    }
    if (activePartner.discountPercent) {
      const raw = Math.round((subtotal * activePartner.discountPercent) / 100);
      return activePartner.maxDiscount ? Math.min(raw, activePartner.maxDiscount) : raw;
    }
    return 0;
  }, [subtotal, activePartner]);

  const bulkDiscountRate = totalMeals >= 50 ? 25 : totalMeals >= 20 ? 18 : totalMeals >= 10 ? 12 : 0;
  const bulkDiscount =
    bulkDiscountRate > 0
      ? Math.round(((subtotal - partnerDiscount) * bulkDiscountRate) / 100)
      : 0;

  const discountedBase = Math.max(0, subtotal - partnerDiscount - bulkDiscount);
  const gstAmount = subtotal > 0 ? Math.round(discountedBase * 0.05) : 0;
  const gatewayFee = paymentTab === 'card' && subtotal > 0 ? 12 : 0;
  const grandTotal = discountedBase + gstAmount + gatewayFee;

  const buildSelectionObj = (extra?: Partial<MealSelection>): MealSelection => ({
    diet: diet === 'nonveg' ? 'non-veg' : 'veg',
    items: flattenCart(cart),
    notes: notes.trim(),
    partnerName: activePartner.name,
    isBulkOrder: totalMeals >= 10 || bulkMode,
    ...extra,
  });

  const handleAttachToTicket = () => {
    if (cart.length === 0) {
      setStatusError('Add at least one meal item first.');
      return;
    }
    onSaveSelection(buildSelectionObj());
    onNotify(`Saved ${totalMeals} meal${totalMeals > 1 ? 's' : ''} (${formatRupees(grandTotal)}) to basket.`);
  };

  const handlePayNow = () => {
    setStatusError('');
    if (cart.length === 0) {
      setStatusError('Add at least one meal item to proceed with payment.');
      return;
    }
    if (paymentTab === 'upi' && !upiId.includes('@')) {
      setStatusError('Enter a valid UPI ID (e.g. name@okicici).');
      return;
    }
    if (paymentTab === 'card' && cardLast4.trim().length < 8) {
      setStatusError('Enter a valid card number.');
      return;
    }

    setIsPaying(true);
    setTimeout(() => {
      const orderId = `ECAT-${Math.floor(100000 + Math.random() * 899999)}`;
      const methodLabel =
        paymentTab === 'upi'
          ? `UPI (${upiId})`
          : paymentTab === 'card'
            ? 'Debit / Credit Card'
            : 'IRCTC eWallet';
      const deliveryLabel = [
        deliveryPnr.trim() ? `PNR ${deliveryPnr.trim()}` : 'Seat Delivery',
        deliveryStation.trim() || 'Next Major Halt',
      ].join(' · ');

      const confirmed: MealReceipt = {
        orderId,
        partnerName: activePartner.name,
        promoCode: activePartner.promoCode,
        totalMeals,
        isBulk: totalMeals >= 10 || bulkMode,
        subtotal,
        partnerDiscount,
        bulkDiscount,
        gst: gstAmount,
        totalPaid: grandTotal,
        paymentMethod: methodLabel,
        deliveryInfo: deliveryLabel,
        itemsSummary: cart.map((c) => `${c.name} × ${c.qty}`).join(', '),
      };

      const selectionPayload = buildSelectionObj({
        orderId,
        totalPaid: grandTotal,
      });

      setIsPaying(false);
      setReceipt(confirmed);
      if (onBookMealOrder) {
        onBookMealOrder(selectionPayload);
      }
      onNotify(`Meal order ${orderId} confirmed via ${activePartner.name} (${formatRupees(grandTotal)})`);
    }, 650);
  };

  return (
    <div
      id="mealsOverlay"
      className={open ? 'open' : ''}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mealsTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="meals-panel">
        <div className="meals-head">
          <div>
            <h2 id="mealsTitle">Rail Meals &amp; e-Catering Checkout</h2>
            <p>Compare partner railway discounts, order bulk group meals, and pay directly here.</p>
          </div>
          <div className="meal-head-actions">
            <div className="meal-diet-toggle" role="group" aria-label="Meal preference">
              <button
                type="button"
                id="mealVegBtn"
                className={diet === 'veg' ? 'active' : ''}
                onClick={() => setDiet('veg')}
              >
                🟢 Veg
              </button>
              <button
                type="button"
                id="mealNonVegBtn"
                className={`nonveg-btn ${diet === 'nonveg' ? 'active' : ''}`}
                onClick={() => setDiet('nonveg')}
              >
                🔴 Non-Veg
              </button>
            </div>
            <button type="button" className="meals-close" onClick={onClose}>
              ✕ Close
            </button>
          </div>
        </div>

        {receipt ? (
          <div className="meal-receipt-wrap">
            <div className="meal-receipt-card">
              <div className="meal-receipt-head">
                <div>
                  <span>E-CATERING ORDER CONFIRMED</span>
                  <h3>
                    {receipt.orderId} · {receipt.partnerName}
                  </h3>
                </div>
                <div className="meal-receipt-amt">{formatRupees(receipt.totalPaid)}</div>
              </div>

              <div className="meal-receipt-body">
                <p>
                  <b>Items ({receipt.totalMeals}{receipt.isBulk ? ' · Bulk Order' : ''}):</b>{' '}
                  {receipt.itemsSummary}
                </p>
                <p>
                  <b>Delivery:</b> {receipt.deliveryInfo}
                </p>
                <p>
                  <b>Payment:</b> {receipt.paymentMethod}
                </p>
                <p className="meal-receipt-saved">
                  Total Railway Savings: {formatRupees(receipt.partnerDiscount + receipt.bulkDiscount)}{' '}
                  ({receipt.promoCode}
                  {receipt.bulkDiscount > 0 ? ` + ${bulkDiscountRate}% Bulk Off` : ''})
                </p>
              </div>

              <div className="meal-receipt-actions">
                <button
                  type="button"
                  className="meal-add"
                  onClick={() => setReceipt(null)}
                >
                  + Order More Meals
                </button>
                <button
                  type="button"
                  className="meal-submit"
                  style={{ width: 'auto', marginTop: 0, padding: '10px 18px' }}
                  onClick={onClose}
                >
                  Done &amp; Close
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="meals-content">
            <div>
              {/* Food Available by Station Stop along Train Route */}
              <div className="meal-stop-box">
                <div className="meal-stop-head">
                  <div>
                    <span className="meal-stop-kicker">FOOD BY STATION WHERE TRAIN STOPS</span>
                    <small>{activeTrainStopsData.label}</small>
                  </div>
                  <select
                    aria-label="Select train to inspect station stop meals"
                    className="meal-stop-train-select"
                    value={selectedTrainNum}
                    onChange={(e) => {
                      setSelectedTrainNum(e.target.value);
                      setSelectedStopIdx(0);
                      const picked = CURATED_TRAINS.find((t) => t.number === e.target.value);
                      if (picked?.route[0]) {
                        setDeliveryStation(`${picked.route[0].stationName} (${picked.route[0].stationCode})`);
                      }
                    }}
                  >
                    {trainFoodContext &&
                      !CURATED_TRAINS.some((t) => t.number === trainFoodContext.trainNumber) && (
                        <option value={trainFoodContext.trainNumber}>
                          {trainFoodContext.trainNumber} · {trainFoodContext.trainName}
                        </option>
                      )}
                    {CURATED_TRAINS.slice(0, 16).map((t) => (
                      <option key={t.number} value={t.number}>
                        {t.number} · {t.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="meal-stop-pills" role="tablist" aria-label="Train halt stations">
                  {activeTrainStopsData.stops.map((stop, idx) => (
                    <button
                      key={`${stop.name}-${idx}`}
                      type="button"
                      role="tab"
                      aria-selected={safeStopIdx === idx}
                      className={safeStopIdx === idx ? 'active' : ''}
                      onClick={() => {
                        setSelectedStopIdx(idx);
                        setDeliveryStation(stop.name);
                      }}
                    >
                      <b>{stop.name}</b>
                      <span>
                        {stop.arrives === 'Origin'
                          ? `Dep ${stop.departs}`
                          : stop.departs === 'Dest'
                            ? `Arr ${stop.arrives}`
                            : `${stop.arrives}–${stop.departs}`}
                      </span>
                    </button>
                  ))}
                </div>

                {currentStop && (
                  <div className="meal-stop-menu">
                    <div className="meal-stop-menu-meta">
                      <b>Available at {currentStop.name}</b>
                      <small>{currentStopFood.specialtyNote}</small>
                    </div>
                    <div className="meal-stop-dishes">
                      {(filteredStopDishes.length > 0
                        ? filteredStopDishes
                        : currentStopFood.dishes
                      ).map((dish) => {
                        const qtyInCart = cart.find((c) => c.name === dish.name)?.qty ?? 0;
                        return (
                          <div key={`${currentStop.name}-${dish.name}`} className="meal-stop-dish-card">
                            <div>
                              <div className="meal-stop-dish-title">
                                <b>{dish.name}</b>
                                {dish.badge && <small>{dish.badge}</small>}
                              </div>
                              <div className="meal-stop-dish-sub">
                                <strong className="meal-item-price">{formatRupees(dish.price)}</strong> ·{' '}
                                {dish.outlet}
                              </div>
                            </div>
                            {qtyInCart > 0 ? (
                              <div className="meal-qty-stepper">
                                <button
                                  type="button"
                                  onClick={() => adjustQty(dish.name, -1)}
                                  aria-label={`Decrease ${dish.name}`}
                                >
                                  −
                                </button>
                                <span>{qtyInCart}</span>
                                <button
                                  type="button"
                                  onClick={() => adjustQty(dish.name, 1)}
                                  aria-label={`Increase ${dish.name}`}
                                >
                                  +
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                className="meal-add"
                                onClick={() => {
                                  setDeliveryStation(currentStop.name);
                                  adjustQty(dish.name, bulkMode ? bulkMultiplier : 1);
                                }}
                              >
                                {bulkMode ? `+${bulkMultiplier}` : '+ Add'}
                              </button>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              {/* Third-party catering partner apps with railway discounts */}
              <div className="meal-partners-wrap">
                <div className="meal-section-label">
                  <span>BOOK VIA RAIL PARTNER APPS (EXCLUSIVE RAIL DISCOUNTS)</span>
                  <small>Active: {activePartner.promoCode}</small>
                </div>
                <div className="meal-partner-grid">
                  {MEAL_PARTNERS.map((partner) => {
                    const isSelected = partner.id === activePartner.id;
                    return (
                      <button
                        key={partner.id}
                        type="button"
                        className={`meal-partner-btn ${isSelected ? 'active' : ''}`}
                        style={
                          isSelected
                            ? { borderColor: partner.accentColor, background: '#f5f9fc' }
                            : undefined
                        }
                        onClick={() => setSelectedPartnerId(partner.id)}
                      >
                        <div className="meal-partner-top">
                          <b>{partner.name}</b>
                          <span
                            className="meal-partner-offer"
                            style={{ color: partner.accentColor }}
                          >
                            {partner.discountBadge}
                          </span>
                        </div>
                        <small>{partner.tagline}</small>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bulk order toggle + quick pack controls */}
              <div className="meal-bulk-bar">
                <div className="meal-bulk-head">
                  <div>
                    <b>Group &amp; Bulk Orders (10+ Meals)</b>
                    <small>
                      Auto discount: 10+ meals 12% off · 20+ meals 18% off · 50+ meals 25% off
                    </small>
                  </div>
                  <button
                    type="button"
                    className={`meal-bulk-toggle ${bulkMode ? 'active' : ''}`}
                    onClick={() => setBulkMode((prev) => !prev)}
                  >
                    {bulkMode ? '✓ Bulk Mode On' : 'Enable Bulk Order'}
                  </button>
                </div>

                {bulkMode && (
                  <div className="meal-bulk-controls">
                    <div className="meal-bulk-packs">
                      {[10, 20, 35, 50].map((count) => (
                        <button
                          key={count}
                          type="button"
                          className={bulkMultiplier === count ? 'active' : ''}
                          onClick={() => applyBulkPackToCart(count)}
                        >
                          {count} Meals ({count >= 50 ? '25%' : count >= 20 ? '18%' : '12%'} Off)
                        </button>
                      ))}
                    </div>
                    <div className="meal-bulk-delivery">
                      <input
                        type="text"
                        value={deliveryPnr}
                        onChange={(e) => setDeliveryPnr(e.target.value)}
                        placeholder="Group PNR / Coach (e.g. B4)"
                      />
                      <input
                        type="text"
                        value={deliveryStation}
                        onChange={(e) => setDeliveryStation(e.target.value)}
                        placeholder="Delivery Station"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="meal-tabs" id="mealTabs">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={activeCategory === cat ? 'active' : ''}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="meal-grid" id="mealGrid">
                {itemsInCategory.map((item) => {
                  const price = getMealPrice(item);
                  const currentQty = cart.find((c) => c.name === item)?.qty ?? 0;

                  return (
                    <div key={item} className="meal-item">
                      <div>
                        <b>{item}</b>
                        <small>
                          <strong className="meal-item-price">{formatRupees(price)}</strong> ·{' '}
                          {activeCategory}
                        </small>
                      </div>

                      <div className="meal-item-actions">
                        {currentQty > 0 ? (
                          <div className="meal-qty-stepper">
                            <button
                              type="button"
                              aria-label={`Decrease ${item}`}
                              onClick={() => adjustQty(item, -1)}
                            >
                              −
                            </button>
                            <span>{currentQty}</span>
                            <button
                              type="button"
                              aria-label={`Increase ${item}`}
                              onClick={() => adjustQty(item, 1)}
                            >
                              +
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            className="meal-add"
                            onClick={() => adjustQty(item, bulkMode ? bulkMultiplier : 1)}
                          >
                            {bulkMode ? `+${bulkMultiplier}` : '+ Add'}
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <aside className="meal-cart">
              <div className="meal-cart-top">
                <h3>Meal Basket &amp; Pay</h3>
                <span>{totalMeals} item{totalMeals === 1 ? '' : 's'}</span>
              </div>
              <p>
                Booking with <b>{activePartner.name}</b> ({activePartner.discountBadge})
              </p>

              <div className="meal-cart-list" id="mealCart">
                {cart.length === 0 ? (
                  <div className="meal-empty">Add dishes from the menu to see bill &amp; pay.</div>
                ) : (
                  cart.map((entry) => {
                    const lineCost = getMealPrice(entry.name) * entry.qty;
                    return (
                      <div key={entry.name} className="meal-cart-row">
                        <div className="meal-cart-item-info">
                          <span>{entry.name}</span>
                          <small>
                            {formatRupees(getMealPrice(entry.name))} × {entry.qty} ={' '}
                            <b>{formatRupees(lineCost)}</b>
                          </small>
                        </div>
                        <div className="meal-qty-stepper mini">
                          <button type="button" onClick={() => adjustQty(entry.name, -1)}>
                            −
                          </button>
                          <span>{entry.qty}</span>
                          <button type="button" onClick={() => adjustQty(entry.name, 1)}>
                            +
                          </button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              <div className="meal-custom-row">
                <input
                  id="customMealItem"
                  value={customItem}
                  onChange={(e) => setCustomItem(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addCustom();
                    }
                  }}
                  placeholder="Custom dish (₹90)..."
                />
                <button type="button" className="meal-add" onClick={addCustom}>
                  + Add
                </button>
              </div>

              <textarea
                className="meal-notes"
                id="mealNotes"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Notes (Jain, no onion/garlic, train coach/seat)..."
              />

              {!bulkMode && (
                <div className="meal-delivery-mini">
                  <input
                    type="text"
                    value={deliveryPnr}
                    onChange={(e) => setDeliveryPnr(e.target.value)}
                    placeholder="PNR or Coach/Seat (optional)"
                  />
                </div>
              )}

              {/* Bill breakdown */}
              <div className="meal-bill-box">
                <div>
                  <span>Meal Subtotal ({totalMeals})</span>
                  <b>{formatRupees(subtotal)}</b>
                </div>
                {partnerDiscount > 0 ? (
                  <div className="meal-bill-discount">
                    <span>
                      {activePartner.name} ({activePartner.promoCode})
                    </span>
                    <b>−{formatRupees(partnerDiscount)}</b>
                  </div>
                ) : (
                  subtotal > 0 && (
                    <div className="meal-bill-hint">
                      Add {formatRupees(activePartner.minOrder - subtotal)} more for{' '}
                      {activePartner.promoCode}
                    </div>
                  )
                )}
                {bulkDiscount > 0 && (
                  <div className="meal-bill-discount">
                    <span>Bulk Order ({bulkDiscountRate}% Off)</span>
                    <b>−{formatRupees(bulkDiscount)}</b>
                  </div>
                )}
                <div>
                  <span>GST (5%) {gatewayFee > 0 ? `+ ₹${gatewayFee} PG` : ''}</span>
                  <b>{formatRupees(gstAmount + gatewayFee)}</b>
                </div>
                <div className="meal-bill-total">
                  <span>Total Payable</span>
                  <strong>{formatRupees(grandTotal)}</strong>
                </div>
              </div>

              {/* Built-in Meal Payment Gateway */}
              <div className="meal-pg-box">
                <div className="meal-pg-label">PAYMENT GATEWAY</div>
                <div className="meal-pg-tabs">
                  <button
                    type="button"
                    className={paymentTab === 'upi' ? 'active' : ''}
                    onClick={() => setPaymentTab('upi')}
                  >
                    UPI (₹0)
                  </button>
                  <button
                    type="button"
                    className={paymentTab === 'card' ? 'active' : ''}
                    onClick={() => setPaymentTab('card')}
                  >
                    Card (+₹12)
                  </button>
                  <button
                    type="button"
                    className={paymentTab === 'wallet' ? 'active' : ''}
                    onClick={() => setPaymentTab('wallet')}
                  >
                    eWallet
                  </button>
                </div>

                {paymentTab === 'upi' && (
                  <input
                    type="text"
                    className="meal-pg-input"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="UPI ID (e.g. name@okicici)"
                  />
                )}
                {paymentTab === 'card' && (
                  <input
                    type="text"
                    className="meal-pg-input"
                    value={cardLast4}
                    onChange={(e) => setCardLast4(e.target.value)}
                    placeholder="Card Number"
                  />
                )}
                {paymentTab === 'wallet' && (
                  <div className="meal-pg-wallet-note">
                    IRCTC iMudra / Partner Wallet · Balance ₹4,250 ready
                  </div>
                )}
              </div>

              {statusError && (
                <div className="meal-status-err" role="alert">
                  {statusError}
                </div>
              )}

              <button
                type="button"
                className="meal-submit"
                disabled={isPaying}
                onClick={handlePayNow}
              >
                {isPaying
                  ? 'Processing Payment...'
                  : totalMeals > 0
                    ? `Pay ${formatRupees(grandTotal)} via ${activePartner.name} →`
                    : 'Pay & Book Meal →'}
              </button>

              <button
                type="button"
                className="meal-attach-btn"
                onClick={handleAttachToTicket}
              >
                Save to ticket basket without paying now
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
