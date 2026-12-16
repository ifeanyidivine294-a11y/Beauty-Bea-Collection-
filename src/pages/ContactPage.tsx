import React, { useState, useEffect, useId } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Check,
  Copy,
  Plus,
  Minus,
  Trash2,
  Send,
  Building2,
  Truck,
  ShieldAlert,
  ExternalLink,
} from 'lucide-react';
import {
  BUSINESS_CONFIG,
  NIGERIAN_STATES,
  STATE_WAYBILL_RATES,
  VALID_PICKUP_TIMES,
  SHOE_SIZES,
} from '../config/business';
import { PRODUCTS } from '../data/products';
import { useCart } from '../context/CartContext';
import { useNavigation } from '../context/NavigationContext';
import { formatNaira } from '../utils/currency';
import { OptimizedImage } from '../components/OptimizedImage';
import {
  DeliveryMethod,
  Product,
  ProductColor,
  ProductType,
  QualityGrade,
} from '../types';

export const ContactPage: React.FC = () => {
  const formId = useId();
  const { items: cartItems, updateQuantity, removeFromCart, subtotal: cartSubtotal } = useCart();
  const { preselectedProduct, setPreselectedProduct } = useNavigation();

  // Mode: Cart order (if items in cart) or single direct catalog item
  const [orderMode, setOrderMode] = useState<'cart' | 'direct'>(() => {
    if (preselectedProduct) return 'direct';
    return cartItems.length > 0 ? 'cart' : 'direct';
  });

  // Customer info
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [additionalNotes, setAdditionalNotes] = useState('');
  const [qualityGrade, setQualityGrade] = useState<QualityGrade>('Standard');

  // Direct single product selection
  const [selectedProductType, setSelectedProductType] = useState<ProductType>('Bag');
  const [selectedProduct, setSelectedProduct] = useState<Product>(PRODUCTS[0]);
  const [selectedColor, setSelectedColor] = useState<ProductColor>(PRODUCTS[0].colors[0]);
  const [selectedShoeSize, setSelectedShoeSize] = useState<number>(38);
  const [directQuantity, setDirectQuantity] = useState<number>(1);

  // Delivery Method state
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>('waybill');

  // Option 1: Waybill Delivery Fields
  const [destinationState, setDestinationState] = useState<string>('Lagos');
  const [destinationTown, setDestinationTown] = useState('');
  const [deliveryAddressOrPark, setDeliveryAddressOrPark] = useState('');
  const [nearestBusStop, setNearestBusStop] = useState('');

  // Option 2: Pickup Fields
  const todayStr = new Date().toISOString().split('T')[0];
  const [pickupDate, setPickupDate] = useState<string>(todayStr);
  const [pickupTime, setPickupTime] = useState<string>(VALID_PICKUP_TIMES[0]);

  // Validation, Payment visibility, and WhatsApp open notice
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [isFormValidated, setIsFormValidated] = useState(false);
  const [copiedAccount, setCopiedAccount] = useState(false);
  const [whatsAppOpened, setWhatsAppOpened] = useState(false);

  const resetFormVerification = () => {
    if (isFormValidated) setIsFormValidated(false);
    if (whatsAppOpened) setWhatsAppOpened(false);
  };

  // Apply preselected product (including color and optional shoe size) passed via Order Now
  useEffect(() => {
    if (preselectedProduct) {
      setOrderMode('direct');
      setSelectedProduct(preselectedProduct.product);
      setSelectedProductType(preselectedProduct.product.productType);
      setSelectedColor(preselectedProduct.color);
      if (preselectedProduct.size) {
        setSelectedShoeSize(preselectedProduct.size);
      } else if (preselectedProduct.product.sizes && preselectedProduct.product.sizes.length > 0) {
        setSelectedShoeSize(preselectedProduct.product.sizes[0]);
      }
      setIsFormValidated(false);
      setWhatsAppOpened(false);
      setPreselectedProduct(null);
    }
  }, [preselectedProduct, setPreselectedProduct]);

  // Products filtered by selected category
  const productsForType = PRODUCTS.filter((p) => p.productType === selectedProductType);

  const handleProductTypeChange = (type: ProductType) => {
    resetFormVerification();
    setSelectedProductType(type);
    const matching = PRODUCTS.filter((p) => p.productType === type);
    if (matching.length > 0) {
      setSelectedProduct(matching[0]);
      setSelectedColor(matching[0].colors[0]);
      if (matching[0].sizes && matching[0].sizes.length > 0) {
        setSelectedShoeSize(matching[0].sizes[0]);
      }
    }
  };

  const handleProductChange = (productId: string) => {
    resetFormVerification();
    const prod = PRODUCTS.find((p) => p.id === productId);
    if (prod) {
      setSelectedProduct(prod);
      setSelectedColor(prod.colors[0]);
      if (prod.sizes && prod.sizes.length > 0) {
        setSelectedShoeSize(prod.sizes[0]);
      }
    }
  };

  // Waybill fee calculation (configurable state estimates)
  const waybillFee =
    deliveryMethod === 'pickup'
      ? 0
      : (STATE_WAYBILL_RATES[destinationState] ?? BUSINESS_CONFIG.defaultWaybillFee);

  // Subtotal calculation
  const isCart = orderMode === 'cart' && cartItems.length > 0;
  const itemsSubtotal = isCart
    ? cartSubtotal
    : selectedProduct.price * directQuantity;

  // Final Total
  const finalTotal = itemsSubtotal + waybillFee;

  // Validation
  const validateOrder = (): boolean => {
    const errors: Record<string, string> = {};

    if (!fullName.trim()) {
      errors.fullName = 'Full Name is required';
    }

    if (!phoneNumber.trim()) {
      errors.phoneNumber = 'Phone Number is required';
    } else if (phoneNumber.replace(/\D/g, '').length < 8) {
      errors.phoneNumber = 'Please enter a valid phone number';
    }

    if (orderMode === 'cart' && cartItems.length === 0) {
      errors.items = 'Your cart is empty. Please select a product to order.';
    }

    if (orderMode === 'direct') {
      if (selectedProduct.productType === 'Shoe' && !SHOE_SIZES.includes(selectedShoeSize)) {
        errors.shoeSize = 'Please select a shoe size between 36 and 41';
      }
      if (directQuantity < 1) {
        errors.quantity = 'Quantity must be at least 1';
      }
    }

    if (deliveryMethod === 'waybill') {
      if (!destinationState) {
        errors.destinationState = 'Please select your destination state';
      }
      if (!destinationTown.trim()) {
        errors.destinationTown = 'Please provide destination town / city';
      }
      if (!deliveryAddressOrPark.trim()) {
        errors.deliveryAddressOrPark = 'Please provide full address or waybill park';
      }
      if (!nearestBusStop.trim()) {
        errors.nearestBusStop = 'Please provide nearest bus stop or landmark';
      }
    } else {
      if (!pickupDate) {
        errors.pickupDate = 'Please select your pickup date';
      }
      if (!pickupTime || !VALID_PICKUP_TIMES.includes(pickupTime)) {
        errors.pickupTime = 'Please select a pickup time between 6:30 AM and 5:00 PM';
      }
    }

    setValidationErrors(errors);
    const valid = Object.keys(errors).length === 0;
    setIsFormValidated(valid);
    return valid;
  };

  // Copy account number
  const handleCopyAccount = async () => {
    try {
      await navigator.clipboard.writeText(BUSINESS_CONFIG.payment.accountNumber);
      setCopiedAccount(true);
      setTimeout(() => setCopiedAccount(false), 2500);
    } catch {
      setCopiedAccount(false);
    }
  };

  // Send Order on WhatsApp
  const handleSendOrderWhatsApp = () => {
    const isValid = validateOrder();
    if (!isValid) {
      const errEl = document.querySelector('.form-error');
      errEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    const lines: string[] = [];
    lines.push('BEAUTY BEA COLLECTION — NEW ORDER');
    lines.push('');
    lines.push('CUSTOMER DETAILS');
    lines.push(`Full Name: ${fullName.trim()}`);
    lines.push(`Phone Number: ${phoneNumber.trim()}`);
    lines.push('');
    lines.push('ORDER DETAILS');

    if (isCart) {
      cartItems.forEach((item, idx) => {
        lines.push(`Product #${idx + 1}: ${item.product.name}`);
        lines.push(`Category: ${item.product.category}`);
        lines.push(`Colour: ${item.selectedColor.name}`);
        if (item.selectedSize) {
          lines.push(`Shoe Size: ${item.selectedSize}`);
        }
        lines.push(`Quantity: ${item.quantity}`);
        lines.push(`Quality/Grade: ${qualityGrade}`);
        lines.push(`Unit Price: ${formatNaira(item.product.price)}`);
        lines.push(`Item Subtotal: ${formatNaira(item.product.price * item.quantity)}`);
        lines.push('---');
      });
    } else {
      lines.push(`Product: ${selectedProduct.name}`);
      lines.push(`Category: ${selectedProduct.category}`);
      lines.push(`Colour: ${selectedColor.name}`);
      if (selectedProduct.productType === 'Shoe') {
        lines.push(`Shoe Size: ${selectedShoeSize}`);
      }
      lines.push(`Quantity: ${directQuantity}`);
      lines.push(`Quality/Grade: ${qualityGrade}`);
      lines.push(`Unit Price: ${formatNaira(selectedProduct.price)}`);
      lines.push(`Item Subtotal: ${formatNaira(selectedProduct.price * directQuantity)}`);
    }

    lines.push('');
    lines.push('DELIVERY METHOD');
    if (deliveryMethod === 'waybill') {
      lines.push('Method: Waybill Delivery');
      lines.push(`Destination State: ${destinationState}`);
      lines.push(`Destination Town: ${destinationTown.trim()}`);
      lines.push(`Full Address / Waybill Park: ${deliveryAddressOrPark.trim()}`);
      lines.push(`Nearest Bus Stop: ${nearestBusStop.trim()}`);
      lines.push(`Estimated Waybill Fee: ${formatNaira(waybillFee)}`);
    } else {
      lines.push('Method: Office Pickup');
      lines.push(`Pickup Date: ${pickupDate}`);
      lines.push(`Pickup Time: ${pickupTime} (Africa/Lagos)`);
      lines.push(`Office Address: ${BUSINESS_CONFIG.officeAddress}`);
      lines.push('Waybill Fee: ₦0');
    }

    lines.push('');
    lines.push('ORDER SUMMARY');
    lines.push(`Subtotal: ${formatNaira(itemsSubtotal)}`);
    lines.push(`Waybill Fee: ${formatNaira(waybillFee)}`);
    lines.push(`FINAL TOTAL: ${formatNaira(finalTotal)}`);

    if (additionalNotes.trim()) {
      lines.push('');
      lines.push(`Additional Notes: ${additionalNotes.trim()}`);
    }

    lines.push('');
    lines.push('PAYMENT DETAILS');
    lines.push(`Bank: ${BUSINESS_CONFIG.payment.bank}`);
    lines.push(`Account Name: ${BUSINESS_CONFIG.payment.accountName}`);
    lines.push(`Account Number: ${BUSINESS_CONFIG.payment.accountNumber}`);
    lines.push('');
    lines.push('Thank you for shopping with Beauty Bea Collection.');

    const encoded = encodeURIComponent(lines.join('\n'));
    window.open(
      `${BUSINESS_CONFIG.whatsappUrl}?text=${encoded}`,
      '_blank',
      'noopener,noreferrer'
    );
    setWhatsAppOpened(true);
  };

  return (
    <div className="space-y-10 sm:space-y-14 pb-28 md:pb-24">
      {/* 1. CONTACT HEADER & TOP SHOWCASE BANNER */}
      <section className="bg-gradient-to-r from-[#F8DDE8] via-[#FFF1F6] to-[#F8DDE8] border-b border-[#F0DCE5] py-8 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-center">
            <div className="md:col-span-7 space-y-2.5 text-center md:text-left">
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-[#29151F]">
                Contact Us
              </h1>
              <p className="text-sm sm:text-base text-[#5E4E58]">
                We&apos;d love to hear from you &mdash; place an order or reach our boutique team directly.
              </p>
            </div>

            <div className="md:col-span-5 flex justify-center md:justify-end">
              <div className="flex items-center gap-4 bg-white/75 backdrop-blur-md p-3 sm:p-4 rounded-3xl border border-white shadow-sm max-w-sm">
                <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0">
                  <OptimizedImage
                    src="/images/product-bag-01.png"
                    alt="Beauty Bea Handbag"
                    width={240}
                    height={240}
                    priority
                    className="w-full h-full object-contain"
                  />
                </div>
                <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0">
                  <OptimizedImage
                    src="/images/product-perfume-03.png"
                    alt="Amber Desire Perfume"
                    width={240}
                    height={240}
                    priority
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ORDER FORM & CONTACT CARDS */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Order Form (8 Columns) */}
          <div className="lg:col-span-8 bg-white/95 border border-[#F0DCE5] rounded-3xl p-5 sm:p-8 lg:p-10 shadow-sm space-y-7">
            <div className="space-y-1 pb-4 border-b border-[#F0DCE5]">
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#29151F]">
                Order Form
              </h2>
              <p className="text-xs sm:text-sm text-[#5E4E58]">
                Complete all required details, verify your order to view payment details, and send your order summary via WhatsApp.
              </p>
            </div>

            {/* A. Customer Details */}
            <div className="space-y-4">
              <h3 className="font-serif text-lg font-bold text-[#29151F]">
                Your Details
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={`${formId}-name`}
                    className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider mb-1.5"
                  >
                    Full Name <span className="text-[#A80050]">*</span>
                  </label>
                  <input
                    id={`${formId}-name`}
                    type="text"
                    value={fullName}
                    onChange={(e) => {
                      resetFormVerification();
                      setFullName(e.target.value);
                      if (validationErrors.fullName) setValidationErrors((prev) => ({ ...prev, fullName: '' }));
                    }}
                    placeholder="Enter your full name"
                    className={`w-full min-h-[44px] px-4 py-2.5 rounded-2xl border bg-[#FFF1F6]/40 text-base sm:text-sm text-[#29151F] focus:outline-none focus:ring-2 focus:ring-[#A80050] ${
                      validationErrors.fullName ? 'border-red-500 form-error' : 'border-[#F0DCE5]'
                    }`}
                  />
                  {validationErrors.fullName && (
                    <p className="text-xs text-red-600 mt-1">{validationErrors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor={`${formId}-phone`}
                    className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider mb-1.5"
                  >
                    Phone Number <span className="text-[#A80050]">*</span>
                  </label>
                  <input
                    id={`${formId}-phone`}
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => {
                      resetFormVerification();
                      setPhoneNumber(e.target.value);
                      if (validationErrors.phoneNumber) setValidationErrors((prev) => ({ ...prev, phoneNumber: '' }));
                    }}
                    placeholder="e.g. 08012345678"
                    className={`w-full min-h-[44px] px-4 py-2.5 rounded-2xl border bg-[#FFF1F6]/40 text-base sm:text-sm text-[#29151F] focus:outline-none focus:ring-2 focus:ring-[#A80050] ${
                      validationErrors.phoneNumber ? 'border-red-500 form-error' : 'border-[#F0DCE5]'
                    }`}
                  />
                  {validationErrors.phoneNumber && (
                    <p className="text-xs text-red-600 mt-1">{validationErrors.phoneNumber}</p>
                  )}
                </div>
              </div>
            </div>

            {/* B. Order Source (Cart vs Direct) */}
            <div className="space-y-4 pt-4 border-t border-[#F0DCE5]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <h3 className="font-serif text-lg font-bold text-[#29151F]">
                  Product Selection
                </h3>
                {cartItems.length > 0 && (
                  <div className="inline-flex p-1 bg-[#FFF1F6] border border-[#F0DCE5] rounded-xl text-xs font-semibold">
                    <button
                      type="button"
                      onClick={() => {
                        resetFormVerification();
                        setOrderMode('cart');
                      }}
                      className={`min-h-[36px] px-3 py-1.5 rounded-lg bb-transition cursor-pointer ${
                        orderMode === 'cart'
                          ? 'bg-white text-[#A80050] shadow-xs'
                          : 'text-[#5E4E58]'
                      }`}
                    >
                      From Cart ({cartItems.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        resetFormVerification();
                        setOrderMode('direct');
                      }}
                      className={`min-h-[36px] px-3 py-1.5 rounded-lg bb-transition cursor-pointer ${
                        orderMode === 'direct'
                          ? 'bg-white text-[#A80050] shadow-xs'
                          : 'text-[#5E4E58]'
                      }`}
                    >
                      Single Item Select
                    </button>
                  </div>
                )}
              </div>

              {/* Cart Items List in Order Form */}
              {isCart ? (
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 sm:p-4 bg-[#FFF1F6]/50 border border-[#F0DCE5] rounded-2xl flex flex-wrap sm:flex-nowrap items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-12 h-12 shrink-0 bg-white rounded-xl p-1 border border-[#F0DCE5]">
                          <OptimizedImage
                            src={item.product.image}
                            alt={item.product.name}
                            width={96}
                            height={96}
                            className="w-full h-full object-contain"
                          />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs sm:text-sm font-bold text-[#29151F] truncate">
                            {item.product.name}
                          </h4>
                          <div className="flex items-center gap-2 text-[11px] text-[#5E4E58]">
                            <span className="flex items-center gap-1">
                              <span
                                className="w-2.5 h-2.5 rounded-full inline-block border border-black/15"
                                style={{ backgroundColor: item.selectedColor.hex }}
                              />
                              <span>{item.selectedColor.name}</span>
                            </span>
                            {item.selectedSize && <span>&middot; Size {item.selectedSize}</span>}
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-2.5 ml-auto">
                        <div className="flex items-center border border-[#F0DCE5] rounded-lg bg-white">
                          <button
                            type="button"
                            onClick={() => {
                              resetFormVerification();
                              updateQuantity(item.id, -1);
                            }}
                            className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#5E4E58] hover:text-[#A80050] cursor-pointer"
                            aria-label={`Decrease ${item.product.name} quantity`}
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-2 text-xs font-bold font-mono">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              resetFormVerification();
                              updateQuantity(item.id, 1);
                            }}
                            className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#5E4E58] hover:text-[#A80050] cursor-pointer"
                            aria-label={`Increase ${item.product.name} quantity`}
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <span className="font-mono text-xs sm:text-sm font-bold text-[#A80050] tabular-nums">
                          {formatNaira(item.product.price * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            resetFormVerification();
                            removeFromCart(item.id);
                          }}
                          className="min-w-[36px] min-h-[36px] flex items-center justify-center text-[#5E4E58] hover:text-[#A80050] cursor-pointer"
                          aria-label={`Remove ${item.product.name} from order`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                /* Direct Product Selection Dropdowns & Swatches */
                <div className="space-y-4 p-4 sm:p-5 bg-[#FFF1F6]/50 border border-[#F0DCE5] rounded-2xl">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={`${formId}-type`}
                        className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider mb-1.5"
                      >
                        Product Type <span className="text-[#A80050]">*</span>
                      </label>
                      <select
                        id={`${formId}-type`}
                        value={selectedProductType}
                        onChange={(e) => handleProductTypeChange(e.target.value as ProductType)}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#F0DCE5] bg-white text-base sm:text-sm text-[#29151F] focus:outline-none focus:ring-2 focus:ring-[#A80050]"
                      >
                        <option value="Bag">Bags</option>
                        <option value="Shoe">Shoes</option>
                        <option value="Jewelry">Jewelry</option>
                        <option value="Perfume">Perfumes</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor={`${formId}-product`}
                        className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider mb-1.5"
                      >
                        Product Name <span className="text-[#A80050]">*</span>
                      </label>
                      <select
                        id={`${formId}-product`}
                        value={selectedProduct.id}
                        onChange={(e) => handleProductChange(e.target.value)}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#F0DCE5] bg-white text-base sm:text-sm text-[#29151F] focus:outline-none focus:ring-2 focus:ring-[#A80050]"
                      >
                        {productsForType.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.name} — {formatNaira(p.price)}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Visual Colour Swatches */}
                  <div className="space-y-2">
                    <span className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider">
                      Colour: <span className="text-[#A80050]">{selectedColor.name}</span>
                    </span>
                    <div className="flex items-center flex-wrap gap-2.5" role="radiogroup" aria-label="Product Colour">
                      {selectedProduct.colors.map((color) => {
                        const isSelected = selectedColor.name === color.name;
                        const lightBg = ['White', 'Clear', 'Gold', 'Silver', 'Nude', 'Pink'].includes(color.name);
                        return (
                          <button
                            key={color.name}
                            type="button"
                            role="radio"
                            aria-checked={isSelected}
                            onClick={() => {
                              resetFormVerification();
                              setSelectedColor(color);
                            }}
                            className={`w-8 h-8 rounded-full bb-transition relative flex items-center justify-center cursor-pointer ${
                              isSelected
                                ? 'ring-2 ring-offset-2 ring-[#A80050] scale-110 shadow-sm'
                                : 'hover:scale-105 border border-black/15'
                            }`}
                            style={{ backgroundColor: color.hex }}
                            title={color.name}
                            aria-label={`Select ${color.name}`}
                          >
                            {isSelected && (
                              <Check className={`w-3.5 h-3.5 ${lightBg ? 'text-black' : 'text-white'}`} />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Shoe Size Field (Conditional: strictly shown ONLY for Shoes!) */}
                  {selectedProduct.productType === 'Shoe' && (
                    <div className="space-y-2">
                      <span className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider">
                        Shoe Size (EU): <span className="text-[#A80050]">{selectedShoeSize}</span>
                      </span>
                      <div className="grid grid-cols-6 gap-2" role="group" aria-label="Shoe size selection">
                        {SHOE_SIZES.map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            aria-pressed={selectedShoeSize === sz}
                            onClick={() => {
                              resetFormVerification();
                              setSelectedShoeSize(sz);
                            }}
                            className={`min-h-[42px] py-2 text-xs font-mono font-bold rounded-xl border bb-transition cursor-pointer ${
                              selectedShoeSize === sz
                                ? 'bg-[#A80050] text-white border-[#A80050]'
                                : 'bg-white text-[#29151F] border-[#F0DCE5] hover:border-[#A80050]'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                      {validationErrors.shoeSize && (
                        <p className="text-xs text-red-600">{validationErrors.shoeSize}</p>
                      )}
                    </div>
                  )}

                  {/* Quantity */}
                  <div>
                    <label className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider mb-1.5">
                      Quantity
                    </label>
                    <div className="inline-flex items-center border border-[#F0DCE5] rounded-xl bg-white overflow-hidden">
                      <button
                        type="button"
                        onClick={() => {
                          resetFormVerification();
                          setDirectQuantity((q) => Math.max(1, q - 1));
                        }}
                        className="min-w-[44px] min-h-[42px] flex items-center justify-center text-[#5E4E58] hover:text-[#A80050] cursor-pointer"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="px-4 text-sm font-bold font-mono">
                        {directQuantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          resetFormVerification();
                          setDirectQuantity((q) => q + 1);
                        }}
                        className="min-w-[44px] min-h-[42px] flex items-center justify-center text-[#5E4E58] hover:text-[#A80050] cursor-pointer"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Quality / Grade selector (applies to both Cart and Direct orders) */}
              <div>
                <label
                  htmlFor={`${formId}-grade`}
                  className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider mb-1.5"
                >
                  Quality / Grade
                </label>
                <select
                  id={`${formId}-grade`}
                  value={qualityGrade}
                  onChange={(e) => {
                    resetFormVerification();
                    setQualityGrade(e.target.value as QualityGrade);
                  }}
                  className="w-full sm:max-w-xs min-h-[44px] px-4 py-2.5 rounded-xl border border-[#F0DCE5] bg-white text-base sm:text-sm text-[#29151F] focus:outline-none focus:ring-2 focus:ring-[#A80050]"
                >
                  <option value="Standard">Standard Boutique Grade</option>
                  <option value="Premium">Premium Signature Grade</option>
                </select>
              </div>
            </div>

            {/* C. Delivery Method */}
            <div className="space-y-4 pt-4 border-t border-[#F0DCE5]">
              <div>
                <h3 className="font-serif text-lg font-bold text-[#29151F]">
                  Delivery Method <span className="text-[#A80050]">*</span>
                </h3>
                <p className="text-xs text-[#5E4E58]">
                  Choose waybill delivery anywhere in Nigeria or schedule an office pickup.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <button
                  type="button"
                  aria-pressed={deliveryMethod === 'waybill'}
                  onClick={() => {
                    resetFormVerification();
                    setDeliveryMethod('waybill');
                  }}
                  className={`p-4 rounded-2xl border text-left bb-transition cursor-pointer flex items-start gap-3 min-h-[72px] ${
                    deliveryMethod === 'waybill'
                      ? 'border-[#A80050] bg-[#FFF1F6] ring-1 ring-[#A80050]'
                      : 'border-[#F0DCE5] bg-white hover:border-[#A80050]/50'
                  }`}
                >
                  <div
                    className={`p-2 rounded-xl shrink-0 ${
                      deliveryMethod === 'waybill' ? 'bg-[#A80050] text-white' : 'bg-[#FFF1F6] text-[#5E4E58]'
                    }`}
                  >
                    <Truck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#29151F]">Waybill Delivery</h4>
                    <p className="text-xs text-[#5E4E58] mt-0.5">
                      Estimated interstate or local park delivery.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  aria-pressed={deliveryMethod === 'pickup'}
                  onClick={() => {
                    resetFormVerification();
                    setDeliveryMethod('pickup');
                  }}
                  className={`p-4 rounded-2xl border text-left bb-transition cursor-pointer flex items-start gap-3 min-h-[72px] ${
                    deliveryMethod === 'pickup'
                      ? 'border-[#A80050] bg-[#FFF1F6] ring-1 ring-[#A80050]'
                      : 'border-[#F0DCE5] bg-white hover:border-[#A80050]/50'
                  }`}
                >
                  <div
                    className={`p-2 rounded-xl shrink-0 ${
                      deliveryMethod === 'pickup' ? 'bg-[#A80050] text-white' : 'bg-[#FFF1F6] text-[#5E4E58]'
                    }`}
                  >
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#29151F]">I Will Pick Up</h4>
                    <p className="text-xs text-[#5E4E58] mt-0.5">
                      Collect in person at our boutique office (&#8358;0 fee).
                    </p>
                  </div>
                </button>
              </div>

              {deliveryMethod === 'waybill' ? (
                <div className="p-4 sm:p-5 bg-[#FFF1F6]/50 border border-[#F0DCE5] rounded-2xl space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={`${formId}-state`}
                        className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider mb-1.5"
                      >
                        Destination State <span className="text-[#A80050]">*</span>
                      </label>
                      <select
                        id={`${formId}-state`}
                        value={destinationState}
                        onChange={(e) => {
                          resetFormVerification();
                          setDestinationState(e.target.value);
                        }}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#F0DCE5] bg-white text-base sm:text-sm text-[#29151F] focus:outline-none focus:ring-2 focus:ring-[#A80050]"
                      >
                        {NIGERIAN_STATES.map((st) => (
                          <option key={st} value={st}>
                            {st} — {formatNaira(STATE_WAYBILL_RATES[st] ?? 2000)}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor={`${formId}-town`}
                        className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider mb-1.5"
                      >
                        Destination Town / City <span className="text-[#A80050]">*</span>
                      </label>
                      <input
                        id={`${formId}-town`}
                        type="text"
                        value={destinationTown}
                        onChange={(e) => {
                          resetFormVerification();
                          setDestinationTown(e.target.value);
                          if (validationErrors.destinationTown) setValidationErrors((prev) => ({ ...prev, destinationTown: '' }));
                        }}
                        placeholder="e.g. Ikeja, Lekki, or Onitsha"
                        className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl border bg-white text-base sm:text-sm text-[#29151F] focus:outline-none focus:ring-2 focus:ring-[#A80050] ${
                          validationErrors.destinationTown ? 'border-red-500 form-error' : 'border-[#F0DCE5]'
                        }`}
                      />
                      {validationErrors.destinationTown && (
                        <p className="text-xs text-red-600 mt-1">{validationErrors.destinationTown}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-addr`}
                      className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider mb-1.5"
                    >
                      Full Address or Waybill Park <span className="text-[#A80050]">*</span>
                    </label>
                    <input
                      id={`${formId}-addr`}
                      type="text"
                      value={deliveryAddressOrPark}
                      onChange={(e) => {
                        resetFormVerification();
                        setDeliveryAddressOrPark(e.target.value);
                        if (validationErrors.deliveryAddressOrPark) setValidationErrors((prev) => ({ ...prev, deliveryAddressOrPark: '' }));
                      }}
                      placeholder="e.g. 24 Admiralty Way, or Peace Mass Transit Park"
                      className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl border bg-white text-base sm:text-sm text-[#29151F] focus:outline-none focus:ring-2 focus:ring-[#A80050] ${
                        validationErrors.deliveryAddressOrPark ? 'border-red-500 form-error' : 'border-[#F0DCE5]'
                      }`}
                    />
                    {validationErrors.deliveryAddressOrPark && (
                      <p className="text-xs text-red-600 mt-1">{validationErrors.deliveryAddressOrPark}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor={`${formId}-busStop`}
                      className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider mb-1.5"
                    >
                      Nearest Bus Stop <span className="text-[#A80050]">*</span>
                    </label>
                    <input
                      id={`${formId}-busStop`}
                      type="text"
                      value={nearestBusStop}
                      onChange={(e) => {
                        resetFormVerification();
                        setNearestBusStop(e.target.value);
                        if (validationErrors.nearestBusStop) setValidationErrors((prev) => ({ ...prev, nearestBusStop: '' }));
                      }}
                      placeholder="e.g. First Gate / Jubilee Bridge"
                      className={`w-full min-h-[44px] px-4 py-2.5 rounded-xl border bg-white text-base sm:text-sm text-[#29151F] focus:outline-none focus:ring-2 focus:ring-[#A80050] ${
                        validationErrors.nearestBusStop ? 'border-red-500 form-error' : 'border-[#F0DCE5]'
                      }`}
                    />
                    {validationErrors.nearestBusStop && (
                      <p className="text-xs text-red-600 mt-1">{validationErrors.nearestBusStop}</p>
                    )}
                  </div>

                  <div className="p-3 bg-white rounded-xl border border-[#F0DCE5] space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-[#5E4E58]">
                        Estimated Waybill Rate ({destinationState}):
                      </span>
                      <span className="font-mono text-sm font-bold text-[#A80050]">
                        {formatNaira(waybillFee)}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#786873]">
                      State waybill fees shown are configurable estimates and not guaranteed third-party courier quotes.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-4 sm:p-5 bg-[#FFF1F6]/50 border border-[#F0DCE5] rounded-2xl space-y-4">
                  <div className="space-y-1">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#A80050]">
                      When do you intend to come?
                    </h4>
                    <p className="text-xs text-[#5E4E58]">
                      Pickup times are restricted to business hours: 6:30 AM &ndash; 5:00 PM (Africa/Lagos).
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor={`${formId}-pickupDate`}
                        className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider mb-1.5"
                      >
                        Pickup Date <span className="text-[#A80050]">*</span>
                      </label>
                      <input
                        id={`${formId}-pickupDate`}
                        type="date"
                        min={todayStr}
                        value={pickupDate}
                        onChange={(e) => {
                          resetFormVerification();
                          setPickupDate(e.target.value);
                        }}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#F0DCE5] bg-white text-base sm:text-sm text-[#29151F] focus:outline-none focus:ring-2 focus:ring-[#A80050]"
                      />
                      {validationErrors.pickupDate && (
                        <p className="text-xs text-red-600 mt-1">{validationErrors.pickupDate}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor={`${formId}-pickupTime`}
                        className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider mb-1.5"
                      >
                        Pickup Time <span className="text-[#A80050]">*</span>
                      </label>
                      <select
                        id={`${formId}-pickupTime`}
                        value={pickupTime}
                        onChange={(e) => {
                          resetFormVerification();
                          setPickupTime(e.target.value);
                        }}
                        className="w-full min-h-[44px] px-4 py-2.5 rounded-xl border border-[#F0DCE5] bg-white text-base sm:text-sm text-[#29151F] focus:outline-none focus:ring-2 focus:ring-[#A80050]"
                      >
                        {VALID_PICKUP_TIMES.map((t) => (
                          <option key={t} value={t}>
                            {t} (Africa/Lagos)
                          </option>
                        ))}
                      </select>
                      {validationErrors.pickupTime && (
                        <p className="text-xs text-red-600 mt-1">{validationErrors.pickupTime}</p>
                      )}
                    </div>
                  </div>

                  <div className="p-3.5 bg-white rounded-xl border border-[#F0DCE5] space-y-1.5 text-xs text-[#5E4E58]">
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#A80050] shrink-0 mt-0.5" />
                      <span>
                        Office Address: <strong className="text-[#29151F]">{BUSINESS_CONFIG.officeAddress}</strong>
                      </span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Clock className="w-4 h-4 text-[#A80050] shrink-0 mt-0.5" />
                      <span>
                        Opening Hours: <strong className="text-[#29151F]">{BUSINESS_CONFIG.hours.display} (Africa/Lagos)</strong>
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* D. Additional Notes */}
            <div className="space-y-1.5 pt-4 border-t border-[#F0DCE5]">
              <label
                htmlFor={`${formId}-notes`}
                className="block text-xs font-semibold text-[#29151F] uppercase tracking-wider"
              >
                Additional Notes
              </label>
              <textarea
                id={`${formId}-notes`}
                rows={2}
                value={additionalNotes}
                onChange={(e) => {
                  resetFormVerification();
                  setAdditionalNotes(e.target.value);
                }}
                placeholder="Preferred transport park, gift packaging request, or special delivery notes..."
                className="w-full px-4 py-2.5 rounded-xl border border-[#F0DCE5] bg-[#FFF1F6]/40 text-base sm:text-sm text-[#29151F] focus:outline-none focus:ring-2 focus:ring-[#A80050]"
              />
            </div>
          </div>

          {/* Right Column: Order Summary, Payment Reveal & WhatsApp Trigger */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white/95 border border-[#F0DCE5] rounded-3xl p-5 sm:p-6 shadow-sm space-y-5">
              <h3 className="font-serif text-xl font-bold text-[#29151F] pb-3 border-b border-[#F0DCE5]">
                Order Summary
              </h3>

              {/* Items Preview */}
              {isCart ? (
                <div className="space-y-3 max-h-56 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="w-12 h-12 shrink-0 bg-[#FFF1F6] rounded-xl p-1 border border-[#F0DCE5]">
                        <OptimizedImage
                          src={item.product.image}
                          alt={item.product.name}
                          width={96}
                          height={96}
                          className="w-full h-full object-contain"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-[#29151F] truncate">
                          {item.product.name}
                        </h4>
                        <span className="text-[11px] text-[#5E4E58]">
                          {item.selectedColor.name}
                          {item.selectedSize ? ` · Sz ${item.selectedSize}` : ''} &middot; Qty: {item.quantity}
                        </span>
                      </div>
                      <span className="font-mono text-xs font-bold text-[#29151F] tabular-nums">
                        {formatNaira(item.product.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex items-center gap-3 p-3 bg-[#FFF1F6]/50 rounded-2xl border border-[#F0DCE5]">
                  <div className="w-14 h-14 shrink-0 bg-white rounded-xl p-1 border border-[#F0DCE5]">
                    <OptimizedImage
                      src={selectedProduct.image}
                      alt={selectedProduct.name}
                      width={112}
                      height={112}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-bold text-[#29151F] truncate">
                      {selectedProduct.name}
                    </h4>
                    <span className="text-[11px] text-[#5E4E58]">
                      {selectedColor.name}
                      {selectedProduct.productType === 'Shoe' ? ` · Sz ${selectedShoeSize}` : ''} &middot; Qty: {directQuantity}
                    </span>
                    <p className="font-mono text-xs font-bold text-[#A80050] mt-0.5 tabular-nums">
                      {formatNaira(selectedProduct.price * directQuantity)}
                    </p>
                  </div>
                </div>
              )}

              {/* Fee Calculations */}
              <div className="space-y-2 pt-3 border-t border-[#F0DCE5] text-xs">
                <div className="flex items-center justify-between text-[#5E4E58]">
                  <span>Items Subtotal:</span>
                  <span className="font-mono font-bold text-[#29151F] tabular-nums">
                    {formatNaira(itemsSubtotal)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-[#5E4E58]">
                  <span>Waybill Fee:</span>
                  <span className="font-mono font-bold text-[#29151F] tabular-nums">
                    {waybillFee === 0 ? '₦0 (Pickup)' : formatNaira(waybillFee)}
                  </span>
                </div>

                <div className="pt-2 border-t border-[#F0DCE5] flex items-center justify-between text-base font-bold text-[#29151F]">
                  <span>Total:</span>
                  <span className="font-mono text-lg text-[#A80050] tabular-nums">
                    {formatNaira(finalTotal)}
                  </span>
                </div>
              </div>

              {/* Verify Form & Reveal Payment Details */}
              <button
                type="button"
                onClick={validateOrder}
                className="w-full min-h-[44px] py-3 px-4 bg-white hover:bg-[#FFF1F6] active:scale-95 text-[#A80050] border-2 border-[#A80050] text-xs font-bold tracking-wider uppercase rounded-full bb-transition cursor-pointer flex items-center justify-center gap-2"
              >
                <Check className="w-4 h-4" />
                <span>Verify Order &amp; Show Payment Details</span>
              </button>

              {/* Confidential Payment Details — ONLY REVEALED AFTER FULL VALIDATION */}
              {isFormValidated && (
                <div className="p-4 bg-[#29151F] text-white rounded-2xl space-y-3" role="region" aria-label="Payment Details">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#F8DDE8]">
                      Payment Details
                    </span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-mono">
                      Order Validated
                    </span>
                  </div>

                  {BUSINESS_CONFIG.payment.isPlaceholder && (
                    <div className="p-2.5 bg-amber-500/15 border border-amber-500/30 rounded-xl text-[11px] text-amber-200 flex items-start gap-2">
                      <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                      <span>
                        Business Owner Note: Replace the account number placeholder in business config with your active PalmPay account before live payments.
                      </span>
                    </div>
                  )}

                  <div className="space-y-1.5 text-xs font-mono">
                    <div className="flex justify-between text-[#D3C4CD]">
                      <span>Bank:</span>
                      <strong className="text-white">{BUSINESS_CONFIG.payment.bank}</strong>
                    </div>
                    <div className="flex justify-between text-[#D3C4CD]">
                      <span>Account Name:</span>
                      <strong className="text-white">{BUSINESS_CONFIG.payment.accountName}</strong>
                    </div>
                    <div className="pt-2 border-t border-white/15 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <span className="block text-[10px] text-[#D3C4CD]">Account Number</span>
                        <span className="text-xs sm:text-sm font-bold text-[#F8DDE8] break-words">
                          {BUSINESS_CONFIG.payment.accountNumber}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyAccount}
                        className="min-h-[36px] shrink-0 px-3 py-1.5 bg-white/15 hover:bg-[#A80050] text-white text-[11px] font-sans font-semibold rounded-lg bb-transition flex items-center gap-1 cursor-pointer"
                      >
                        {copiedAccount ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-300" />
                            <span className="text-emerald-300">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy Account Number</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Main "Send Order on WhatsApp" Button */}
              <button
                type="button"
                onClick={handleSendOrderWhatsApp}
                className="w-full min-h-[48px] py-3.5 px-4 bg-[#A80050] hover:bg-[#8B0042] active:scale-95 text-white text-xs sm:text-sm font-bold tracking-wider uppercase rounded-full bb-transition shadow-md hover:shadow-lg flex items-center justify-center gap-2.5 cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Send Order on WhatsApp</span>
              </button>

              {whatsAppOpened ? (
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-900 space-y-1">
                  <div className="flex items-center gap-1.5 font-bold">
                    <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    <span>WhatsApp opened with your order summary</span>
                  </div>
                  <p>
                    Please review the pre-filled message and tap <strong>Send</strong> inside WhatsApp to complete sending your order to Beauty Bea Collection.
                  </p>
                </div>
              ) : (
                <p className="text-[11px] text-[#5E4E58] text-center">
                  Clicking will prepare your full order summary in WhatsApp so you can send it directly to us.
                </p>
              )}
            </div>

            {/* Direct Contact Cards */}
            <div className="space-y-3">
              <div className="p-4 bg-white/95 border border-[#F0DCE5] rounded-2xl flex items-center gap-3.5 shadow-xs">
                <div className="w-10 h-10 rounded-full bg-[#F8DDE8] flex items-center justify-center text-[#A80050] shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E4E58]">WhatsApp &amp; Phone</span>
                  <p className="text-xs sm:text-sm font-bold text-[#29151F]">
                    <a
                      href={BUSINESS_CONFIG.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#A80050]"
                    >
                      {BUSINESS_CONFIG.whatsappNumber}
                    </a>
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white/95 border border-[#F0DCE5] rounded-2xl flex items-center gap-3.5 shadow-xs">
                <div className="w-10 h-10 rounded-full bg-[#F8DDE8] flex items-center justify-center text-[#A80050] shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E4E58]">Email Us</span>
                  <p className="text-xs sm:text-sm font-bold text-[#29151F] truncate">
                    <a href={`mailto:${BUSINESS_CONFIG.email}`} className="hover:text-[#A80050]">
                      {BUSINESS_CONFIG.email}
                    </a>
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white/95 border border-[#F0DCE5] rounded-2xl flex items-center gap-3.5 shadow-xs">
                <div className="w-10 h-10 rounded-full bg-[#F8DDE8] flex items-center justify-center text-[#A80050] shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E4E58]">Office Location</span>
                  <p className="text-xs sm:text-sm font-bold text-[#29151F]">
                    {BUSINESS_CONFIG.officeAddress} ({BUSINESS_CONFIG.country})
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white/95 border border-[#F0DCE5] rounded-2xl flex items-center gap-3.5 shadow-xs">
                <div className="w-10 h-10 rounded-full bg-[#F8DDE8] flex items-center justify-center text-[#A80050] shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#5E4E58]">Opening Hours</span>
                  <p className="text-xs sm:text-sm font-bold text-[#29151F]">
                    {BUSINESS_CONFIG.hours.display} (Africa/Lagos)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
