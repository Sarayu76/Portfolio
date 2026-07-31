/* ====================================================
   🤖 JARVIS ASSISTANT CHAT & DIALOGUE LOGIC (AAA UPGRADE)
   ==================================================== */

class JarvisAssistant {
    constructor() {
        this.widget = document.getElementById('ai-assistant-widget');
        this.orb = document.getElementById('jarvis-orb');
        this.closeBtn = document.getElementById('jarvis-close-btn');
        this.messagesContainer = document.getElementById('jarvis-messages-container');
        this.chipsPanel = document.getElementById('jarvis-chips-panel');
        
        // Input text fields
        this.textInput = document.getElementById('jarvis-text-input');
        this.sendBtn = document.getElementById('jarvis-send-btn');
        
        if (!this.widget || !this.orb) return;
        
        this.speaking = false;
        this.thinking = false;
        this.bindEvents();
    }

    bindEvents() {
        // Toggle expansion
        this.orb.addEventListener('click', () => {
            if (this.widget.classList.contains('jarvis-collapsed')) {
                this.expand();
            } else {
                this.collapse();
            }
        });

        this.closeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.collapse();
        });

        // Click chips actions
        this.chipsPanel.addEventListener('click', (e) => {
            const btn = e.target.closest('.chip-btn');
            if (!btn) return;
            
            const action = btn.getAttribute('data-action');
            this.handleAction(action);
        });

        // Text input event listeners
        if (this.textInput && this.sendBtn) {
            this.sendBtn.addEventListener('click', () => {
                const text = this.textInput.value;
                this.textInput.value = '';
                this.handleUserInputText(text);
            });

            this.textInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    const text = this.textInput.value;
                    this.textInput.value = '';
                    this.handleUserInputText(text);
                }
            });

            // Prevent closing widget when typing in input
            this.textInput.addEventListener('click', (e) => {
                e.stopPropagation();
            });
        }
    }

    expand() {
        this.widget.className = 'jarvis-expanded';
        if (window.sysAudioManager) window.sysAudioManager.playSynth('click');
        this.speak("Systems fully operational. Welcome commander. Pre-configuring telemetry paths. Type queries or use options below to navigate.");
    }

    collapse() {
        this.widget.className = 'jarvis-collapsed';
        if (window.sysAudioManager) window.sysAudioManager.playSynth('hover');
    }

    setOrbState(state) {
        const rings = this.orb.querySelectorAll('.orb-layer');
        
        // Reset styles
        rings.forEach(r => {
            r.style.animationDuration = '';
            r.classList.remove('pulsing');
            r.style.transform = '';
        });
        
        if (state === 'thinking') {
            rings.forEach(r => {
                r.style.animationDuration = '1s'; // spin faster
                r.style.borderColor = 'var(--neon-pink)';
            });
            this.orb.querySelector('.orb-status-text').innerText = 'AI: COMPU';
        } else if (state === 'speaking') {
            rings.forEach(r => {
                r.classList.add('pulsing');
                r.style.borderColor = 'var(--neon-cyan)';
            });
            this.orb.querySelector('.orb-status-text').innerText = 'AI: SPEAK';
        } else {
            rings.forEach(r => {
                r.style.borderColor = ''; // reset
            });
            this.orb.querySelector('.orb-status-text').innerText = 'AI: ONLINE';
        }
    }

    speak(text) {
        if (this.speaking) return;
        this.speaking = true;
        this.setOrbState('speaking');
        
        // Inject message div
        const msgDiv = document.createElement('div');
        msgDiv.className = 'assistant-speech-bubble font-mono';
        msgDiv.innerHTML = `<span class="jarvis-log-tag">[JARVIS // OUTPUT]</span> <span class="typing-target"></span>`;
        this.messagesContainer.appendChild(msgDiv);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
        
        const target = msgDiv.querySelector('.typing-target');
        let index = 0;
        
        if (window.sysAudioManager) window.sysAudioManager.playSynth('type');
        
        const typeChar = () => {
            if (index < text.length) {
                target.innerHTML += text[index];
                index++;
                this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
                setTimeout(typeChar, 15); // Fast type typing speed
            } else {
                this.speaking = false;
                this.setOrbState('idle');
            }
        };
        
        typeChar();
    }

    handleAction(action) {
        if (this.speaking || this.thinking) return;
        
        this.thinking = true;
        this.setOrbState('thinking');
        
        // Add User query bubble
        const userDiv = document.createElement('div');
        userDiv.className = 'assistant-speech-bubble font-mono';
        userDiv.style.alignSelf = 'flex-start';
        userDiv.style.background = 'rgba(189, 0, 255, 0.04)';
        userDiv.style.borderColor = 'rgba(189, 0, 255, 0.1)';
        userDiv.innerHTML = `<span class="jarvis-log-tag" style="color:var(--neon-cyan)">[USER // QUERY]</span> Execute command: ${action.toUpperCase()}`;
        this.messagesContainer.appendChild(userDiv);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
        
        if (window.sysAudioManager) window.sysAudioManager.playSynth('hover');

        setTimeout(() => {
            this.thinking = false;
            
            if (action === 'intro') {
                this.speak("Commander Sarayu E is a Full Stack Developer & Agentic AI Engineer. Adjusting scroll parameters to profile dossier.");
                this.scrollViewport('#stage-dossier');
            } else if (action === 'projects') {
                this.speak("Aligning telemetry cameras to tactical mission logs. Projects map is loaded.");
                this.scrollViewport('#stage-campaign');
            } else if (action === 'resume') {
                this.speak("Decrypting resume files... Opening custom reader.");
                if (window.systemOrchestrator) window.systemOrchestrator.openWindow('win-resume');
            } else if (action === 'unlock') {
                this.speak("Secure achievements decrypted inside ACHIEVEMENTS.db. Boost your power metrics by confirming cert badges.");
                if (window.systemOrchestrator) window.systemOrchestrator.openWindow('win-achievements');
            }
        }, 800);
    }

    handleUserInputText(text) {
        if (this.speaking || this.thinking) return;
        const query = text.trim();
        if (query === '') return;

        this.thinking = true;
        this.setOrbState('thinking');

        // Add User query bubble
        const userDiv = document.createElement('div');
        userDiv.className = 'assistant-speech-bubble font-mono';
        userDiv.style.alignSelf = 'flex-start';
        userDiv.style.background = 'rgba(189, 0, 255, 0.04)';
        userDiv.style.borderColor = 'rgba(189, 0, 255, 0.1)';
        userDiv.innerHTML = `<span class="jarvis-log-tag" style="color:var(--neon-cyan)">[USER // QUERY]</span> ${query}`;
        this.messagesContainer.appendChild(userDiv);
        this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;

        if (window.sysAudioManager) window.sysAudioManager.playSynth('hover');

        const normalized = query.toLowerCase();

        setTimeout(() => {
            this.thinking = false;

            if (normalized.includes('who are you') || normalized.includes('introduce') || normalized.includes('about')) {
                this.speak("I am JARVIS, the tactical AI assistant for Sarayu E. Sarayu E is a Full Stack Developer & Agentic AI Engineer building autonomous software interfaces.");
                this.scrollViewport('#stage-dossier');
            } else if (normalized.includes('contact') || normalized.includes('details') || normalized.includes('phone') || normalized.includes('email') || normalized.includes('mobile')) {
                this.speak("Commander Sarayu E contact coordinates decrypted: \n- Email: sarayu100406@gmail.com\n- Phone: +91 93421 78511\n- GitHub: https://github.com/Sarayu76\n- LinkedIn: https://www.linkedin.com/in/sarayu-e-001558322");
                if (window.systemOrchestrator) window.systemOrchestrator.openWindow('win-contact');
            } else if (normalized.includes('github') || normalized.includes('git')) {
                this.speak("Accessing Sarayu E's tactical GitHub archive at https://github.com/Sarayu76...");
                setTimeout(() => {
                    window.open('https://github.com/Sarayu76', '_blank');
                }, 800);
            } else if (normalized.includes('linkedin') || normalized.includes('link')) {
                this.speak("Establishing communication signal to Sarayu E's LinkedIn network at https://www.linkedin.com/in/sarayu-e-001558322...");
                setTimeout(() => {
                    window.open('https://www.linkedin.com/in/sarayu-e-001558322', '_blank');
                }, 800);
            } else if (normalized.includes('project') || normalized.includes('mission')) {
                this.speak("Opening the Missions log database index mapping projects.");
                this.scrollViewport('#stage-campaign');
            } else if (normalized.includes('resume') || normalized.includes('cv')) {
                this.speak("Accessing resume dossier. Opening custom viewer.");
                if (window.systemOrchestrator) window.systemOrchestrator.openWindow('win-resume');
            } else {
                this.speak("Operational logic check complete. Try asking 'who are you', 'contact', 'github', or 'linkedin' for details.");
            }
        }, 800);
    }

    scrollViewport(targetSelector) {
        // Return if OS shell is active (scrolling is locked)
        const shell = document.getElementById('desktop-shell');
        if (shell && !shell.classList.contains('hidden')) {
            // OS Mode is active, open corresponding app instead
            if (targetSelector === '#stage-dossier') window.systemOrchestrator.openWindow('win-profile');
            if (targetSelector === '#stage-campaign') window.systemOrchestrator.openWindow('win-missions');
            return;
        }

        const target = document.querySelector(targetSelector);
        if (target && window.lenisScroller) {
            window.lenisScroller.scrollTo(target, {
                duration: 1.0,
                easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) // Easing OutExpo
            });
        }
    }
}

// Initialise when DOM loaded
window.addEventListener('DOMContentLoaded', () => {
    window.jarvisAssistant = new JarvisAssistant();
});
