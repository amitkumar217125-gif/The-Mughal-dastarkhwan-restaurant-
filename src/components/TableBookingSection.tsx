import React, { useState, useRef, useEffect } from 'react';
import { Calendar, Clock, Users, Phone, User, MessageSquare, CheckCircle2, RotateCcw, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const DAYS_SHORT = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

// Helper date functions
const getTodayString = () => {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const formatDisplayDate = (dateStr: string) => {
  if (!dateStr) return '';
  try {
    const [y, m, d] = dateStr.split('-').map(Number);
    if (!y || !m || !d) return dateStr;
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return dateStr;
  }
};

export const TableBookingSection: React.FC = () => {
  const todayStr = getTodayString();

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    date: todayStr,
    time: '19:30',
    guests: '2',
    specialRequest: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedRequest, setSubmittedRequest] = useState<typeof formData | null>(null);

  // Calendar Picker state
  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  const initialDate = formData.date ? new Date(formData.date) : new Date();
  const [viewYear, setViewYear] = useState(initialDate.getFullYear() || new Date().getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth() || new Date().getMonth());

  // Close calendar on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target as Node)) {
        setIsCalendarOpen(false);
      }
    };
    if (isCalendarOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isCalendarOpen]);

  // When calendar opens, sync view with currently selected date
  const handleOpenCalendar = () => {
    if (formData.date) {
      const [y, m] = formData.date.split('-').map(Number);
      if (y && m) {
        setViewYear(y);
        setViewMonth(m - 1);
      }
    }
    setIsCalendarOpen((prev) => !prev);
  };

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleSelectDay = (day: number) => {
    const mStr = String(viewMonth + 1).padStart(2, '0');
    const dStr = String(day).padStart(2, '0');
    const fullDate = `${viewYear}-${mStr}-${dStr}`;
    setFormData((prev) => ({ ...prev, date: fullDate }));
    if (errors.date) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated.date;
        return updated;
      });
    }
    setIsCalendarOpen(false);
  };

  // Calendar calculations
  const daysInCurrentMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();

  // Generate Year options (current year - 1 to current year + 4)
  const currentSystemYear = new Date().getFullYear();
  const yearOptions = [
    currentSystemYear - 1,
    currentSystemYear,
    currentSystemYear + 1,
    currentSystemYear + 2,
    currentSystemYear + 3,
  ];

  const validate = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Please provide your full name.';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters.';
    }

    const digitsOnly = formData.phone.replace(/[^0-9]/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please provide a contact phone number.';
    } else if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      newErrors.phone = 'Please enter a valid phone number (7 to 15 digits).';
    }

    if (!formData.date) {
      newErrors.date = 'Please select a preferred dining date.';
    }

    if (!formData.time) {
      newErrors.time = 'Please select a preferred dining time.';
    }

    const guestNum = parseInt(formData.guests, 10);
    if (!guestNum || guestNum < 1 || guestNum > 30) {
      newErrors.guests = 'Guests must be between 1 and 30.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setSubmittedRequest({ ...formData });
    }
  };

  const handleReset = () => {
    setSubmittedRequest(null);
    setFormData({
      name: '',
      phone: '',
      date: getTodayString(),
      time: '19:30',
      guests: '2',
      specialRequest: '',
    });
    setErrors({});
  };

  return (
    <section id="booking" className="py-16 sm:py-24 bg-stone-50 dark:bg-[#121815] transition-colors duration-200 w-full max-w-full overflow-x-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <p className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C59B27]">
            Dine In Kaiserbagh
          </p>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D3824] dark:text-[#F3F7F5]">
            Table Booking Request
          </h2>
          <div className="w-16 h-0.5 bg-[#C59B27] mx-auto mt-4" />
          <p className="text-sm sm:text-base text-stone-600 dark:text-stone-300 max-w-xl mx-auto pt-2">
            Reserve your table at The Mughal’s Dastarkhwan, Kaiserbagh. Experience authentic royal Awadhi hospitality, melt-in-mouth Galawati kebabs, and timeless Lucknowi dining.
          </p>
        </div>

        {/* Booking Card */}
        <div className="bg-white dark:bg-[#151C18] rounded-2xl shadow-lg border border-stone-200/80 dark:border-stone-800 p-6 sm:p-10 w-full">
          
          {submittedRequest ? (
            /* Submission Status: Thank You Message */
            <div className="space-y-6 text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-9 h-9" />
              </div>

              <div className="space-y-2">
                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#0D3824] dark:text-[#E8D092]">
                  Thank You for Your Booking!
                </h3>
                <p className="text-sm font-medium text-stone-700 dark:text-stone-300">
                  We look forward to welcoming you at The Mughal’s Dastarkhwan.
                </p>
              </div>

              {/* Submitted Details Review */}
              <div className="max-w-md mx-auto p-4 rounded-xl bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 text-left text-xs space-y-2 text-stone-700 dark:text-stone-300">
                <div className="flex justify-between border-b border-stone-200/60 dark:border-stone-800/80 pb-1.5">
                  <span className="text-stone-400">Guest Name:</span>
                  <span className="font-semibold text-stone-900 dark:text-white">{submittedRequest.name}</span>
                </div>
                <div className="flex justify-between border-b border-stone-200/60 dark:border-stone-800/80 pb-1.5">
                  <span className="text-stone-400">Contact Number:</span>
                  <span className="font-semibold text-stone-900 dark:text-white">{submittedRequest.phone}</span>
                </div>
                <div className="flex justify-between border-b border-stone-200/60 dark:border-stone-800/80 pb-1.5">
                  <span className="text-stone-400">Date & Reserved Time:</span>
                  <span className="font-semibold text-stone-900 dark:text-white">{formatDisplayDate(submittedRequest.date)} at {submittedRequest.time}</span>
                </div>
                <div className="flex justify-between border-b border-stone-200/60 dark:border-stone-800/80 pb-1.5">
                  <span className="text-stone-400">Number of Guests:</span>
                  <span className="font-semibold text-stone-900 dark:text-white">{submittedRequest.guests} {parseInt(submittedRequest.guests, 10) === 1 ? 'person' : 'persons'}</span>
                </div>
                {submittedRequest.specialRequest && (
                  <div className="flex justify-between pt-1">
                    <span className="text-stone-400">Notes / Preferences:</span>
                    <span className="font-semibold italic text-stone-900 dark:text-white truncate max-w-[200px]">{submittedRequest.specialRequest}</span>
                  </div>
                )}
              </div>

              {/* Confirmation Banner */}
              <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/25 border border-emerald-200/70 dark:border-emerald-800/40 text-left flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div className="text-xs text-emerald-950 dark:text-emerald-200 space-y-1">
                  <p className="font-semibold text-emerald-900 dark:text-emerald-300">
                    Reservation Request Registered Successfully
                  </p>
                  <p className="leading-relaxed">
                    Thank you, {submittedRequest.name}! Your dastarkhwan is being reserved. Our staff in Kaiserbagh is prepared to offer you our finest Lucknowi hospitality and culinary delicacies.
                  </p>
                  <p className="pt-1 text-[11px] text-emerald-800 dark:text-emerald-300/80">
                    If you require directions or wish to update your party size, feel free to call our desk directly at {RESTAURANT_INFO.listedPhone}.
                  </p>
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={RESTAURANT_INFO.phoneTel}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-[#0D3824] hover:bg-[#072417] dark:bg-[#C59B27] dark:hover:bg-[#B38A1E] dark:text-[#0E1310] transition-colors shadow-sm"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Restaurant: 0522 4044777</span>
                </a>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-700 hover:bg-stone-50 dark:hover:bg-stone-800 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Book Another Table</span>
                </button>
              </div>
            </div>
          ) : (
            /* Interactive Booking Form */
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label htmlFor="customer-name" className="text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-[#C59B27]" />
                    <span>Customer Name *</span>
                  </label>
                  <input
                    id="customer-name"
                    type="text"
                    value={formData.name}
                    onChange={(e) => {
                      setFormData({ ...formData, name: e.target.value });
                      if (errors.name) {
                        setErrors((prev) => {
                          const updated = { ...prev };
                          delete updated.name;
                          return updated;
                        });
                      }
                    }}
                    placeholder="e.g. Aman Kumar"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-white dark:bg-stone-900 text-stone-900 dark:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#C59B27] ${
                      errors.name
                        ? 'border-red-500'
                        : 'border-stone-200 dark:border-stone-700'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500 font-medium">{errors.name}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label htmlFor="customer-phone" className="text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-[#C59B27]" />
                    <span>Phone Number *</span>
                  </label>
                  <input
                    id="customer-phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => {
                      setFormData({ ...formData, phone: e.target.value });
                      if (errors.phone) {
                        setErrors((prev) => {
                          const updated = { ...prev };
                          delete updated.phone;
                          return updated;
                        });
                      }
                    }}
                    placeholder="e.g. +91 9876543210"
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-white dark:bg-stone-900 text-stone-900 dark:text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#C59B27] ${
                      errors.phone
                        ? 'border-red-500'
                        : 'border-stone-200 dark:border-stone-700'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-500 font-medium">{errors.phone}</p>
                  )}
                </div>

                {/* Preferred Date with Full Interactive Calendar Picker (Day, Month, Year) */}
                <div className="space-y-1.5 relative" ref={calendarRef}>
                  <label htmlFor="preferred-date-display" className="text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-[#C59B27]" />
                    <span>Preferred Date (Click to choose Date, Month, Year) *</span>
                  </label>
                  
                  {/* Clickable Date Display Input */}
                  <div 
                    onClick={handleOpenCalendar}
                    className={`w-full px-4 py-2.5 rounded-xl border text-sm bg-white dark:bg-stone-900 text-stone-900 dark:text-white flex items-center justify-between cursor-pointer transition-colors hover:border-[#C59B27] focus-within:ring-2 focus-within:ring-[#C59B27] ${
                      errors.date
                        ? 'border-red-500'
                        : isCalendarOpen
                        ? 'border-[#C59B27] ring-2 ring-[#C59B27]/30'
                        : 'border-stone-200 dark:border-stone-700'
                    }`}
                  >
                    <span className={formData.date ? 'font-semibold text-[#580F1E] dark:text-[#E8D092]' : 'text-stone-400'}>
                      {formData.date ? formatDisplayDate(formData.date) : 'Choose Date...'}
                    </span>
                    <div className="p-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-[#C59B27]">
                      <Calendar className="w-4 h-4" />
                    </div>
                  </div>

                  {errors.date && (
                    <p className="text-xs text-red-500 font-medium">{errors.date}</p>
                  )}

                  {/* Interactive Calendar Dropdown Modal */}
                  {isCalendarOpen && (
                    <div className="absolute top-full left-0 mt-2 z-50 w-full sm:w-80 bg-white dark:bg-[#1A050B] rounded-2xl shadow-2xl border-2 border-[#580F1E]/20 dark:border-[#D4AF37]/40 p-4 animate-in fade-in zoom-in-95 duration-150">
                      
                      {/* Calendar Header: Month, Year Selectors & Navigation Arrows */}
                      <div className="flex items-center justify-between gap-1 pb-3 mb-3 border-b border-stone-200 dark:border-stone-800">
                        <button
                          type="button"
                          onClick={handlePrevMonth}
                          className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-200 transition-colors cursor-pointer"
                          title="Previous Month"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>

                        <div className="flex items-center gap-1.5">
                          {/* Month Selector Dropdown */}
                          <select
                            value={viewMonth}
                            onChange={(e) => setViewMonth(Number(e.target.value))}
                            className="text-xs font-bold text-[#580F1E] dark:text-[#E8D092] bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-lg px-2 py-1 focus:outline-none cursor-pointer"
                          >
                            {MONTH_NAMES.map((mName, idx) => (
                              <option key={mName} value={idx}>
                                {mName}
                              </option>
                            ))}
                          </select>

                          {/* Year Selector Dropdown */}
                          <select
                            value={viewYear}
                            onChange={(e) => setViewYear(Number(e.target.value))}
                            className="text-xs font-bold text-[#580F1E] dark:text-[#E8D092] bg-stone-100 dark:bg-stone-900 border border-stone-200 dark:border-stone-700 rounded-lg px-2 py-1 focus:outline-none cursor-pointer"
                          >
                            {yearOptions.map((yr) => (
                              <option key={yr} value={yr}>
                                {yr}
                              </option>
                            ))}
                          </select>
                        </div>

                        <button
                          type="button"
                          onClick={handleNextMonth}
                          className="p-1.5 rounded-lg hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-200 transition-colors cursor-pointer"
                          title="Next Month"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Day of Week Labels */}
                      <div className="grid grid-cols-7 gap-1 text-center mb-1">
                        {DAYS_SHORT.map((dayLabel) => (
                          <span key={dayLabel} className="text-[11px] font-semibold text-stone-400 dark:text-stone-500 py-0.5">
                            {dayLabel}
                          </span>
                        ))}
                      </div>

                      {/* Days Grid */}
                      <div className="grid grid-cols-7 gap-1 text-center">
                        {/* Empty leading cells for proper day of week alignment */}
                        {Array.from({ length: firstDayOfWeek }).map((_, emptyIdx) => (
                          <div key={`empty-${emptyIdx}`} className="h-8" />
                        ))}

                        {/* Month Day Buttons */}
                        {Array.from({ length: daysInCurrentMonth }).map((_, dayIdx) => {
                          const dayNum = dayIdx + 1;
                          const mStr = String(viewMonth + 1).padStart(2, '0');
                          const dStr = String(dayNum).padStart(2, '0');
                          const fullDateStr = `${viewYear}-${mStr}-${dStr}`;
                          const isSelected = formData.date === fullDateStr;
                          const isToday = todayStr === fullDateStr;

                          return (
                            <button
                              key={`day-${dayNum}`}
                              type="button"
                              onClick={() => handleSelectDay(dayNum)}
                              className={`h-8 w-full rounded-xl text-xs font-semibold transition-all flex items-center justify-center cursor-pointer ${
                                isSelected
                                  ? 'bg-[#580F1E] dark:bg-[#C59B27] text-white dark:text-[#1A050B] font-bold shadow-sm scale-105'
                                  : isToday
                                  ? 'border border-[#C59B27] text-[#580F1E] dark:text-[#E8D092] hover:bg-stone-100 dark:hover:bg-stone-800'
                                  : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800'
                              }`}
                            >
                              {dayNum}
                            </button>
                          );
                        })}
                      </div>

                      {/* Calendar Footer: Today Jump & Close */}
                      <div className="pt-3 mt-3 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between text-xs">
                        <button
                          type="button"
                          onClick={() => {
                            const [y, m, d] = todayStr.split('-').map(Number);
                            setViewYear(y);
                            setViewMonth(m - 1);
                            handleSelectDay(d);
                          }}
                          className="text-[#580F1E] dark:text-[#E8D092] font-semibold hover:underline cursor-pointer"
                        >
                          Select Today
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsCalendarOpen(false)}
                          className="px-2.5 py-1 rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-white cursor-pointer font-medium"
                        >
                          Close
                        </button>
                      </div>

                    </div>
                  )}
                </div>

                {/* Time */}
                <div className="space-y-1.5">
                  <label htmlFor="preferred-time" className="text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#C59B27]" />
                    <span>Preferred Time (12:30 PM–10:30 PM) *</span>
                  </label>
                  <select
                    id="preferred-time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 text-sm bg-white dark:bg-stone-900 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C59B27] cursor-pointer"
                  >
                    <option value="12:30">12:30 PM (Lunch)</option>
                    <option value="13:00">01:00 PM (Lunch)</option>
                    <option value="13:30">01:30 PM (Lunch)</option>
                    <option value="14:00">02:00 PM (Lunch)</option>
                    <option value="14:30">02:30 PM (Lunch)</option>
                    <option value="19:00">07:00 PM (Dinner)</option>
                    <option value="19:30">07:30 PM (Dinner)</option>
                    <option value="20:00">08:00 PM (Dinner)</option>
                    <option value="20:30">08:30 PM (Dinner)</option>
                    <option value="21:00">09:00 PM (Dinner)</option>
                    <option value="21:30">09:30 PM (Dinner)</option>
                    <option value="22:00">10:00 PM (Last Seating)</option>
                  </select>
                </div>

                {/* Guests */}
                <div className="space-y-1.5">
                  <label htmlFor="number-of-guests" className="text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#C59B27]" />
                    <span>Number of Guests *</span>
                  </label>
                  <select
                    id="number-of-guests"
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 text-sm bg-white dark:bg-stone-900 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C59B27] cursor-pointer"
                  >
                    <option value="1">1 Person</option>
                    <option value="2">2 Persons</option>
                    <option value="3">3 Persons</option>
                    <option value="4">4 Persons</option>
                    <option value="5">5 Persons</option>
                    <option value="6">6 Persons</option>
                    <option value="8">8 Persons (Family Table)</option>
                    <option value="10">10 Persons (Large Gathering)</option>
                    <option value="15">15+ Persons (Banquet Hall Inquiry)</option>
                  </select>
                  {errors.guests && (
                    <p className="text-xs text-red-500 font-medium">{errors.guests}</p>
                  )}
                </div>

                {/* Special Request */}
                <div className="space-y-1.5 sm:col-span-2">
                  <label htmlFor="special-request" className="text-xs font-semibold uppercase tracking-wider text-stone-700 dark:text-stone-300 flex items-center gap-1.5">
                    <MessageSquare className="w-3.5 h-3.5 text-[#C59B27]" />
                    <span>Special Request / Dietary Note (Optional)</span>
                  </label>
                  <textarea
                    id="special-request"
                    rows={2}
                    value={formData.specialRequest}
                    onChange={(e) => setFormData({ ...formData, specialRequest: e.target.value })}
                    placeholder="e.g. High chair needed, anniversary celebration, preference for quiet booth..."
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-200 dark:border-stone-700 text-sm bg-white dark:bg-stone-900 text-stone-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-[#C59B27]"
                  />
                </div>

              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 px-6 rounded-xl text-xs font-semibold uppercase tracking-widest text-white bg-[#580F1E] hover:bg-[#78162B] dark:bg-[#C59B27] dark:hover:bg-[#DFBE65] dark:text-[#1A050B] transition-all shadow-md hover:shadow-lg cursor-pointer flex items-center justify-center gap-2"
              >
                <Calendar className="w-4 h-4 text-[#DFBE65] dark:text-[#1A050B]" />
                <span>Confirm Booking</span>
              </button>
            </form>
          )}

        </div>

      </div>
    </section>
  );
};
