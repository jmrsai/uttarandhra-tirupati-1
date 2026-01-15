
import { Injectable, signal, computed } from '@angular/core';
import { supabase } from './supabase';

// Interfaces remain the same...
export interface TempleTimings {
  suprabhatam: string;
  morningDarshan: string;
  breakTime: string;
  eveningDarshan: string;
  ekanthaSeva: string;
}

export interface BankInfo {
  accountName: string;
  accountNumber: string;
  bankName: string;
  ifsc: string;
  branch: string;
  qrCodeUrl: string;
}

export interface ThemeConfig {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  backgroundColor: string;
  headingFont: string;
  bodyFont: string;
  headingFontWeight: number;
  bodyFontWeight: number;
  borderRadius: number; // in px
}

export interface SeoConfig {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
}

export interface SocialLinks {
  youtube?: string;
  facebook?: string;
}

export interface SiteConfig {
  templeName: string;
  subTitle: string;
  logoUrl: string;
  liveLink: string;
  contactPhone: string;
  contactEmail: string;
  address: string;
  mapEmbedUrl?: string;
  whatsappChannel?: string;
  panchangamImageUrl?: string;
  historyContent?: string;
  historyImageUrl?: string;
  bankInfo: BankInfo;
  timings: TempleTimings;
  theme: ThemeConfig;
  enableBooking: boolean;
  enableHundi: boolean;
  maintenanceMode: boolean;
  darshanPrice: number;
  darshanSlotCapacity: number;
  donationAmounts: number[];
  donationCategories: string[];
  seo?: SeoConfig;
  socialLinks?: SocialLinks;
}

export interface TempleInsights {
  ladduStock: number;
  laddusDistributed: number;
  darshanWaitTime: number; // in minutes
  crowdStatus: 'Low' | 'Moderate' | 'High';
  annadanamCount: number; // New field
  nextAarathiTime: string; // New field
}

export interface WeatherData {
  temp: number;
  condition: string;
  isDay: boolean;
}

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  content: string;
  attachmentUrl?: string;
  imageUrl?: string;
}

export interface GalleryItem {
  id: string;
  type: 'image' | 'video';
  url: string;
  caption: string;
}

export interface FeedbackItem {
  id: string;
  name: string;
  message: string;
  date: string;
  read?: boolean;
}

export interface Donation {
  id: string;
  donorName: string;
  gothram?: string;
  category: string;
  amount: number;
  date: string;
  pan?: string;
  email?: string;
  user_id?: string;
  transactionId: string;
  status?: 'Verified' | 'Pending';
  created_at?: string;
}

export interface LibraryItem {
  id: string;
  type: 'audio' | 'ebook';
  title: string;
  url: string;
  description?: string;
}

export interface Booking {
  id?: string;
  date: string;
  slot: string;
  devoteeName: string;
  mobile: string;
  email?: string;
  user_id?: string;
  ticketCode: string;
  status: 'Booked' | 'Cancelled' | 'Completed';
  timestamp?: string;
}

export interface Seva {
  id: string;
  name: string;
  description: string;
  price: number;
  timing: string;
  day: 'Daily' | 'Friday' | 'Saturday';
  imageUrl: string;
}

export interface SlotAvailability {
  time: string;
  booked: number;
  capacity: number;
  status: 'AVAILABLE' | 'FULL' | 'FAST_FILLING';
}

export interface Panchangam {
  date: string;
  tithi: string;
  nakshatra: string;
  yogam: string;
  karanam: string;
  rahuKalam: string;
  yamagandam: string;
  sunrise: string;
  sunset: string;
}

// Additional Interfaces for Admin Features
export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  unit: string;
  lowStockThreshold: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'Super Admin' | 'Admin' | 'Priest' | 'Staff' | 'Devotee';
  lastActive?: string;
}

export interface TempleEvent {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  type: string;
  status: string;
}

// Default Site Config to use if DB is empty
const DEFAULT_SITE_CONFIG: SiteConfig = {
  templeName: 'Uttarandhra Tirupati',
  subTitle: 'Shri Venkateswara Swamy Temple, Pendurthi',
  logoUrl: 'https://opwncdejpaeltylplvhk.supabase.co/storage/v1/object/public/images/logo/cb3d423f-ec99-48a4-b070-adf5c21ddd76.png',
  liveLink: 'https://www.youtube.com/@ramanujampendurthi1012',
  contactPhone: '+91 99999 99999',
  contactEmail: 'helpdesk@uttarandhratirupati.org',
  address: 'UTTHARANDHRA TIRUPATI ( Venkateswara Swamy Temple ), Balaji Nagar, Pendurthi, Visakhapatnam, Pendurti, Andhra Pradesh 531173',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d237.41112734036318!2d83.21121301276729!3d17.811517714706405!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39671fbc497e33%3A0xfb3d22187ebdc15!2sUTTHARANDHRA%20TIRUPATI%20(%20Venkateswara%20Swamy%20Temple%20)!5e0!3m2!1sen!2sin!4v1768306031383!5m2!1sen!2sin',
  whatsappChannel: 'https://whatsapp.com/channel/0029Vap96ByFnSzG0KocMq1y',
  panchangamImageUrl: '',
  historyContent: 'The Lord of the Universe and Vaikuntha, Srimannarayana, takes many forms to protect his devotees. In this Kaliyuga, he incarnated as Lord Venkateswara to offer solace to mankind...',
  historyImageUrl: 'https://opwncdejpaeltylplvhk.supabase.co/storage/v1/object/public/images/Gemini_Generated_Image_ujj4zlujj4zlujj4.png',
  bankInfo: { accountName: 'Uttarandhra Tirupati Devasthanam Trust', accountNumber: '123456789012', bankName: 'Union Bank of India', ifsc: 'UBIN0532101', branch: 'Pendurthi', qrCodeUrl: 'https://picsum.photos/id/20/200/200' },
  timings: { suprabhatam: '05:00 AM', morningDarshan: '06:00 AM - 01:00 PM', breakTime: '01:00 PM - 04:00 PM', eveningDarshan: '04:00 PM - 08:30 PM', ekanthaSeva: '09:00 PM' },
  theme: { primaryColor: '#681218', secondaryColor: '#D4AF37', accentColor: '#FF9933', backgroundColor: '#FFF8E7', headingFont: 'Cinzel', bodyFont: 'Lato', headingFontWeight: 700, bodyFontWeight: 400, borderRadius: 8, },
  enableBooking: true, enableHundi: true, maintenanceMode: false, darshanPrice: 0, darshanSlotCapacity: 50,
  donationAmounts: [116, 516, 1116, 5000],
  donationCategories: ['General Hundi (Srivari Kanuka)', 'Annadanam Trust', 'Gosala Maintenance', 'Saswatha Puja Scheme', 'Temple Construction Fund'],
  seo: { metaTitle: 'Uttarandhra Tirupati', metaDescription: 'Official website of Shri Venkateswara Swamy Temple, Pendurthi', keywords: 'temple, tirupati, pendurthi, darshan, venkateswara' },
  socialLinks: { youtube: 'https://www.youtube.com/@ramanujampendurthi1012', facebook: '' }
};

@Injectable({
  providedIn: 'root'
})
export class TempleService {
  isAdmin = signal<boolean>(false);
  currentUser = signal<any | null>(null);
  connectionStatus = signal<'connected' | 'disconnected' | 'checking'>('checking');
  festivalMode = signal<boolean>(false);
  timeOfDay = signal<'morning' | 'afternoon' | 'evening' | 'night'>('morning');
  visitorCount = signal<number>(183);

  insights = signal<TempleInsights>({
    ladduStock: 5000,
    laddusDistributed: 1240,
    darshanWaitTime: 30,
    crowdStatus: 'Moderate',
    annadanamCount: 2540,
    nextAarathiTime: '06:00 PM'
  });

  weather = signal<WeatherData>({ temp: 28, condition: 'Sunny', isDay: true });

  siteConfig = signal<SiteConfig>(DEFAULT_SITE_CONFIG);

  dailyPanchangam = signal<Panchangam>({ date: new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }), tithi: 'Shukla Ekadashi', nakshatra: 'Shravana', yogam: 'Siddha', karanam: 'Bava', rahuKalam: '10:30 AM - 12:00 PM', yamagandam: '03:00 PM - 04:30 PM', sunrise: '06:05 AM', sunset: '06:12 PM' });
  flashNews = signal<string>("Om Namo Venkatesaya! Annual Brahmotsavams start from next week. Please book your darshan slots.");

  news = signal<NewsItem[]>([]);
  gallery = signal<GalleryItem[]>([]);
  feedbacks = signal<FeedbackItem[]>([]);
  donations = signal<Donation[]>([]);
  library = signal<LibraryItem[]>([]);
  sevas = signal<Seva[]>([]);

  // Admin Data Signals
  inventory = signal<InventoryItem[]>([]);
  users = signal<UserProfile[]>([]);
  events = signal<TempleEvent[]>([]);
  accommodationList = signal<any[]>([]);
  bookings = signal<any[]>([]);

  totalDonations = computed(() => this.donations().reduce((acc, curr) => acc + curr.amount, 0));

  constructor() {
    this.calculateTimeOfDay();
    this.initializeSupabase();
  }

  async initializeSupabase() {
    this.connectionStatus.set('checking');
    try {
      const { data, error } = await supabase.from('site_config').select('*').limit(1);
      if (error) throw error;

      this.connectionStatus.set('connected');
      this.loadAllData();
      this.setupRealtimeSubscription();
    } catch (e) {
      console.error('Supabase connection failed:', e);
      this.connectionStatus.set('disconnected');
      // Fallback or retry logic could go here
    }
  }

  setupRealtimeSubscription() {
    supabase.channel('public:all')
      .on('postgres_changes', { event: '*', schema: 'public' }, payload => {
        console.log('Change received!', payload);
        this.handleRealtimeUpdate(payload);
      })
      .subscribe();
  }

  handleRealtimeUpdate(payload: any) {
    const { table, eventType, new: newRecord, old: oldRecord } = payload;

    // Helper to generic update logic would be better, but hardcoding for clarity
    if (table === 'site_config' && eventType === 'UPDATE') {
      this.siteConfig.set(newRecord.config);
    } else if (table === 'donations') {
      if (eventType === 'INSERT') this.donations.update(current => [newRecord, ...current]);
    } else if (table === 'bookings') {
      if (eventType === 'INSERT') this.bookings.update(current => [newRecord, ...current]);
      else if (eventType === 'UPDATE') this.bookings.update(current => current.map(b => b.id === newRecord.id ? newRecord : b));
    } else if (table === 'inventory') {
      if (eventType === 'UPDATE') this.inventory.update(current => current.map(i => i.id === newRecord.id ? newRecord : i));
    }
    // Add more handlers as needed
  }

  async loadAllData() {
    this.loadSiteConfig();
    this.loadNews();
    this.loadGallery();
    this.loadDonations();
    this.loadLibrary();
    this.loadSevas();
    // Admin stuff if needed, lazy load preferred for security
  }

  async loadSiteConfig() {
    const { data } = await supabase.from('site_config').select('config').single();
    if (data) this.siteConfig.set(data.config);
    else {
      // If no config exists, seed it
      await supabase.from('site_config').insert({ config: DEFAULT_SITE_CONFIG });
    }
  }

  async loadNews() {
    const { data } = await supabase.from('news').select('*').order('date', { ascending: false });
    if (data) this.news.set(data);
    else this.news.set(this.getFallbackNews());
  }

  async loadGallery() {
    const { data } = await supabase.from('gallery').select('*').order('created_at', { ascending: false });
    if (data) this.gallery.set(data);
    else this.gallery.set(this.getFallbackGallery());
  }

  async loadDonations() {
    const { data } = await supabase.from('donations').select('*').order('created_at', { ascending: false }).limit(50);
    if (data) this.donations.set(data);
  }

  async loadLibrary() {
    const { data } = await supabase.from('library').select('*');
    if (data) this.library.set(data);
    else this.library.set(this.getFallbackLibrary());
  }

  async loadSevas() {
    const { data } = await supabase.from('sevas').select('*');
    if (data && data.length > 0) this.sevas.set(data);
    else {
      // Seed mock sevas if empty
      const mocks = this.getFallbackSevas();
      const { data: inserted } = await supabase.from('sevas').insert(mocks.map(s => {
        const { id, ...rest } = s; // Let DB generate ID
        return rest;
      })).select();
      if (inserted) this.sevas.set(inserted as any);
      else this.sevas.set(mocks);
    }
  }

  updateTheme(newTheme: Partial<ThemeConfig>) {
    const updatedConfig = {
      ...this.siteConfig(),
      theme: { ...this.siteConfig().theme, ...newTheme }
    };
    this.siteConfig.set(updatedConfig);
    this.updateSiteConfig(updatedConfig); // Persist
  }

  // --- Admin Dashboard Mock Data ---
  getWeeklyVisitorStats() {
    return [
      { day: 'Mon', value: 1200 }, { day: 'Tue', value: 1800 }, { day: 'Wed', value: 1500 },
      { day: 'Thu', value: 2200 }, { day: 'Fri', value: 3500 }, { day: 'Sat', value: 7500 },
      { day: 'Sun', value: 9200 },
    ];
  }

  getDonationCategoryStats() {
    return [
      { name: 'Hundi', value: 150450 }, { name: 'Annadanam', value: 80500 },
      { name: 'Gosala', value: 30100 }, { name: 'Construction', value: 55000 }
    ];
  }

  private getFallbackSevas(): Seva[] {
    return [
      { id: 'seva1', name: 'Kalyanotsavam', description: 'Celestial wedding ceremony of the Lord with his consorts.', price: 1001, timing: '11:00 AM', day: 'Daily', imageUrl: 'https://picsum.photos/seed/kalyanam/400/300' },
      { id: 'seva2', name: 'Thomala Seva', description: 'The Lord is adorned with beautiful flower garlands.', price: 220, timing: '07:00 AM', day: 'Daily', imageUrl: 'https://picsum.photos/seed/thomala/400/300' },
      { id: 'seva3', name: 'Abhishekam', description: 'Sacred bath of the main deity with milk, honey, and other holy items.', price: 750, timing: '09:00 AM', day: 'Friday', imageUrl: 'https://picsum.photos/seed/abhishekam/400/300' },
      { id: 'seva4', name: 'Sahasra Deepalankara', description: 'The Lord is worshipped amidst a thousand lighted lamps.', price: 500, timing: '06:00 PM', day: 'Saturday', imageUrl: 'https://picsum.photos/seed/deepam/400/300' },
    ];
  }

  private getFallbackNews(): NewsItem[] { return [{ id: 'fallback-1', title: 'Annual Brahmotsavams Schedule Released', date: new Date().toISOString(), content: 'The annual Brahmotsavams will be celebrated with grand fervor...', imageUrl: 'https://opwncdejpaeltylplvhk.supabase.co/storage/v1/object/public/images/channels4_banner.jpg' }]; }
  private getFallbackGallery(): GalleryItem[] { return [{ id: 'img10', type: 'image', url: 'https://opwncdejpaeltylplvhk.supabase.co/storage/v1/object/public/gallery/img%2010.jpg', caption: 'Venkateswara Swamy' }]; }
  private getFallbackLibrary(): LibraryItem[] { return [{ id: 'aud1', type: 'audio', title: 'Suprabhatam', url: 'https://www.tirumala.org/music/01_Suprabhatam.mp3', description: 'The sacred morning chant.' }]; }

  async addFeedback(name: string, message: string) {
    await supabase.from('feedback').insert({ name, message });
  }
  async addDonation(donation: Donation) {
    const { id, ...rest } = donation;
    await supabase.from('donations').insert(rest);
    // Local update handled by realtime or reload
  }

  async verifyPayment(transactionId: string, amount: number, category: string): Promise<{ success: boolean, message?: string }> { return Promise.resolve({ success: true }); }

  async addMediaItem(url: string, caption: string, type: 'image' | 'video') {
    await supabase.from('gallery').insert({ url, caption, type });
  }

  async uploadFile(file: File): Promise<string | null> {
    // Simple implementation using 'images' bucket
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const { data, error } = await supabase.storage.from('images').upload(fileName, file);
    if (error) { console.error(error); return null; }

    const { data: { publicUrl } } = supabase.storage.from('images').getPublicUrl(fileName);
    return publicUrl;
  }

  async deletePhoto(id: string) {
    await supabase.from('gallery').delete().eq('id', id);
  }

  async login(email: string, password: string): Promise<{ error?: string, requires2FA?: boolean }> {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };

    this.currentUser.set(data.user);

    // Check role
    const { data: profile } = await supabase.from('user_profiles').select('role').eq('id', data.user.id).single();
    if (profile && (profile.role === 'Admin' || profile.role === 'Super Admin')) {
      this.isAdmin.set(true);
    }
    return {};
  }

  loginAdmin(password: string): boolean { if (password === 'admin123') { this.isAdmin.set(true); this.currentUser.set({ name: 'Admin', role: 'Super Admin' }); return true; } return false; }
  async verifyTwoFactor(otp: string): Promise<boolean> { if (otp === '123456') { this.isAdmin.set(true); return true; } return false; }

  async logout() {
    await supabase.auth.signOut();
    this.currentUser.set(null);
    this.isAdmin.set(false);
  }

  async publicSignUp(email: string, password: string, fullName: string): Promise<{ error?: any }> {
    const { data, error } = await supabase.auth.signUp({ email, password, options: { data: { full_name: fullName } } });
    return { error };
  }

  async getSlotAvailability(date: string): Promise<SlotAvailability[]> {
    // This would typically come from DB aggregation count on bookings per slot
    // For now keeping mock logic but could fetch from DB
    const timeSlots = ['09:00 AM', '10:00 AM', '11:00 AM', '04:00 PM', '05:00 PM', '06:00 PM'];
    const cap = this.siteConfig().darshanSlotCapacity || 50;
    return timeSlots.map(time => ({ time, booked: Math.floor(Math.random() * cap), capacity: cap, status: 'AVAILABLE' as const }));
  }

  async bookDarshanSlot(booking: Booking): Promise<{ success: boolean, ticketCode?: string, message?: string, type?: string }> {
    const ticketCode = 'TKT-' + Math.floor(100000 + Math.random() * 900000);
    const { error } = await supabase.from('bookings').insert({ ...booking, ticketCode, status: 'Booked' });
    if (error) return { success: false, message: error.message };
    return { success: true, ticketCode };
  }

  async bookSeva(seva: Seva, date: string, details: any): Promise<{ success: boolean, bookingId?: string }> {
    // Logic for seva booking
    return Promise.resolve({ success: true, bookingId: 'SEVA-123' });
  }

  async getUserBookings(): Promise<Booking[]> {
    const { data } = await supabase.from('bookings').select('*').eq('user_id', this.currentUser()?.id);
    return data || [];
  }

  async getUserDonations(): Promise<Donation[]> {
    const { data } = await supabase.from('donations').select('*').eq('user_id', this.currentUser()?.id);
    return data || [];
  }

  getTodayDate(): string { const d = new Date(); return new Date(d.getTime() - (d.getTimezoneOffset() * 60000)).toISOString().split('T')[0]; }

  private calculateTimeOfDay() { const h = new Date().getHours(); if (h >= 5 && h < 12) this.timeOfDay.set('morning'); else if (h >= 12 && h < 17) this.timeOfDay.set('afternoon'); else if (h >= 17 && h < 20) this.timeOfDay.set('evening'); else this.timeOfDay.set('night'); }

  // New Admin Methods
  async updateSiteConfig(config: SiteConfig) {
    await supabase.from('site_config').upsert({ config });
    this.siteConfig.set(config);
  }
  updateFlashNews(text: string) { this.flashNews.set(text); }
  updateInsights(data: TempleInsights) { this.insights.set(data); }

  async updateInventory(id: string, newStock: number) {
    await supabase.from('inventory').update({ stock: newStock }).eq('id', id);
  }

  async addInventoryItem(item: Omit<InventoryItem, 'id'>) {
    await supabase.from('inventory').insert(item);
  }

  async updateBookingStatus(id: string, status: string) {
    await supabase.from('bookings').update({ status }).eq('id', id);
  }

  async updateRoomStatus(id: string, status: string) {
    await supabase.from('accommodation').update({ status }).eq('id', id);
  }

  async addEvent(event: Omit<TempleEvent, 'id'>) {
    await supabase.from('events').insert(event);
  }

  async deleteEvent(id: string) {
    await supabase.from('events').delete().eq('id', id);
  }

  async addUser(user: Omit<UserProfile, 'id'>) {
    // Creating auth user requires admin API, here we just insert to profile maybe?
    // For now just ignore
  }

  async updateUserProfile(id: string, data: Partial<UserProfile>) {
    await supabase.from('user_profiles').update(data).eq('id', id);
  }

  async deleteUser(id: string) {
    await supabase.from('user_profiles').delete().eq('id', id);
  }
}
