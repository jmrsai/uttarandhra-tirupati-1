
import { Component, ChangeDetectionStrategy, inject, signal, ViewChild, ElementRef, OnInit, OnDestroy, HostListener, effect } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { TempleService } from './services/temple.service';
import { ChatComponent } from './components/chat.component';

declare var THREE: any;

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, ChatComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <style>{{ dynamicStyles() }}</style>
    <div class="min-h-screen flex flex-col bg-[var(--background-color)]" [style.font-family]="templeService.siteConfig().theme.bodyFont">
      <canvas id="divine-particles" class="fixed inset-0 w-full h-full"></canvas>

      <!-- Background Audio Element -->
      <audio #bgMusic loop src="https://www.tirumala.org/music/slogan.mp3"></audio>

      <!-- Top Bar -->
      <div class="bg-gradient-to-r from-[var(--primary-color)] to-red-950 text-white text-sm py-2 px-4 flex justify-between items-center transition-colors duration-500 border-b border-black/20 shadow-md relative z-20">
        <div class="container mx-auto flex flex-col md:flex-row justify-between items-center">
          
          <div class="flex items-center gap-4 mb-2 md:mb-0">
            <span class="font-serif tracking-wider font-bold text-[var(--accent-color)]">Om Namo Venkatesaya</span>
            <button (click)="toggleMusic()" 
               class="flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-black/20 hover:bg-black/40 transition-all shadow-sm group cursor-pointer"
               [title]="isMusicPlaying() ? 'Pause Chanting' : 'Play Background Chanting'">
               @if (isMusicPlaying()) {
                   <div class="relative flex h-3 w-3">
                     <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-[var(--accent-color)] opacity-75"></span>
                     <span class="relative inline-flex rounded-full h-3 w-3 bg-[var(--accent-color)]"></span>
                   </div>
                   <span class="text-xs font-bold text-[var(--accent-color)] animate-pulse">PLAYING</span>
               } @else {
                   <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4 h-4 text-stone-400 group-hover:text-white"><path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.347a1.125 1.125 0 0 1 0 1.972l-11.54 6.347a1.125 1.125 0 0 1-1.667-.986V5.653Z" /></svg>
                   <span class="text-xs font-bold text-stone-400 group-hover:text-white">Play Chant</span>
               }
            </button>
          </div>

          <div class="flex gap-4 items-center text-white/80">
            <a [href]="'tel:' + templeService.siteConfig().contactPhone" class="hover:text-white transition-colors">Help Desk: {{ templeService.siteConfig().contactPhone }}</a>
            <span class="opacity-50">|</span>
            @if (templeService.currentUser()) {
               @if (templeService.isAdmin()) {
                 <span class="font-bold text-white">Admin Portal</span>
               } @else {
                 <span class="font-bold text-white">Welcome, Devotee</span>
               }
               <button (click)="logout()" class="hover:text-red-300 font-bold ml-2">Logout</button>
            } @else {
               <a routerLink="/login" class="font-bold text-white hover:text-[var(--accent-color)] transition-colors">Log In / Sign Up</a>
            }
          </div>
        </div>
      </div>

      <!-- Header / Navigation -->
      <header class="bg-white shadow-md sticky top-0 z-50 border-b-4 border-[var(--secondary-color)]">
        <div class="container mx-auto px-4 py-3 flex justify-between items-center">
          <div class="flex items-center gap-4 cursor-pointer" routerLink="/">
            <div class="w-16 h-16 md:w-20 md:h-20 bg-amber-100 rounded-full flex items-center justify-center border-2 border-[var(--primary-color)] shadow-inner overflow-hidden">
               <img [src]="templeService.siteConfig().logoUrl" alt="Logo" class="object-cover w-full h-full opacity-90" />
            </div>
            <div>
              <h1 class="text-xl md:text-2xl font-bold text-[var(--primary-color)] leading-tight heading-font">{{ templeService.siteConfig().templeName }}</h1>
              <p class="text-xs md:text-sm text-stone-600 font-semibold tracking-wide">{{ templeService.siteConfig().subTitle }}</p>
            </div>
          </div>

          <nav class="hidden lg:flex gap-1 items-center">
            <a routerLink="/" routerLinkActive="active-link" [routerLinkActiveOptions]="{exact: true}" class="nav-link">Home</a>
            <a routerLink="/history" routerLinkActive="active-link" class="nav-link">History</a>
            <a routerLink="/booking" routerLinkActive="active-link" class="nav-link">Darshan</a>
            <a routerLink="/seva-booking" routerLinkActive="active-link" class="nav-link">Seva Booking</a>
            <a routerLink="/e-hundi" routerLinkActive="active-link" class="nav-link">E-Hundi</a>
            <a routerLink="/library" routerLinkActive="active-link" class="nav-link">Library</a>
            <a routerLink="/gallery" routerLinkActive="active-link" class="nav-link">Gallery</a>
            @if (templeService.isAdmin()) {
              <a routerLink="/admin" class="ml-4 px-4 py-2 rounded-lg font-bold text-white bg-[var(--primary-color)] hover:opacity-90 transition-opacity">CMS Dashboard</a>
            }
          </nav>

          <button class="lg:hidden text-[var(--primary-color)] p-2" (click)="toggleMobileMenu()">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-8 h-8"><path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" /></svg>
          </button>
        </div>

        @if (isMobileMenuOpen()) {
          <div class="lg:hidden bg-stone-100 border-t border-stone-200 animate-fade-in">
            <nav class="flex flex-col p-4 gap-2">
              <a (click)="closeMobileMenu()" routerLink="/" class="mobile-nav-link">Home</a>
              <a (click)="closeMobileMenu()" routerLink="/history" class="mobile-nav-link">History</a>
              <a (click)="closeMobileMenu()" routerLink="/booking" class="mobile-nav-link">Darshan Booking</a>
              <a (click)="closeMobileMenu()" routerLink="/seva-booking" class="mobile-nav-link">Seva Booking</a>
              <a (click)="closeMobileMenu()" routerLink="/e-hundi" class="mobile-nav-link">E-Hundi</a>
              <a (click)="closeMobileMenu()" routerLink="/library" class="mobile-nav-link">Library</a>
              <a (click)="closeMobileMenu()" routerLink="/gallery" class="mobile-nav-link">Gallery</a>
              @if (templeService.isAdmin()) {
                <a (click)="closeMobileMenu()" routerLink="/admin" class="px-4 py-3 rounded-md bg-[var(--primary-color)] text-white font-bold mt-2 text-center">CMS Dashboard</a>
              }
            </nav>
          </div>
        }
      </header>

      <main class="flex-grow z-10">
        <router-outlet></router-outlet>
      </main>

      <footer class="bg-[#2a0a0a] text-stone-300 py-12 border-t-8 border-[var(--primary-color)] relative overflow-hidden shadow-inner">
        <div class="absolute inset-0 bg-repeat opacity-[0.03]" style="background-image: url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E');"></div>
        <div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
        
        <div class="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
          <div><h3 class="text-xl font-bold text-[var(--secondary-color)] mb-4 heading-font">Contact Us</h3><p class="mb-2"><strong class="heading-font">{{ templeService.siteConfig().templeName }}</strong></p><p class="mb-1">{{ templeService.siteConfig().address }}</p><p class="mt-4 text-sm text-stone-400">Email: {{ templeService.siteConfig().contactEmail }}</p></div>
          <div><h3 class="text-xl font-bold text-[var(--secondary-color)] mb-4 heading-font">Quick Links</h3><ul class="space-y-2"><li><a routerLink="/history" class="footer-link">History & Timings</a></li><li><a routerLink="/booking" class="footer-link">Darshan Booking</a></li><li><a routerLink="/seva-booking" class="footer-link">Seva Booking</a></li><li><a routerLink="/e-hundi" class="footer-link">E-Hundi Donation</a></li><li><a routerLink="/gallery" class="footer-link">Photo Gallery</a></li><li><a [href]="templeService.siteConfig().whatsappChannel" target="_blank" class="footer-link flex items-center gap-1">WhatsApp Channel</a></li></ul></div>
          <div><h3 class="text-xl font-bold text-[var(--secondary-color)] mb-4 heading-font">Temple Timings</h3><div class="grid grid-cols-2 gap-2 text-sm"><span>Suprabhatam:</span> <span>{{ templeService.siteConfig().timings.suprabhatam }}</span><span>Morning Darshan:</span> <span>{{ templeService.siteConfig().timings.morningDarshan }}</span><span>Evening Darshan:</span> <span>{{ templeService.siteConfig().timings.eveningDarshan }}</span><span>Ekantha Seva:</span> <span>{{ templeService.siteConfig().timings.ekanthaSeva }}</span></div></div>
        </div>
        <div class="text-center mt-12 pt-8 border-t border-stone-800 text-sm text-stone-500 relative z-10 flex flex-col items-center gap-2">
            <p>&copy; 2026 {{ templeService.siteConfig().templeName }}. All Rights Reserved.</p>
            <p class="text-xs font-medium tracking-wide opacity-80">
               Designed & Developed by <span class="text-[var(--secondary-color)] font-bold uppercase tracking-widest hover:text-amber-500 transition-colors cursor-pointer">JMRSai Technologies</span>
            </p>
        </div>
      </footer>
      <app-chat></app-chat>
      
      <!-- Back to Top Button -->
      @if (showBackToTop()) {
        <button (click)="scrollToTop()" class="fixed bottom-24 right-6 bg-stone-800/80 text-white p-3 rounded-full shadow-lg hover:bg-[var(--primary-color)] transition-all z-40 animate-fade-in border border-stone-600 backdrop-blur-sm">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 15.75l7.5-7.5 7.5 7.5" /></svg>
        </button>
      }
    </div>
  `
})
export class AppComponent implements OnInit, OnDestroy {
  templeService = inject(TempleService);

  @ViewChild('bgMusic') bgMusicRef!: ElementRef<HTMLAudioElement>;

  isMusicPlaying = signal<boolean>(false);
  isMobileMenuOpen = signal<boolean>(false);
  dynamicStyles = signal('');
  showBackToTop = signal(false);

  // 3D Background properties
  private scene: any;
  private camera: any;
  private renderer: any;
  private particles: any;
  private animationId: number | null = null;

  constructor() {
    effect(() => {
      const theme = this.templeService.siteConfig().theme;
      const styles = `
          @import url('https://fonts.googleapis.com/css2?family=${theme.headingFont.replace(' ', '+')}:wght@400;700&family=${theme.bodyFont.replace(' ', '+')}:wght@300;400;700&display=swap');
          
          :root {
            --primary-color: ${theme.primaryColor};
            --secondary-color: ${theme.secondaryColor};
            --accent-color: ${theme.accentColor};
            --background-color: ${theme.backgroundColor};
            --border-radius: ${theme.borderRadius}px;
          }
          .heading-font { font-family: '${theme.headingFont}', serif; font-weight: ${theme.headingFontWeight}; }
          .body-font { font-family: '${theme.bodyFont}', sans-serif; font-weight: ${theme.bodyFontWeight}; }
          .themed-rounded, .themed-rounded-lg, .themed-rounded-xl, .themed-rounded-2xl { border-radius: var(--border-radius); }
          .nav-link { @apply px-3 py-2 rounded-lg font-bold text-stone-700 hover:bg-[var(--primary-color)] hover:text-white transition-all duration-300 transform hover:-translate-y-0.5; }
          .active-link { @apply bg-[var(--primary-color)] text-white shadow-inner; }
          .mobile-nav-link { @apply px-4 py-3 rounded-md bg-white shadow-sm font-semibold text-stone-800 hover:bg-gray-100; }
          .footer-link { @apply text-stone-300 hover:text-[var(--accent-color)] transition-colors transform hover:translate-x-1 inline-block; }
        `;
      this.dynamicStyles.set(styles);
    });
  }

  ngOnInit() {
    this.initBackgroundParticles();
  }

  ngOnDestroy() {
    window.removeEventListener('resize', this.onResize);
    if (this.animationId) cancelAnimationFrame(this.animationId);
    if (this.renderer) this.renderer.dispose();
  }

  @HostListener('window:scroll', [])
  onWindowScroll() {
    if (window.scrollY > 300) {
      this.showBackToTop.set(true);
    } else {
      this.showBackToTop.set(false);
    }
  }

  scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  toggleMusic() {
    const audio = this.bgMusicRef.nativeElement;
    if (this.isMusicPlaying()) audio.pause();
    else audio.play().catch(e => console.error("Audio play failed", e));
    this.isMusicPlaying.update(v => !v);
  }

  toggleMobileMenu() { this.isMobileMenuOpen.update(v => !v); }
  closeMobileMenu() { this.isMobileMenuOpen.set(false); }
  logout() { this.templeService.logout(); this.closeMobileMenu(); }

  // --- 3D Background Logic ---
  private initBackgroundParticles() {
    if (typeof THREE === 'undefined' || typeof window === 'undefined') return;

    const canvas = document.getElementById('divine-particles');
    if (!canvas) return;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    this.camera.position.z = 5;

    this.renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const particlesGeometry = new THREE.BufferGeometry();
    const count = 5000;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      positions[i] = (Math.random() - 0.5) * 10;
    }
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.005,
      blending: THREE.AdditiveBlending,
      color: 0xffd700,
      transparent: true,
      opacity: 0.5
    });
    this.particles = new THREE.Points(particlesGeometry, particlesMaterial);
    this.scene.add(this.particles);

    window.addEventListener('resize', this.onResize);
    this.animateBackground();
  }

  private animateBackground = () => {
    if (!this.renderer) return;
    this.animationId = requestAnimationFrame(this.animateBackground);
    const elapsedTime = Date.now() * 0.0001;
    this.particles.rotation.x = -elapsedTime * 0.1;
    this.particles.rotation.y = elapsedTime * 0.05;
    this.renderer.render(this.scene, this.camera);
  }

  private onResize = () => {
    if (!this.renderer) return;
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  }
}
