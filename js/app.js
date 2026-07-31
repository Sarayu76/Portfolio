/* ====================================================
   🎮 SARAYU.EXE — CORE ORCHESTRATOR & WEB SYSTEM (AAA UPGRADE)
   ==================================================== */

// ====================================================
// 🎵 WEB AUDIO SYNTH ENGINE (ZERO DOWNLOAD WEIGHT)
// ====================================================
class AudioManager {
    constructor() {
        this.ctx = null;
        this.muted = false;
        
        const muteBtn = document.getElementById('mute-toggle-btn');
        if (muteBtn) {
            muteBtn.addEventListener('click', () => this.toggleMute());
        }
    }

    init() {
        if (this.ctx) return;
        this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }

    toggleMute() {
        this.init();
        this.muted = !this.muted;
        const muteBtn = document.getElementById('mute-toggle-btn');
        if (muteBtn) {
            muteBtn.querySelector('.btn-glitch-text').innerText = this.muted ? 'AUDIO: OFF' : 'AUDIO: ON';
            muteBtn.querySelector('i').className = this.muted ? 'fa-solid fa-volume-xmark' : 'fa-solid fa-volume-high';
        }
    }

    playSynth(type) {
        if (this.muted) return;
        this.init();
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }

        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.connect(gain);
        gain.connect(this.ctx.destination);

        const now = this.ctx.currentTime;

        if (type === 'hover') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1500, now);
            osc.frequency.exponentialRampToValueAtTime(700, now + 0.05);
            gain.gain.setValueAtTime(0.03, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.05);
            osc.start(now);
            osc.stop(now + 0.05);
        } 
        else if (type === 'click') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(1700, now);
            osc.frequency.exponentialRampToValueAtTime(900, now + 0.08);
            gain.gain.setValueAtTime(0.06, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.08);
            osc.start(now);
            osc.stop(now + 0.08);
        }
        else if (type === 'success') {
            // Sci-fi arpeggio completion tone
            const frequencies = [523.25, 659.25, 783.99, 1046.50, 1318.51]; // C5, E5, G5, C6, E6
            frequencies.forEach((f, i) => {
                const subOsc = this.ctx.createOscillator();
                const subGain = this.ctx.createGain();
                subOsc.type = 'sine';
                subOsc.frequency.setValueAtTime(f, now + i * 0.06);
                
                subGain.gain.setValueAtTime(0.05, now + i * 0.06);
                subGain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.35);
                
                subOsc.connect(subGain);
                subGain.connect(this.ctx.destination);
                subOsc.start(now + i * 0.06);
                subOsc.stop(now + i * 0.06 + 0.35);
            });
        }
        else if (type === 'unlock') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.linearRampToValueAtTime(980, now + 0.45);
            gain.gain.setValueAtTime(0.07, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
            osc.start(now);
            osc.stop(now + 0.45);
        }
        else if (type === 'scan') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, now);
            osc.frequency.linearRampToValueAtTime(1400, now + 0.4);
            gain.gain.setValueAtTime(0.04, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.4);
            osc.start(now);
            osc.stop(now + 0.4);
        }
        else if (type === 'boot') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(50, now);
            osc.frequency.exponentialRampToValueAtTime(1500, now + 1.0);
            gain.gain.setValueAtTime(0.12, now);
            gain.gain.linearRampToValueAtTime(0, now + 1.0);
            osc.start(now);
            osc.stop(now + 1.0);
        }
        else if (type === 'error') {
            osc.type = 'square';
            osc.frequency.setValueAtTime(120, now);
            gain.gain.setValueAtTime(0.08, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.18);
            osc.start(now);
            osc.stop(now + 0.18);
        }
        else if (type === 'type') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(1100 + Math.random() * 500, now);
            gain.gain.setValueAtTime(0.015, now);
            gain.gain.linearRampToValueAtTime(0, now + 0.02);
            osc.start(now);
            osc.stop(now + 0.02);
        }
    }
}

// Global handle for Audio Manager
window.sysAudioManager = new AudioManager();

// ====================================================
// 🎮 PROJECT LOGS & STORIES DATA
// ====================================================
const MISSION_RECORDS = {
    1: {
        title: "Resume Screening Agent",
        tech: "Agentic AI // Python // Flask // NLP",
        image: "images/resume-screening.png",
        lore: "An autonomous agent designed to solve HR bottlenecks. Built with structured system prompt directives, it parses incoming PDFs, extracts core technical tokens (such as languages and roles), performs cosine vector comparisons, and generates suitability reports.",
        objectives: [
            "Autonomously scan raw PDF uploads.",
            "Parse profile competencies and project metrics.",
            "Compute role congruency ratings out of 100.",
            "Formulate candidate interview prompts."
        ],
        github: "https://github.com/Sarayu76/resume-screening-agent",
        demo: "#sim" // Triggers Simulator injection
    },
    2: {
        title: "Weekend Allowance AI System",
        tech: "AI Agents // Flask // SQLite // React",
        image: "images/weekend-ai.png",
        lore: "An intelligent allowance budget allocation simulator. It leverages multiple co-operative AI agents (Planner Agent, Evaluator Agent, Treasury Agent) to evaluate financial demands, predict savings constraints, and approve weekend allocations based on historic chore completion logs.",
        objectives: [
            "Co-operative multi-agent scheduling logic.",
            "Evaluate budget approvals using custom rule parameters.",
            "Predict chore completion statistics.",
            "Visualise expense trends over time."
        ],
        github: "https://github.com/Sarayu76/weekend-allowance-ai",
        demo: "https://github.com/Sarayu76"
    },
    3: {
        title: "Audio Visual Synchronization Engine",
        tech: "Python // Deep Learning // PyTorch // Signal Processing",
        image: "images/audio-sync.png",
        lore: "An advanced signal processing model designed to synchronize audio streams and video frames. It maps phonemes extracted from sound waves and aligns them with key facial landmarks and lip vectors, resolving sync delays in real-time.",
        objectives: [
            "Extract voice features from audio waveforms.",
            "Detect facial landmarks and lips motions.",
            "Sync time delays up to 3000ms.",
            "Compile output with synced streams."
        ],
        github: "https://github.com/Sarayu76/audio-visual-sync",
        demo: "https://github.com/Sarayu76"
    },
    4: {
        title: "Blockchain Skill Verification System",
        tech: "Solidity // Web3.js // Ethereum // JavaScript",
        image: "images/blockcred.png",
        lore: "A decentralized database verifying academic credentials and professional certifications. Built on the Ethereum blockchain, it issues cryptographic tokens representing achievements, preventing forgery and resume inflation.",
        objectives: [
            "Develop Solidity smart contract verification structures.",
            "Issue cryptographic achievement badges.",
            "Verify signatures in real-time.",
            "Secure credentials logs against tampering."
        ],
        github: "https://github.com/Sarayu76/blockchain-credentials",
        demo: "https://github.com/Sarayu76"
    }
};

// ====================================================
// 🖥 SYSTEM ORCHESTRATOR
// ====================================================
class SystemOrchestrator {
    constructor() {
        this.activeWindow = null;
        this.powerLevel = 1500;
        this.xpPercent = 85;
        this.bootLogs = [
            "SARAYU.EXE SECURE BOOT INITIALIZATION...",
            "LOADING THREE.JS WEBGL RENDER INTEGRATION...",
            "COMPILING 3D CITY WIREFRAME VERTICES... SUCCESS.",
            "CONFIGURING VOLUMETRIC FOG & NEBULA MATRIX...",
            "LOADING COMPILER KERNEL [JAVA, PYTHON, C]...",
            "INITIALIZING NETWORK INTERFACES... SECURE LAN DETECTED.",
            "RESOLVING HOST CONTROLS... VSB ENGINEERING DEPLOYMENT.",
            "CALIBRATING AI AGENTS [GEMINI, CLAUDE, CHATGPT]...",
            "LOADING HUD LAYOUT PANELS AND SOUND SYNTH WAVEFORMS...",
            "RUNNING BIO-SCAN DETECTOR... RECRUITER DETECTED.",
            "DECRYPTING ARCHIVE SYSTEM SCHEMAS...",
            "DECRYPT OK. MEMORY SECTOR INITIALIZED.",
            "SYSTEM PREPARED. SECURITY CLEARANCE CONFIRMED."
        ];
        
        this.konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
        this.konamiIndex = 0;
        
        // Terminal Autocomplete & History arrays
        this.terminalKeywords = ['help', 'about', 'skills', 'projects', 'missions', 'contact', 'clear', 'game', 'theme', 'ai', 'hack'];
        this.terminalHistoryArr = [];
        this.terminalHistoryIdx = -1;

        // Custom gamified breach states
        this.themeIndex = 0;
        this.hackingMode = false;
        this.hackAttempts = 3;

        this.bindCoreEvents();
        this.runBootLoader();
        this.initClock();
        this.initRecruiterMode();
        this.initResumeControls();
    }

    bindCoreEvents() {
        // Mute button click (ensure active contexts start)
        document.addEventListener('click', () => {
            if (window.sysAudioManager) window.sysAudioManager.init();
        }, { once: true });

        // Add hover/click SFX and custom cursor hover scaling to all interactables
        const customCursor = document.getElementById('custom-cursor');
        document.querySelectorAll('a, button, .shortcut-icon, .tab-btn, .achievement-card, .campaign-node-card, .skill-node, .mission-node-item').forEach(el => {
            el.addEventListener('mouseenter', () => {
                if (window.sysAudioManager) window.sysAudioManager.playSynth('hover');
                if (customCursor) customCursor.classList.add('hovering');
            });
            el.addEventListener('mouseleave', () => {
                if (customCursor) customCursor.classList.remove('hovering');
            });
            el.addEventListener('click', () => {
                if (window.sysAudioManager) window.sysAudioManager.playSynth('click');
            });
        });

        // Initialize drag and drop windows
        this.setupWindowManager();
        
        // Window triggers (Shortcuts & button actions)
        document.querySelectorAll('[data-open]').forEach(btn => {
            btn.addEventListener('click', () => {
                const winId = btn.getAttribute('data-open');
                this.openWindow(winId);
            });
        });

        // Initialize Missions timeline selection
        const missionItems = document.querySelectorAll('.mission-node-item');
        missionItems.forEach(item => {
            item.addEventListener('click', () => {
                missionItems.forEach(i => i.classList.remove('active'));
                item.classList.add('active');
                const mid = item.getAttribute('data-mission');
                this.renderMissionDetails(mid);
            });
        });

        // Initialize Achievements decryption clicks
        document.querySelectorAll('.achievement-card').forEach(card => {
            card.addEventListener('click', () => {
                if (card.classList.contains('locked')) {
                    this.decryptAchievement(card);
                }
            });
        });

        document.getElementById('close-showcase-btn')?.addEventListener('click', () => {
            document.getElementById('achievement-showcase-panel').classList.add('hidden');
        });

        // Comms Form transmissions
        document.getElementById('hud-comms-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.transmitCommsForm();
        });

        // Keyboard Word Scanner & Konami code
        document.addEventListener('keydown', (e) => this.handleKeypress(e));

        // Terminal logic setup
        this.setupTerminal();
        
        // Cheats Help hint footer
        document.getElementById('trigger-konami-hint')?.addEventListener('click', () => {
            alert("🎮 SYSTEM CHEAT CODES:\n- Type 'GAME' anywhere to trigger visual theme overrides.\n- Type 'AI' anywhere to summon autonomous JARVIS voice lines.\n- Input standard Konami code (↑ ↑ ↓ ↓ ← → ← → B A) to unlock developer configurations.");
        });

        // UI transitions: Scroll to dossier CTA
        document.querySelector('.scroll-to-dossier')?.addEventListener('click', () => {
            if (window.lenisScroller) {
                window.lenisScroller.scrollTo('#stage-dossier', { duration: 1.2 });
            }
        });

        // Recruiter Mode Toggle Button Listener
        const recBtn = document.getElementById('recruiter-toggle-btn');
        if (recBtn) {
            recBtn.addEventListener('click', () => {
                const isActive = document.body.classList.toggle('recruiter-mode-active');
                sessionStorage.setItem('recruiterMode', isActive ? 'true' : 'false');
                recBtn.querySelector('.btn-text').innerText = isActive ? 'RECRUITER MODE: ON' : 'RECRUITER MODE: OFF';
                window.sysAudioManager.playSynth('success');
            });
            recBtn.addEventListener('mouseenter', () => {
                if (window.sysAudioManager) window.sysAudioManager.playSynth('hover');
            });
        }

        // Deploy OS transitions from buttons
        document.querySelectorAll('.trigger-os-boot').forEach(btn => {
            btn.addEventListener('click', () => this.bootOSShell());
        });

        // Return from OS shell to Campaign scroller
        document.getElementById('btn-back-to-campaign')?.addEventListener('click', () => this.exitOSShell());

        // Close Mission Complete modal
        document.getElementById('btn-close-complete')?.addEventListener('click', () => {
            document.getElementById('mission-complete-modal').classList.add('hidden');
        });

        // Deploy specific missions from Campaign nodes
        document.querySelectorAll('.trigger-os-mission').forEach(node => {
            node.addEventListener('click', () => {
                const mid = node.getAttribute('data-mission');
                this.bootOSShell(() => {
                    this.openWindow('win-missions');
                    const timelineNode = document.querySelector(`.mission-node-item[data-mission="${mid}"]`);
                    if (timelineNode) timelineNode.click();
                });
            });
        });

        // Position custom laser cursor and track trailing lag using translate3d for 60fps responsiveness
        const cursor = document.getElementById('custom-cursor');
        if (cursor) {
            let realMouseX = window.innerWidth / 2;
            let realMouseY = window.innerHeight / 2;
            let curX = realMouseX;
            let curY = realMouseY;
            let magneticTarget = null;

            // Track mouse movements with passive events to keep scrolling smooth
            document.addEventListener('mousemove', (e) => {
                realMouseX = e.clientX;
                realMouseY = e.clientY;
                magneticTarget = e.target.closest('a, button, .shortcut-icon, .tab-btn, .chip-btn, .achievement-card');
            }, { passive: true });

            // Radial click particle burst micro-interaction
            document.addEventListener('click', (e) => {
                const count = 6;
                const container = document.body;
                for (let i = 0; i < count; i++) {
                    const p = document.createElement('div');
                    p.className = 'cursor-click-particle';
                    p.style.left = `${e.clientX - 2}px`;
                    p.style.top = `${e.clientY - 2}px`;
                    p.style.background = Math.random() > 0.45 ? 'var(--neon-cyan)' : 'var(--neon-pink)';
                    p.style.boxShadow = `0 0 6px ${p.style.background}`;

                    const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
                    const dist = Math.random() * 25 + 15;
                    const tx = Math.cos(angle) * dist;
                    const ty = Math.sin(angle) * dist;

                    p.style.setProperty('--tx', `${tx}px`);
                    p.style.setProperty('--ty', `${ty}px`);

                    container.appendChild(p);
                    setTimeout(() => p.remove(), 420);
                }
            }, { passive: true });

            // Morph cursor types based on element hovers
            document.addEventListener('mouseover', (e) => {
                const el = e.target;
                if (!el) return;
                
                cursor.className = 'hud-cursor';

                if (el.closest('input[type="text"], input[type="email"], textarea')) {
                    cursor.classList.add('hovering-text');
                } else if (el.closest('.campaign-node-card, .cyber-skill-card')) {
                    cursor.classList.add('hovering-project');
                } else if (el.closest('a, button, .shortcut-icon, .tab-btn, .chip-btn, .achievement-card')) {
                    cursor.classList.add('hovering-link');
                }
            }, { passive: true });

            // Loop updates using requestAnimationFrame
            const updateCursor = () => {
                if (document.hidden) {
                    requestAnimationFrame(updateCursor);
                    return;
                }

                let destX = realMouseX;
                let destY = realMouseY;

                // 1. Magnetic Snapping Attract (only on small buttons/cards)
                if (magneticTarget) {
                    const rect = magneticTarget.getBoundingClientRect();
                    const cx = rect.left + rect.width / 2;
                    const cy = rect.top + rect.height / 2;
                    destX = realMouseX + (cx - realMouseX) * 0.35;
                    destY = realMouseY + (cy - realMouseY) * 0.35;
                }

                // 2. Dragging bypass interpolation (makes dragging windows immediate)
                if (window.systemOrchestrator && window.systemOrchestrator.draggingWindow) {
                    curX = realMouseX;
                    curY = realMouseY;
                } else {
                    // Fast follow interpolation (keeps cursor within 2-5 pixels)
                    curX += (destX - curX) * 0.85;
                    curY += (destY - curY) * 0.85;
                }

                cursor.style.transform = `translate3d(calc(${curX}px - 50%), calc(${curY}px - 50%), 0)`;

                requestAnimationFrame(updateCursor);
            };
            requestAnimationFrame(updateCursor);
        }
    }

    // ====================================================
    // 🎬 BOOTLOADER ANIMATION TIMERS
    // ====================================================
    runBootLoader() {
        const consoleLogsEl = document.getElementById('boot-console-logs');
        const fillBar = document.getElementById('boot-progress-fill');
        const percentText = document.getElementById('boot-progress-text');
        
        let logStep = 0;
        let progress = 0;
        
        // Print lines periodically
        const logInterval = setInterval(() => {
            if (logStep < this.bootLogs.length) {
                consoleLogsEl.innerHTML += `<div>> ${this.bootLogs[logStep]}</div>`;
                consoleLogsEl.scrollTop = consoleLogsEl.scrollHeight;
                window.sysAudioManager.playSynth('hover');
                logStep++;
            }
        }, 300);

        // Advance loading progress fill
        const progressInterval = setInterval(() => {
            if (progress < 100) {
                progress += Math.floor(Math.random() * 5) + 1;
                if (progress > 100) progress = 100;
                
                fillBar.style.width = `${progress}%`;
                percentText.innerText = `${String(progress).padStart(3, '0')}%`;
            } else {
                clearInterval(progressInterval);
                clearInterval(logInterval);
                this.completeBoot();
            }
        }, 120);
    }

    completeBoot() {
        document.querySelector('.boot-scanner-wrapper').classList.add('hidden');
        document.getElementById('boot-grant-panel').classList.remove('hidden');
        window.sysAudioManager.playSynth('success');
        
        document.getElementById('initialize-core-btn').addEventListener('click', () => {
            window.sysAudioManager.playSynth('boot');
            
            // Fade out boot screen, show scrolling landing page (GSAP)
            gsap.to("#boot-screen", {
                opacity: 0,
                duration: 0.8,
                onComplete: () => {
                    document.getElementById('boot-screen').style.display = 'none';
                    document.getElementById('boot-screen').classList.remove('active');
                    
                    const scroller = document.getElementById('cinematic-scrolling-container');
                    scroller.classList.remove('hidden');
                    
                    // Initialize Lenis and GSAP Scroll animations
                    this.initScrollerAndParallax();
                }
            });
        });
    }

    // ====================================================
    // 🍿 LENIS & GSAP PARALLAX ANIMATIONS
    // ====================================================
    initScrollerAndParallax() {
        // Register GSAP ScrollTrigger
        gsap.registerPlugin(ScrollTrigger);

        // Initialise Lenis smooth scroller
        window.lenisScroller = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true
        });

        function raf(time) {
            window.lenisScroller.raf(time);
            requestAnimationFrame(raf);
        }
        requestAnimationFrame(raf);

        // Connect Lenis to ScrollTrigger
        window.lenisScroller.on('scroll', ScrollTrigger.update);
        
        // 1. Hero text fade in
        gsap.from("#stage-hero h1", { opacity: 0, scale: 0.9, duration: 1.5, ease: "power4.out" });
        gsap.from("#stage-hero h2", { opacity: 0, y: 30, duration: 1.2, delay: 0.4 });
        gsap.from("#stage-hero p", { opacity: 0, y: 30, duration: 1.2, delay: 0.6 });

        // 2. Dossier card slide up on scroll (volumetric perspective shift)
        gsap.from("#stage-dossier .glass-panel", {
            scrollTrigger: {
                trigger: "#stage-dossier",
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            },
            opacity: 0.2,
            y: 120,
            scale: 0.92,
            rotationX: 10
        });

        // 3. Skills web cards stagger slide in
        gsap.from(".cyber-skill-card", {
            scrollTrigger: {
                trigger: "#stage-skills",
                start: "top 80%"
            },
            opacity: 0,
            y: 50,
            stagger: 0.15,
            duration: 1,
            ease: "power2.out"
        });

        // 4. Mission Campaign cards scaling stagger
        gsap.from(".campaign-node-card", {
            scrollTrigger: {
                trigger: "#stage-campaign",
                start: "top 85%"
            },
            opacity: 0,
            scale: 0.88,
            stagger: 0.15,
            duration: 0.8,
            ease: "back.out(1.7)"
        });
    }

    // ====================================================
    // 🖥 DUAL-MODE TRANSITIONAL BOOT TRIGGERS
    // ====================================================
    bootOSShell(callback) {
        window.sysAudioManager.playSynth('boot');
        
        // Glitch screen effect trigger
        document.body.classList.add('no-scroll');
        if (window.lenisScroller) window.lenisScroller.destroy(); // stop scrolling logic
        
        // GSAP sweep
        gsap.to("#cinematic-scrolling-container", {
            opacity: 0,
            scale: 0.95,
            duration: 0.6,
            onComplete: () => {
                document.getElementById('cinematic-scrolling-container').classList.add('hidden');
                
                const shell = document.getElementById('desktop-shell');
                shell.classList.remove('hidden');
                
                gsap.fromTo("#desktop-shell", 
                    { opacity: 0, scale: 1.05 },
                    { 
                        opacity: 1, 
                        scale: 1, 
                        duration: 0.6, 
                        onComplete: () => {
                            // Update values
                            this.animateStatsCount();
                            
                            // Load pre-default windows
                            this.openWindow('win-profile');
                            this.openWindow('win-skills');
                            
                            if (callback) callback();
                        }
                    }
                );
            }
        });
    }

    exitOSShell() {
        window.sysAudioManager.playSynth('click');
        
        gsap.to("#desktop-shell", {
            opacity: 0,
            scale: 1.05,
            duration: 0.6,
            onComplete: () => {
                document.getElementById('desktop-shell').classList.add('hidden');
                
                const scroller = document.getElementById('cinematic-scrolling-container');
                scroller.classList.remove('hidden');
                
                gsap.fromTo("#cinematic-scrolling-container",
                    { opacity: 0, scale: 0.95 },
                    { 
                        opacity: 1, 
                        scale: 1, 
                        duration: 0.6,
                        onComplete: () => {
                            document.body.classList.remove('no-scroll');
                            this.initScrollerAndParallax(); // rebind scroller
                        }
                    }
                );
            }
        });
    }

    animateStatsCount() {
        let currentPower = 0;
        const targetPower = 9999;
        const powerEl = document.getElementById('power-level-val');
        
        const count = () => {
            if (currentPower < targetPower) {
                currentPower += 150;
                if (currentPower > targetPower) currentPower = targetPower;
                if (powerEl) powerEl.innerText = String(currentPower).padStart(4, '0');
                requestAnimationFrame(count);
            }
        };
        count();
    }

    initClock() {
        const updateClock = () => {
            const clockEl = document.getElementById('live-system-clock');
            if (clockEl) {
                const now = new Date();
                const pad = (v) => String(v).padStart(2, '0');
                clockEl.innerText = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
            }
        };
        setInterval(updateClock, 1000);
        updateClock();
    }

    initRecruiterMode() {
        const recruiterMode = sessionStorage.getItem('recruiterMode') === 'true';
        const recBtn = document.getElementById('recruiter-toggle-btn');
        if (recruiterMode) {
            document.body.classList.add('recruiter-mode-active');
            if (recBtn) {
                recBtn.querySelector('.btn-text').innerText = 'RECRUITER MODE: ON';
            }
        }
    }

    initResumeControls() {
        // Fallback tab redirect on mobile viewports
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
        
        document.querySelectorAll('[data-open="win-resume"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (isMobile) {
                    e.preventDefault();
                    e.stopPropagation();
                    window.open('assets/pdf/resume.pdf', '_blank');
                }
            });
        });

        let zoom = 100;
        const zoomVal = document.getElementById('resume-zoom-val');
        const container = document.getElementById('resume-pdf-container');
        
        document.getElementById('resume-btn-zoom-in')?.addEventListener('click', () => {
            if (zoom < 200) {
                zoom += 10;
                if (zoomVal) zoomVal.innerText = `${zoom}%`;
                if (container) container.style.transform = `scale(${zoom / 100})`;
            }
        });
        
        document.getElementById('resume-btn-zoom-out')?.addEventListener('click', () => {
            if (zoom > 50) {
                zoom -= 10;
                if (zoomVal) zoomVal.innerText = `${zoom}%`;
                if (container) container.style.transform = `scale(${zoom / 100})`;
            }
        });
        
        document.getElementById('resume-btn-fullscreen')?.addEventListener('click', () => {
            const viewport = document.querySelector('.resume-pdf-viewport');
            if (viewport) {
                if (!document.fullscreenElement) {
                    viewport.requestFullscreen().catch(err => console.log(err));
                } else {
                    document.exitFullscreen();
                }
            }
        });
        
        document.getElementById('resume-btn-print')?.addEventListener('click', () => {
            let iframe = document.getElementById('resume-print-iframe');
            if (!iframe) {
                iframe = document.createElement('iframe');
                iframe.id = 'resume-print-iframe';
                iframe.style.position = 'absolute';
                iframe.style.width = '0px';
                iframe.style.height = '0px';
                iframe.style.border = 'none';
                iframe.src = 'assets/pdf/resume.pdf';
                document.body.appendChild(iframe);
            }
            
            // Print trigger
            iframe.onload = () => {
                try {
                    iframe.contentWindow.focus();
                    iframe.contentWindow.print();
                } catch (e) {
                    window.open('assets/pdf/resume.pdf', '_blank');
                }
            };
        });
    }

    // ====================================================
    // 🪟 WINDOW SHELL DRAG & DEPTH CONTROLLER
    // ====================================================
    setupWindowManager() {
        const windows = document.querySelectorAll('.window');
        
        windows.forEach(win => {
            const titlebar = win.querySelector('.window-titlebar');
            
            titlebar.addEventListener('mousedown', (e) => this.startDragging(e, win));
            win.addEventListener('mousedown', () => this.focusWindow(win));
            
            win.querySelector('.win-btn-close').addEventListener('click', (e) => {
                e.stopPropagation();
                win.classList.add('minimised');
            });
            
            win.querySelector('.win-btn-minimize').addEventListener('click', (e) => {
                e.stopPropagation();
                win.classList.add('minimised');
            });
        });
    }

    startDragging(e, win) {
        e.preventDefault();
        this.focusWindow(win);
        
        // Flag dragging state to disable cursor lag
        if (window.systemOrchestrator) window.systemOrchestrator.draggingWindow = true;
        
        let startX = e.clientX;
        let startY = e.clientY;
        
        let winLeft = win.offsetLeft;
        let winTop = win.offsetTop;
        
        let targetLeft = winLeft;
        let targetTop = winTop;
        let dragging = true;

        const updatePosition = () => {
            if (!dragging) return;
            
            // Boundary Snapping
            let finalLeft = targetLeft;
            let finalTop = targetTop;
            
            // Header Snapping (48px header)
            if (finalTop < 60) finalTop = 48;
            
            // Bottom bar Snapping (44px footer)
            const maxTop = window.innerHeight - win.offsetHeight - 44;
            if (finalTop > maxTop - 20) finalTop = maxTop;
            
            // Left Snapping
            if (finalLeft < 100 && finalLeft > 20) {
                finalLeft = 100; // Snap past shortcut icons
            } else if (finalLeft < 20) {
                finalLeft = 20;
            }
            
            // Right Snapping
            const maxLeft = window.innerWidth - win.offsetWidth - 20;
            if (finalLeft > maxLeft - 20) finalLeft = maxLeft;

            win.style.left = `${finalLeft}px`;
            win.style.top = `${finalTop}px`;
            
            requestAnimationFrame(updatePosition);
        };
        
        requestAnimationFrame(updatePosition);
        
        const dragMove = (moveEvent) => {
            const deltaX = moveEvent.clientX - startX;
            const deltaY = moveEvent.clientY - startY;
            
            targetLeft = winLeft + deltaX;
            targetTop = winTop + deltaY;
        };
        
        const dragEnd = () => {
            dragging = false;
            if (window.systemOrchestrator) window.systemOrchestrator.draggingWindow = false;
            document.removeEventListener('mousemove', dragMove);
            document.removeEventListener('mouseup', dragEnd);
        };
        
        document.addEventListener('mousemove', dragMove);
        document.addEventListener('mouseup', dragEnd);
    }

    focusWindow(win) {
        document.querySelectorAll('.window').forEach(w => w.classList.remove('active-focus'));
        win.classList.remove('minimised');
        win.classList.add('active-focus');
        this.activeWindow = win;
    }

    openWindow(id) {
        const win = document.getElementById(id);
        if (win) {
            this.focusWindow(win);
            
            if (id === 'win-skills' && window.skillTreeManager) {
                window.skillTreeManager.initTree();
            }
        }
    }

    // ====================================================
    // 🗺 MISSION DETAILS INJECTOR
    // ====================================================
    renderMissionDetails(id) {
        const pane = document.getElementById('mission-info-display');
        const data = MISSION_RECORDS[id];
        
        if (!pane || !data) return;
        
        let objectivesHtml = '';
        data.objectives.forEach(obj => {
            objectivesHtml += `<div class="objective-item"><i class="fa-solid fa-square-check"></i> <span>${obj}</span></div>`;
        });
        
        let actionBtnHtml = `<a href="${data.github}" target="_blank" class="hud-btn-rect"><i class="fa-brands fa-github"></i> REPO CODE</a>`;
        let simMountHtml = '';
        
        if (data.demo === '#sim') {
            simMountHtml = `<div id="mission-simulator-mount" style="margin-top: 15px;"></div>`;
            actionBtnHtml += `<button class="hud-btn-rect text-neon-cyan" id="mission-action-sim-anchor"><i class="fa-solid fa-microchip"></i> INITIATE VIRTUAL TEST</button>`;
        } else {
            actionBtnHtml += `<a href="${data.demo}" target="_blank" class="hud-btn-rect text-neon-pink"><i class="fa-solid fa-square-rss"></i> REPORT LOGS</a>`;
        }

        pane.innerHTML = `
            <div class="mission-title-header">
                <h2>MISSION 0${id}: ${data.title}</h2>
                <div class="tech-stack-row">${data.tech}</div>
            </div>
            <div class="mission-brief-block">
                <!-- Dashboard Mockup Showcase -->
                <div class="mission-mockup-showcase" style="width: 100%; border-radius: 4px; overflow: hidden; margin: 12px 0; border: 1.5px solid var(--hud-border); background: #000; box-shadow: 0 0 15px rgba(0, 240, 255, 0.15); cursor: pointer;" title="Click to view full image">
                    <img src="${data.image}" alt="${data.title} Mockup" style="width: 100%; height: auto; display: block; object-fit: contain; transition: transform 0.3s ease;" class="mission-mockup-img">
                </div>
                <p class="mission-lore font-mono" style="margin-top: 15px;">${data.lore}</p>
                <div class="mission-objectives">
                    <h4 class="font-mono text-neon-purple" style="font-size:10px; margin-bottom:10px; letter-spacing:1px;">TACTICAL OBJECTIVES</h4>
                    ${objectivesHtml}
                </div>
                ${simMountHtml}
                <div class="mission-action-row">
                    ${actionBtnHtml}
                </div>
            </div>
        `;

        // Click handler to zoom/open mockup
        const mockupShow = pane.querySelector('.mission-mockup-showcase');
        const mockupImg = pane.querySelector('.mission-mockup-img');
        if (mockupShow && mockupImg) {
            mockupShow.addEventListener('mouseenter', () => {
                mockupImg.style.transform = 'scale(1.05)';
            });
            mockupShow.addEventListener('mouseleave', () => {
                mockupImg.style.transform = 'scale(1)';
            });
            mockupShow.addEventListener('click', () => {
                window.open(data.image, '_blank');
            });
        }

        pane.querySelectorAll('a, button').forEach(el => {
            el.addEventListener('mouseenter', () => window.sysAudioManager.playSynth('hover'));
            el.addEventListener('click', () => window.sysAudioManager.playSynth('click'));
        });

        if (data.demo === '#sim') {
            window.initResumeSimulator('mission-simulator-mount');
            
            pane.querySelector('#mission-action-sim-anchor').addEventListener('click', () => {
                const scanBtn = pane.querySelector('#sim-start-scan-btn');
                if (scanBtn) scanBtn.click();
            });
        }
    }

    // ====================================================
    // 🏆 MISSION COMPLETE OVERLAY POPUPS
    // ====================================================
    triggerMissionComplete() {
        const mcModal = document.getElementById('mission-complete-modal');
        if (mcModal) {
            mcModal.classList.remove('hidden');
            window.sysAudioManager.playSynth('success');
            
            // Increment Level Up XP values
            const powerEl = document.getElementById('power-level-val');
            this.powerLevel += 5000;
            if (powerEl) powerEl.innerText = String(this.powerLevel);
        }
    }

    // ====================================================
    // 🏆 ACHIEVEMENTS DECRYPTION TIMELINES
    // ====================================================
    decryptAchievement(card) {
        const id = card.getAttribute('data-id');
        const overlay = document.getElementById('achievement-showcase-panel');
        const decryptedTitle = document.getElementById('decrypted-title');
        const decryptedSub = document.getElementById('decrypted-sub');
        const imgHolder = document.getElementById('decrypted-image-holder');
        
        if (!overlay) return;
        
        let title = '';
        let details = '';
        let credentials = '';
        let imgSrc = '';
        
        if (id === 'infosys') {
            title = "Infosys Springboard";
            details = "Java Full Stack Developer Validation";
            credentials = "UUID: INF-827-SPRING-JVM";
            imgSrc = 'images/certificate1.png';
        } else if (id === 'deloitte') {
            title = "Deloitte Simulation";
            details = "Solutions Architecture Job Simulation Badge";
            credentials = "UUID: DEL-ARCH-404-SIM-COMPLETE";
            imgSrc = 'images/certificate2.png';
        } else if (id === 'planetspark') {
            title = "PlanetSpark Speaking";
            details = "Credential in Public Speaking & Eloquence";
            credentials = "UUID: PLK-SPEAK-ELOC-101";
            imgSrc = 'images/certificate3.png';
        } else if (id === 'hacker') {
            title = "Breach Protocol Master";
            details = "Matrix Decryption & Hacking Grid Bypassed";
            credentials = "UUID: HCK-BREACH-PROTO-999";
            imgSrc = 'images/hero.jpg';
        }
        
        decryptedTitle.innerText = title.toUpperCase();
        decryptedSub.innerText = details;
        
        imgHolder.innerHTML = `
            <div class="certificate-img-wrapper" style="position: relative; overflow: hidden; border: 1.5px solid var(--neon-cyan); border-radius: 4px; box-shadow: 0 0 20px rgba(0, 240, 255, 0.25); max-width: 100%; max-height: 220px; background: #000; display: flex; justify-content: center; align-items: center; cursor: pointer; margin: 15px 0;">
                <img src="${imgSrc}" alt="${title}" style="max-width: 100%; max-height: 100%; object-fit: contain; transition: transform 0.4s ease;" class="cert-thumbnail">
                <div class="zoom-icon-hud" style="position: absolute; bottom: 8px; right: 8px; font-size: 10px; color: #fff; background: rgba(0,0,0,0.6); padding: 3px 6px; border: 1px solid var(--hud-border); border-radius: 2px;">
                    <i class="fa-solid fa-magnifying-glass-plus"></i> CLICK TO ZOOM
                </div>
            </div>
            <div class="font-mono" style="font-size:10px; color:var(--neon-purple); margin-top:5px;">${credentials}</div>
        `;
        
        // Add zoom click handler to certificate modal
        const wrapper = imgHolder.querySelector('.certificate-img-wrapper');
        const img = imgHolder.querySelector('.cert-thumbnail');
        if (wrapper && img) {
            wrapper.addEventListener('mouseenter', () => {
                img.style.transform = 'scale(1.08)';
            });
            wrapper.addEventListener('mouseleave', () => {
                img.style.transform = 'scale(1)';
            });
            wrapper.addEventListener('click', () => {
                window.open(imgSrc, '_blank');
            });
        }
        
        overlay.classList.remove('hidden');
        window.sysAudioManager.playSynth('success');
        
        card.classList.remove('locked');
        const cardImg = card.querySelector('.badge-icon-box img');
        if (cardImg) {
            cardImg.style.filter = 'none';
        }
        card.querySelector('.badge-unlock-btn').innerHTML = `<i class="fa-solid fa-lock-open"></i> REPRINTS DECRYPTED`;
        card.querySelector('.badge-unlock-btn').className = 'badge-unlock-btn text-neon-green';
        
        this.powerLevel += 2800;
        const powerEl = document.getElementById('power-level-val');
        if (powerEl) powerEl.innerText = String(this.powerLevel).padStart(4, '0');
        
        const levelVal = document.getElementById('hud-level-val');
        if (levelVal) {
            levelVal.innerText = '05';
            levelVal.className = 'capsule-val text-neon-cyan pulsing';
        }
    }

    // ====================================================
    // 🛰 COMMS FORM SUBMISSION SIMULATIONS
    // ====================================================
    transmitCommsForm() {
        const form = document.getElementById('hud-comms-form');
        const resp = document.getElementById('form-comms-response');
        const name = document.getElementById('contact-name').value;
        
        if (!form || !resp) return;
        
        resp.classList.remove('hidden');
        resp.innerText = "CALCULATING RADAR SIGNAL VECTOR...";
        resp.style.color = "var(--neon-cyan)";
        window.sysAudioManager.playSynth('scan');
        
        setTimeout(() => {
            resp.innerText = `TRANSMITTING INTEL PACKET FOR SARAYU E...`;
            resp.style.color = "var(--neon-purple)";
            window.sysAudioManager.playSynth('click');
            
            setTimeout(() => {
                resp.innerText = `TRANSMISSION OK. COMMANDER ${name.toUpperCase()} HQ LINK ESTABLISHED!`;
                resp.style.color = "var(--neon-green)";
                window.sysAudioManager.playSynth('success');
                
                form.reset();
            }, 1500);
        }, 1200);
    }

    // ====================================================
    // 🖥 SYSTEM BASH TERMINAL ENGINE (AUTOCOMPLETE & HISTORY)
    // ====================================================
    setupTerminal() {
        const input = document.getElementById('terminal-input');
        const history = document.getElementById('terminal-history');
        
        if (!input || !history) return;
        
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const cmd = input.value.trim().toLowerCase();
                input.value = '';
                
                if (cmd !== '') {
                    // Push to history
                    this.terminalHistoryArr.push(cmd);
                    if (this.terminalHistoryArr.length > 30) this.terminalHistoryArr.shift();
                }
                this.terminalHistoryIdx = this.terminalHistoryArr.length;
                
                const promptText = this.hackingMode ? 'hack_breach@sarayu_exe:~$' : 'guest@sarayu_exe:~$';
                const promptColor = this.hackingMode ? 'var(--neon-green)' : 'var(--neon-purple)';
                history.innerHTML += `<div><span class="prompt-text" style="color:${promptColor}">${promptText}</span> ${cmd}</div>`;
                
                if (this.hackingMode) {
                    this.handleHackingInput(cmd, history);
                } else {
                    this.executeTerminalCommand(cmd, history);
                }
                window.sysAudioManager.playSynth('click');
            } 
            else if (e.key === 'Tab') {
                // Tab Autocomplete
                e.preventDefault();
                const text = input.value.trim().toLowerCase();
                if (text === '') return;
                
                const match = this.terminalKeywords.find(k => k.startsWith(text));
                if (match) {
                    input.value = match;
                    window.sysAudioManager.playSynth('hover');
                }
            }
            else if (e.key === 'ArrowUp') {
                // History Backwards
                e.preventDefault();
                if (this.terminalHistoryIdx > 0) {
                    this.terminalHistoryIdx--;
                    input.value = this.terminalHistoryArr[this.terminalHistoryIdx];
                }
            }
            else if (e.key === 'ArrowDown') {
                // History Forwards
                e.preventDefault();
                if (this.terminalHistoryIdx < this.terminalHistoryArr.length - 1) {
                    this.terminalHistoryIdx++;
                    input.value = this.terminalHistoryArr[this.terminalHistoryIdx];
                } else {
                    this.terminalHistoryIdx = this.terminalHistoryArr.length;
                    input.value = '';
                }
            }
        });
    }

    executeTerminalCommand(cmd, history) {
        let output = '';
        
        if (cmd === 'help') {
            output = `
AVAILABLE CODES FOR SYS-CORE:
- help       : display operational bash codes.
- about      : parse bio parameters for Sarayu E.
- skills     : index technical ranking databases.
- projects   : retrieve tactical mission records.
- contact    : compile secure transceiver links.
- clear      : reset bash monitor display.
- game       : override visual color themes.
- ai         : launch speech audio synthesis.
            `;
        } 
        else if (cmd === 'about' || cmd === 'profile') {
            output = `
BIOLOGICAL LOGS — SARAYU E
DEGREE   : B.Tech Computer Science & Business Systems
GUILD    : VSB Engineering College
LOCATION : Karur, Tamil Nadu (10.96N, 78.07E)
SUMMARY  : Agentic AI builder and backend systems integrator.
            `;
            this.openWindow('win-profile');
        }
        else if (cmd === 'skills') {
            output = `
COMPILED Competencies:
- Core Languages : Java (Master), Python (Expert), C (Proficient)
- AI Reasoning   : Gemini, Claude, Agentic Architecture, ChatGPT
- Frontend HUD   : HTML5, CSS3, Javascript (ES6)
- Core Databases : Flask, Node.js, MySQL, MongoDB
- Cloud / Git    : AWS Cloud, Git, Github repositories
            `;
            this.openWindow('win-skills');
        }
        else if (cmd === 'projects' || cmd === 'missions') {
            output = `
TACTICAL MISSION LOGS AVAILABLE:
- Mission 01: Resume Screening Agent (Active simulation)
- Mission 02: Weekend Allowance AI System
- Mission 03: Audio Visual Synchronization Engine
- Mission 04: Blockchain Skill Credentials
            `;
            this.openWindow('win-missions');
        }
        else if (cmd === 'contact') {
            output = `
ESTABLISHING DIRECT SIGNAL CHANNELS:
- EMAIL   : sarayu100406@gmail.com
- SEC-LINE: +91 93421 78511
- GITHUB  : https://github.com/Sarayu76
- LINKEDIN: https://www.linkedin.com/in/sarayu-e-001558322
            `;
            this.openWindow('win-contact');
        }
        else if (cmd === 'clear') {
            history.innerHTML = '';
            return;
        }
        else if (cmd === 'game' || cmd === 'theme') {
            const overrideMsg = this.cycleThemes();
            output = `[WARNING] OVERRIDING THEME VECTORS: ${overrideMsg}`;
        }
        else if (cmd === 'hack') {
            output = `[SYSTEM] Bypassing operational kernel controls... Initiating decryption matrix...`;
            setTimeout(() => {
                this.initTerminalHackGame(history);
            }, 800);
        }
        else if (cmd === 'ai') {
            output = `[SYSTEM] summoning JARVIS modules...`;
            if (window.jarvisAssistant) window.jarvisAssistant.expand();
        }
        else if (cmd === '') {
            return;
        }
        else {
            output = `bash: command not found: ${cmd}. Type 'help' for configurations.`;
            window.sysAudioManager.playSynth('error');
        }
        
        history.innerHTML += `<div style="white-space: pre-wrap; margin-bottom:8px;">${output}</div>`;
        const screen = document.getElementById('terminal-screen');
        if (screen) screen.scrollTop = screen.scrollHeight;
    }

    // ====================================================
    // 🧬 SECRET EASTER EGGS SCANNER (CHEAT LOGIC)
    // ====================================================
    handleKeypress(e) {
        if (e.key === this.konamiCode[this.konamiIndex]) {
            this.konamiIndex++;
            if (this.konamiIndex === this.konamiCode.length) {
                this.konamiIndex = 0;
                this.triggerCheatEasterEgg();
            }
        } else {
            this.konamiIndex = 0;
        }

        if (!this.typedBuffer) this.typedBuffer = '';
        this.typedBuffer += e.key.toLowerCase();
        if (this.typedBuffer.length > 10) this.typedBuffer = this.typedBuffer.slice(-10);

        if (this.typedBuffer.endsWith('game')) {
            this.toggleSecretTheme();
        } else if (this.typedBuffer.endsWith('ai')) {
            if (window.jarvisAssistant) window.jarvisAssistant.expand();
        }
    }

    triggerCheatEasterEgg() {
        window.sysAudioManager.playSynth('unlock');
        alert("👑 CHEAT DECRYPT SUCCESSFUL!\nWelcome Director Recruiter. Systems operating at maximum capacity. Gained level 99 developer access.");
        
        const lvlEl = document.getElementById('hud-level-val');
        if (lvlEl) {
            lvlEl.innerText = '99';
            lvlEl.className = 'capsule-val text-neon-cyan pulsing';
        }
        
        this.powerLevel = 99999;
        const powerEl = document.getElementById('power-level-val');
        if (powerEl) powerEl.innerText = String(this.powerLevel);
    }

    toggleSecretTheme() {
        this.cycleThemes();
    }

    cycleThemes() {
        this.themeIndex = (this.themeIndex + 1) % 4;
        const root = document.documentElement;
        window.sysAudioManager.playSynth('success');

        if (this.themeIndex === 0) {
            // Default Neon Blue/Purple
            root.style.setProperty('--neon-blue', '#00f0ff');
            root.style.setProperty('--neon-purple', '#9d00ff');
            root.style.setProperty('--neon-pink', '#ff0055');
            root.style.setProperty('--neon-cyan', '#00e5ff');
            root.style.setProperty('--hud-border', 'rgba(0, 240, 255, 0.22)');
            return "DEFAULT NEON VECTORS LOADED.";
        } else if (this.themeIndex === 1) {
            // Crimson Gold (Valorant)
            root.style.setProperty('--neon-blue', '#ff0055');
            root.style.setProperty('--neon-purple', '#ffd700');
            root.style.setProperty('--neon-pink', '#ffffff');
            root.style.setProperty('--neon-cyan', '#ff4d00');
            root.style.setProperty('--hud-border', 'rgba(255, 0, 85, 0.35)');
            return "CRIMSON GOLD OVERRIDE LINKED.";
        } else if (this.themeIndex === 2) {
            // Matrix Green (Hacker)
            root.style.setProperty('--neon-blue', '#39ff14');
            root.style.setProperty('--neon-purple', '#006600');
            root.style.setProperty('--neon-pink', '#00ff00');
            root.style.setProperty('--neon-cyan', '#adff2f');
            root.style.setProperty('--hud-border', 'rgba(57, 255, 20, 0.25)');
            return "MATRIX CHROME EMULATION ONLINE.";
        } else if (this.themeIndex === 3) {
            // Amber Orange (Cyberpunk 2077)
            root.style.setProperty('--neon-blue', '#ff8800');
            root.style.setProperty('--neon-purple', '#ff3300');
            root.style.setProperty('--neon-pink', '#ffff00');
            root.style.setProperty('--neon-cyan', '#ffaa00');
            root.style.setProperty('--hud-border', 'rgba(255, 136, 0, 0.28)');
            return "AMBER APOCALYPTIC DESERT PROTOCOL RESUMED.";
        }
    }

    initTerminalHackGame(history) {
        this.hackingMode = true;
        this.hackAttempts = 3;
        
        // Update input prompt text in GUI
        const promptEl = document.querySelector('.terminal-input-line .prompt-text');
        if (promptEl) {
            promptEl.innerText = 'hack_breach@sarayu_exe:~$';
            promptEl.style.color = 'var(--neon-green)';
        }

        const log = `
<div class="text-neon-green font-mono" style="margin-bottom:8px; line-height: 1.4;">
====================================================
🛡️ COBALT BREACH PROTOCOL INITIALIZING...
====================================================
TARGET SEQUENCE: [7A] [E9] [FF]

HEX MATRIX CORE:
[1C]  [E9]  [7A]  [FF]
[E9]  [7A]  [FF]  [1C]
[7A]  [1C]  [E9]  [FF]

Decrypt segments by typing the sequence (e.g. 7a e9 ff):
Attempts remaining: 3
====================================================</div>
        `;
        history.innerHTML += log;
        const screen = document.getElementById('terminal-screen');
        if (screen) screen.scrollTop = screen.scrollHeight;
        window.sysAudioManager.playSynth('scan');
    }

    handleHackingInput(cmd, history) {
        const cleanCmd = cmd.replace(/\s+/g, '').toLowerCase();
        if (cleanCmd === '7ae9ff') {
            this.hackingMode = false;
            const promptEl = document.querySelector('.terminal-input-line .prompt-text');
            if (promptEl) {
                promptEl.innerText = 'guest@sarayu_exe:~$';
                promptEl.style.color = 'var(--neon-purple)';
            }
            
            // Decrypt card
            const hackCard = document.querySelector('.achievement-card[data-id="hacker"]');
            if (hackCard) {
                hackCard.classList.remove('locked');
                const badgeBox = hackCard.querySelector('.badge-icon-box');
                badgeBox.style.borderColor = 'var(--neon-green)';
                badgeBox.querySelector('i').style.textShadow = '0 0 15px var(--neon-green)';
                hackCard.querySelector('.badge-unlock-btn').innerHTML = `<i class="fa-solid fa-lock-open"></i> REPRINTS DECRYPTED`;
                hackCard.querySelector('.badge-unlock-btn').className = 'badge-unlock-btn text-neon-green';
                
                // Trigger colors
                const cardImg = badgeBox.querySelector('i');
                if (cardImg) cardImg.style.filter = 'none';
            }

            this.powerLevel += 10000;
            const powerEl = document.getElementById('power-level-val');
            if (powerEl) powerEl.innerText = String(this.powerLevel);

            const levelVal = document.getElementById('hud-level-val');
            if (levelVal) {
                levelVal.innerText = '99';
                levelVal.className = 'capsule-val text-neon-green pulsing';
            }

            window.sysAudioManager.playSynth('success');
            
            history.innerHTML += `<div class="text-neon-green font-mono" style="margin-bottom:8px; line-height: 1.4;">
====================================================
[SUCCESS] BREACH OK. ACCESS GRANTED.
====================================================
- System level elevated to LVL 99 (Hacker Master).
- Gained +10,000 EXP.
- Unlocked Achievement "Breach Protocol".
====================================================</div>`;
        } else {
            window.sysAudioManager.playSynth('error');
            this.hackAttempts--;
            if (this.hackAttempts <= 0) {
                this.hackingMode = false;
                const promptEl = document.querySelector('.terminal-input-line .prompt-text');
                if (promptEl) {
                    promptEl.innerText = 'guest@sarayu_exe:~$';
                    promptEl.style.color = 'var(--neon-purple)';
                }
                history.innerHTML += `<div class="text-neon-pink font-mono" style="margin-bottom:8px; line-height: 1.4;">
====================================================
[CRITICAL] ACCESS DENIED. LOCKOUT INITIALIZED.
====================================================</div>`;
            } else {
                history.innerHTML += `<div class="text-neon-pink font-mono" style="margin-bottom:8px;">
[ERROR] BAD KEY SEGMENT. Attempts remaining: ${this.hackAttempts}</div>`;
            }
        }
        const screen = document.getElementById('terminal-screen');
        if (screen) screen.scrollTop = screen.scrollHeight;
    }
}

// Instantiate orchestrator on DOM load
window.addEventListener('DOMContentLoaded', () => {
    window.systemOrchestrator = new SystemOrchestrator();
});
