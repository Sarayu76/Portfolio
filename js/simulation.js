/* ====================================================
   🧠 INTERACTIVE RESUME SCREENING SIMULATOR (CHART UPGRADE)
   ==================================================== */

class ResumeSimulator {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        
        this.scanning = false;
        this.chart = null;
        this.logIndex = 0;
        
        this.logs = [
            { type: 'sys', txt: '[SYSTEM] Initializing cognitive parsing cluster...' },
            { type: 'sys', txt: '[SYSTEM] Establishing security tunnels...' },
            { type: 'info', txt: '[OCR] Document converted: payload 3,420 bytes.' },
            { type: 'scan', txt: '[MATCH] Token [Java] -> Matches (Rank: 95/100)' },
            { type: 'scan', txt: '[MATCH] Token [Python] -> Matches (Rank: 88/100)' },
            { type: 'scan', txt: '[MATCH] Token [Agentic AI] -> Matches (Rank: 99/100)' },
            { type: 'scan', txt: '[MATCH] Token [Flask/Node] -> Matches (Rank: 85/100)' },
            { type: 'scan', txt: '[MATCH] Token [MongoDB/SQL] -> Matches (Rank: 88/100)' },
            { type: 'process', txt: '[EVAL] Correlating certification signatures...' },
            { type: 'success', txt: '[DECISION] Congruence profile exceeds threshold (+95%)' },
            { type: 'sys', txt: '[SYSTEM] Finalizing suitability metrics report...' }
        ];

        this.render();
        this.initChart();
    }

    render() {
        this.container.innerHTML = `
            <div class="simulator-panel glass-panel">
                <div class="simulator-header">
                    <span class="font-mono text-neon-cyan"><i class="fa-solid fa-microchip"></i> DECISION PIPELINE: STANDBY</span>
                    <span class="ping-indicator"><span class="ping-light pulsing"></span> PORTAL READY</span>
                </div>
                
                <div class="simulator-grid">
                    <!-- Console Logs Side -->
                    <div class="sim-console-side">
                        <div class="sim-console-screen font-mono" id="sim-log-screen">
                            <div class="text-neon-cyan">> AI Parsing Engine standby.</div>
                            <div>> Click Dispatch Agent to analyze the dossier.</div>
                        </div>
                        <button class="hud-btn-rect text-neon-cyan" id="sim-start-scan-btn" style="margin-top: 10px;">
                            <i class="fa-solid fa-play"></i> DISPATCH ANALYTICS AGENT
                        </button>
                    </div>
                    
                    <!-- Chart & Gauge Side -->
                    <div class="sim-hud-side">
                        <div style="width: 140px; height: 140px; position:relative;">
                            <canvas id="sim-chart-canvas"></canvas>
                        </div>
                        <div class="sim-radial-gauge" id="sim-progress-gauge">
                            <div class="gauge-sweep-indicator" id="sim-sweep-hud"></div>
                            <div class="gauge-val-display" id="sim-percentage-display">00%</div>
                            <div class="scanner-beam-line" id="sim-beam-line"></div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        this.bindEvents();
    }

    initChart() {
        const ctx = this.container.querySelector('#sim-chart-canvas').getContext('2d');
        
        // Advanced neon color themes for Chart
        this.chart = new Chart(ctx, {
            type: 'radar',
            data: {
                labels: ['AI Core', 'OOP (Java)', 'APIs', 'DB Nodes', 'Cloud/Git'],
                datasets: [{
                    label: 'Match Value',
                    data: [0, 0, 0, 0, 0], // Start at 0, animate upwards
                    backgroundColor: 'rgba(0, 240, 255, 0.2)',
                    borderColor: '#00f0ff',
                    borderWidth: 2,
                    pointBackgroundColor: '#bd00ff',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: '#bd00ff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    r: {
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        angleLines: { color: 'rgba(255, 255, 255, 0.08)' },
                        pointLabels: {
                            color: '#708090',
                            font: { family: 'Share Tech Mono', size: 9 }
                        },
                        ticks: { display: false },
                        suggestedMin: 0,
                        suggestedMax: 100
                    }
                }
            }
        });
    }

    bindEvents() {
        const btn = this.container.querySelector('#sim-start-scan-btn');
        if (btn) {
            btn.addEventListener('click', () => this.startScanning());
        }
    }

    startScanning() {
        if (this.scanning) return;
        this.scanning = true;
        
        const logScreen = this.container.querySelector('#sim-log-screen');
        const pctDisplay = this.container.querySelector('#sim-percentage-display');
        const sweepHud = this.container.querySelector('#sim-sweep-hud');
        const beamLine = this.container.querySelector('#sim-beam-line');
        const gaugePanel = this.container.querySelector('#sim-progress-gauge');
        const startBtn = this.container.querySelector('#sim-start-scan-btn');
        
        // Reset states
        logScreen.innerHTML = '<div class="text-neon-pink">> Dispatching agent threads...</div>';
        pctDisplay.innerText = '00%';
        pctDisplay.className = 'gauge-val-display text-neon-cyan';
        gaugePanel.classList.remove('complete');
        startBtn.style.pointerEvents = 'none';
        startBtn.style.opacity = '0.5';
        
        // Reset chart data
        this.chart.data.datasets[0].data = [0, 0, 0, 0, 0];
        this.chart.update();
        
        beamLine.classList.add('scanning');
        sweepHud.style.animation = 'rotate-clockwise 1.2s linear infinite';
        
        if (window.sysAudioManager) window.sysAudioManager.playSynth('scan');
        
        this.logIndex = 0;
        let progressPercent = 0;
        
        // Targets to count up to: AI Core (99), OOP (95), APIs (85), DB Nodes (88), Cloud/Git (82)
        const targetData = [99, 95, 85, 88, 82];
        
        const tick = () => {
            if (this.logIndex < this.logs.length) {
                const log = this.logs[this.logIndex];
                let colorClass = 'text-neon-cyan';
                if (log.type === 'info') colorClass = 'text-mute';
                if (log.type === 'success') colorClass = 'text-neon-pink';
                
                logScreen.innerHTML += `<div class="${colorClass}">> ${log.txt}</div>`;
                logScreen.scrollTop = logScreen.scrollHeight;
                
                // Animate Chart points sequentially
                if (this.logIndex === 3) this.chart.data.datasets[0].data[1] = targetData[1]; // OOP
                if (this.logIndex === 4) this.chart.data.datasets[0].data[2] = targetData[2]; // APIs
                if (this.logIndex === 5) this.chart.data.datasets[0].data[0] = targetData[0]; // AI
                if (this.logIndex === 6) this.chart.data.datasets[0].data[3] = targetData[3]; // DBs
                if (this.logIndex === 7) this.chart.data.datasets[0].data[4] = targetData[4]; // Cloud
                this.chart.update();

                progressPercent += Math.floor(Math.random() * 8) + 4;
                if (progressPercent > 98) progressPercent = 98;
                pctDisplay.innerText = `${progressPercent}%`;
                
                if (window.sysAudioManager) window.sysAudioManager.playSynth('hover');
                
                this.logIndex++;
                setTimeout(tick, 350 + Math.random() * 200);
            } else {
                // Scanning complete
                this.scanning = false;
                beamLine.classList.remove('scanning');
                sweepHud.style.animation = '';
                gaugePanel.classList.add('complete');
                
                pctDisplay.innerText = '98%';
                pctDisplay.className = 'gauge-val-display text-neon-green';
                
                logScreen.innerHTML += `<br><div class="text-neon-green">>> [MATCH REPORT] SUITABILITY SCORE: 98/100. RECOMMENDED FOR DISPATCH!</div>`;
                logScreen.scrollTop = logScreen.scrollHeight;
                
                startBtn.style.pointerEvents = 'auto';
                startBtn.style.opacity = '1';
                
                if (window.sysAudioManager) window.sysAudioManager.playSynth('success');
                
                // Trigger global "Mission Complete" AAA modal screen!
                if (window.systemOrchestrator) {
                    window.systemOrchestrator.triggerMissionComplete();
                }
            }
        };
        
        setTimeout(tick, 400);
    }
}

// Attach scanner simulator to global namespace
window.initResumeSimulator = (containerId) => {
    new ResumeSimulator(containerId);
};
