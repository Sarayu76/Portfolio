/* ====================================================
   🌳 INTERACTIVE RPG SKILL TREE SYSTEM (ENERGY PATHS)
   ==================================================== */

const SKILL_DATA = {
    core: {
        id: 'core', name: 'Sarayu E', cat: 'core', rank: 'Level 4 Developer',
        desc: 'Core neural network processing the engineering skillset. Host for Agentic AI interfaces.',
        xp: '99,999 XP', icon: 'fa-solid fa-brain', x: 250, y: 190
    },
    // AI Branch
    ai_core: {
        id: 'ai_core', name: 'AI Specialist', cat: 'ai', rank: 'Expert',
        desc: 'Core hub of autonomous reasoning models and prompt engineering parameters.',
        xp: '18,500 XP', icon: 'fa-solid fa-robot', x: 120, y: 100, parent: 'core'
    },
    chatgpt: {
        id: 'chatgpt', name: 'ChatGPT UI', cat: 'ai', rank: 'Master',
        desc: 'Advanced system prompting and custom GPT architectural scripting.',
        xp: '9,200 XP', icon: 'fa-solid fa-gears', x: 60, y: 40, parent: 'ai_core'
    },
    gemini: {
        id: 'gemini', name: 'Gemini API', cat: 'ai', rank: 'Expert',
        desc: 'Leveraging Gemini Flash, Pro, and advanced agentic contexts.',
        xp: '8,400 XP', icon: 'fa-solid fa-wand-magic-sparkles', x: 130, y: 30, parent: 'ai_core'
    },
    claude: {
        id: 'claude', name: 'Claude Sonnet', cat: 'ai', rank: 'Expert',
        desc: 'Writing highly structured XML prompts and system directives for complex coding.',
        xp: '8,000 XP', icon: 'fa-solid fa-code-compare', x: 190, y: 50, parent: 'ai_core'
    },
    agentic_ai: {
        id: 'agentic_ai', name: 'Agentic AI', cat: 'ai', rank: 'Master',
        desc: 'Developing autonomous workflows, tool-use systems, and self-correcting agents.',
        xp: '12,400 XP', icon: 'fa-solid fa-diagram-successor', x: 50, y: 120, parent: 'ai_core'
    },
    // Languages Branch
    prog_core: {
        id: 'prog_core', name: 'Programming Magic', cat: 'languages', rank: 'Expert',
        desc: 'Lower-level and object-oriented algorithms compiled natively.',
        xp: '15,000 XP', icon: 'fa-solid fa-terminal', x: 380, y: 100, parent: 'core'
    },
    java: {
        id: 'java', name: 'Java Full Stack', cat: 'languages', rank: 'Master',
        desc: 'Object-Oriented design patterns, collections framework, and JVM execution.',
        xp: '14,000 XP', icon: 'fa-brands fa-java', x: 340, y: 40, parent: 'prog_core'
    },
    python: {
        id: 'python', name: 'Python Systems', cat: 'languages', rank: 'Expert',
        desc: 'Scientific scripting, data parsing, machine learning pipelines, and APIs.',
        xp: '10,500 XP', icon: 'fa-brands fa-python', x: 420, y: 30, parent: 'prog_core'
    },
    c_lang: {
        id: 'c_lang', name: 'C Language', cat: 'languages', rank: 'Proficient',
        desc: 'Memory mapping, pointers, pointers logic, and hardware interfacing.',
        xp: '6,200 XP', icon: 'fa-regular fa-file-code', x: 440, y: 90, parent: 'prog_core'
    },
    // Web / DB Branch
    web_core: {
        id: 'web_core', name: 'Web & DB Tech', cat: 'web', rank: 'Expert',
        desc: 'Frontend rendering structures, backend handlers, and database systems.',
        xp: '13,500 XP', icon: 'fa-solid fa-layer-group', x: 250, y: 310, parent: 'core'
    },
    front_dev: {
        id: 'front_dev', name: 'Frontend (HTML/CSS/JS)', cat: 'web', rank: 'Master',
        desc: 'Building responsive user interfaces with animations and core DOM management.',
        xp: '12,000 XP', icon: 'fa-brands fa-js', x: 160, y: 350, parent: 'web_core'
    },
    back_dev: {
        id: 'back_dev', name: 'Backend (Node & Flask)', cat: 'web', rank: 'Expert',
        desc: 'Designing server routers, REST APIs, middleware, and backend servers.',
        xp: '9,500 XP', icon: 'fa-solid fa-server', x: 250, y: 375, parent: 'web_core'
    },
    db_dev: {
        id: 'db_dev', name: 'DBs (MySQL / Mongo)', cat: 'web', rank: 'Expert',
        desc: 'Relational mapping (SQL structures) and unstructured schema design (MongoDB collections).',
        xp: '8,800 XP', icon: 'fa-solid fa-database', x: 340, y: 350, parent: 'web_core'
    },
    // Cloud / Deployment Tools Branch
    cloud_core: {
        id: 'cloud_core', name: 'Cloud & Git', cat: 'cloud', rank: 'Expert',
        desc: 'Continuous deployment architectures, version tracking, and repository structures.',
        xp: '11,200 XP', icon: 'fa-solid fa-cloud', x: 380, y: 240, parent: 'core'
    },
    aws: {
        id: 'aws', name: 'AWS Cloud', cat: 'cloud', rank: 'Proficient',
        desc: 'Hosting servers, managing S3 buckets, EC2 virtual machines, and cloud hosting.',
        xp: '5,000 XP', icon: 'fa-brands fa-aws', x: 440, y: 220, parent: 'cloud_core'
    },
    git: {
        id: 'git', name: 'Git Systems', cat: 'cloud', rank: 'Expert',
        desc: 'Local version branch controls, merging, diff resolutions, and commit logs.',
        xp: '8,200 XP', icon: 'fa-brands fa-git-alt', x: 420, y: 300, parent: 'cloud_core'
    },
    github: {
        id: 'github', name: 'GitHub Sync', cat: 'cloud', rank: 'Expert',
        desc: 'Pull requests, remote actions, branch protection, and portfolio hosting.',
        xp: '8,500 XP', icon: 'fa-brands fa-github', x: 460, y: 260, parent: 'cloud_core'
    }
};

class SkillTreeManager {
    constructor() {
        this.svg = document.getElementById('skill-tree-svg');
        this.nodesOverlay = document.getElementById('skill-nodes-container');
        this.detailPanel = document.getElementById('skill-detail-panel');
        
        if (!this.svg || !this.nodesOverlay) return;
        
        this.initTree();
        this.bindEvents();
    }

    initTree() {
        // Clear templates
        this.svg.innerHTML = '';
        this.nodesOverlay.innerHTML = '';
        
        // Define SVG bounds viewbox matching 500x400 coordinates
        this.svg.setAttribute('viewBox', '0 0 500 400');
        
        // 1. Inject Neon Gradient Defs
        const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
        
        // Cyan-to-Purple Gradient
        const gradAI = this.createSVGGradient('grad-ai', '#00f0ff', '#bd00ff');
        const gradProg = this.createSVGGradient('grad-prog', '#bd00ff', '#ff007f');
        const gradWeb = this.createSVGGradient('grad-web', '#ff007f', '#00f0ff');
        
        defs.appendChild(gradAI);
        defs.appendChild(gradProg);
        defs.appendChild(gradWeb);
        this.svg.appendChild(defs);
        
        // 2. Draw connecting SVG wires
        Object.keys(SKILL_DATA).forEach(key => {
            const skill = SKILL_DATA[key];
            if (skill.parent && SKILL_DATA[skill.parent]) {
                const parent = SKILL_DATA[skill.parent];
                
                const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
                line.setAttribute('x1', parent.x);
                line.setAttribute('y1', parent.y);
                line.setAttribute('x2', skill.x);
                line.setAttribute('y2', skill.y);
                line.setAttribute('class', `connector-line cat-${skill.cat}`);
                
                // Select gradient based on category
                let strokeVal = 'rgba(189, 0, 255, 0.2)';
                if (skill.cat === 'ai') strokeVal = 'url(#grad-ai)';
                else if (skill.cat === 'languages') strokeVal = 'url(#grad-prog)';
                else if (skill.cat === 'web') strokeVal = 'url(#grad-web)';
                
                line.setAttribute('stroke', strokeVal);
                line.setAttribute('id', `line-${parent.id}-${skill.id}`);
                this.svg.appendChild(line);
            }
        });
        
        // 3. Plot HTML node badges
        Object.keys(SKILL_DATA).forEach(key => {
            const skill = SKILL_DATA[key];
            
            const nodeEl = document.createElement('div');
            nodeEl.className = `skill-node node-cat-${skill.cat}`;
            nodeEl.style.left = `${(skill.x / 500) * 100}%`;
            nodeEl.style.top = `${(skill.y / 400) * 100}%`;
            nodeEl.innerHTML = `<i class="${skill.icon}"></i>`;
            nodeEl.setAttribute('data-id', skill.id);
            nodeEl.setAttribute('title', skill.name);
            
            this.nodesOverlay.appendChild(nodeEl);
        });
    }

    createSVGGradient(id, color1, color2) {
        const grad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        grad.setAttribute('id', id);
        grad.setAttribute('x1', '0%');
        grad.setAttribute('y1', '0%');
        grad.setAttribute('x2', '100%');
        grad.setAttribute('y2', '100%');
        
        const stop1 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop1.setAttribute('offset', '0%');
        stop1.setAttribute('stop-color', color1);
        
        const stop2 = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
        stop2.setAttribute('offset', '100%');
        stop2.setAttribute('stop-color', color2);
        
        grad.appendChild(stop1);
        grad.appendChild(stop2);
        return grad;
    }

    bindEvents() {
        const nodes = this.nodesOverlay.querySelectorAll('.skill-node');
        
        nodes.forEach(node => {
            node.addEventListener('mouseenter', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                this.showDetails(id);
                this.highlightConnections(id, true);
                if (window.sysAudioManager) window.sysAudioManager.playSynth('hover');
            });
            
            node.addEventListener('mouseleave', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                this.highlightConnections(id, false);
            });
            
            node.addEventListener('click', (e) => {
                const id = e.currentTarget.getAttribute('data-id');
                this.selectNode(node, id);
            });
        });
        
        // Connect categories tab sorting
        const tabBtns = document.querySelectorAll('.skill-category-tabs .tab-btn');
        tabBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                tabBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                this.filterCategory(btn.getAttribute('data-cat'));
            });
        });
    }

    showDetails(id) {
        const skill = SKILL_DATA[id];
        if (!skill) return;
        
        this.detailPanel.querySelector('.tooltip-title').innerText = skill.name.toUpperCase();
        this.detailPanel.querySelector('.tooltip-desc').innerText = skill.desc;
        
        const statsEl = this.detailPanel.querySelector('.tooltip-stats');
        statsEl.classList.remove('hidden');
        document.getElementById('skill-rank-stat').innerText = skill.rank.toUpperCase();
        document.getElementById('skill-exp-stat').innerText = skill.xp;
        
        // Dynamic colors in tooltip header
        const titleEl = this.detailPanel.querySelector('.tooltip-title');
        titleEl.className = 'tooltip-title'; // reset
        if (skill.cat === 'ai') titleEl.classList.add('text-neon-cyan');
        else if (skill.cat === 'languages') titleEl.classList.add('text-neon-purple');
        else if (skill.cat === 'web') titleEl.classList.add('text-neon-pink');
        else titleEl.classList.add('text-neon-cyan');
    }

    highlightConnections(id, state) {
        const skill = SKILL_DATA[id];
        if (!skill) return;
        
        // Highlight parent connection
        if (skill.parent) {
            const line = document.getElementById(`line-${skill.parent}-${id}`);
            if (line) {
                line.style.strokeWidth = state ? '4px' : '2px';
                line.style.filter = state ? 'drop-shadow(0 0 12px #00f0ff)' : 'drop-shadow(0 0 8px rgba(0, 240, 255, 0.4))';
            }
        }
        
        // Highlight children connections
        Object.keys(SKILL_DATA).forEach(key => {
            const child = SKILL_DATA[key];
            if (child.parent === id) {
                const line = document.getElementById(`line-${id}-${child.id}`);
                if (line) {
                    line.style.strokeWidth = state ? '4px' : '2px';
                    line.style.filter = state ? 'drop-shadow(0 0 12px #00f0ff)' : 'drop-shadow(0 0 8px rgba(0, 240, 255, 0.4))';
                }
            }
        });
    }

    selectNode(node, id) {
        const skill = SKILL_DATA[id];
        if (!skill) return;
        
        // Toggle selected state
        this.nodesOverlay.querySelectorAll('.skill-node').forEach(n => n.classList.remove('selected'));
        node.classList.add('selected');
        
        // Trigger Level-up Sound & Alert to simulated user profile progress
        if (window.sysAudioManager) window.sysAudioManager.playSynth('unlock');
        
        // Flash XP level values in Top HUD as visual micro-interaction
        const hudLvl = document.getElementById('hud-level-val');
        if (hudLvl) {
            hudLvl.classList.add('text-neon-pink', 'pulsing');
            setTimeout(() => {
                hudLvl.classList.remove('text-neon-pink', 'pulsing');
            }, 1000);
        }
    }

    filterCategory(cat) {
        const nodes = this.nodesOverlay.querySelectorAll('.skill-node');
        
        nodes.forEach(node => {
            const id = node.getAttribute('data-id');
            const skill = SKILL_DATA[id];
            
            if (cat === 'all') {
                node.style.opacity = '1';
                node.style.pointerEvents = 'auto';
            } else if (skill.cat === cat || skill.id === 'core') {
                node.style.opacity = '1';
                node.style.pointerEvents = 'auto';
            } else {
                node.style.opacity = '0.15';
                node.style.pointerEvents = 'none';
            }
        });

        // Hide lines not matching
        const lines = this.svg.querySelectorAll('.connector-line');
        lines.forEach(line => {
            const lineId = line.getAttribute('id');
            const parts = lineId.split('-');
            const targetId = parts[2];
            const skill = SKILL_DATA[targetId];
            
            if (cat === 'all') {
                line.style.opacity = '1';
            } else if (skill && skill.cat === cat) {
                line.style.opacity = '1';
            } else {
                line.style.opacity = '0.08';
            }
        });
    }
}

// Initialise when window loaded
window.addEventListener('DOMContentLoaded', () => {
    window.skillTreeManager = new SkillTreeManager();
});
