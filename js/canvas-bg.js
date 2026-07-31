/* ====================================================
   🌌 THREE.JS 3D CYBER CITY & PARTICLE ENGINE (AAA WEBGL)
   ==================================================== */

class ThreeBackground {
    constructor() {
        this.canvas = document.getElementById('ambient-canvas');
        if (!this.canvas) return;

        this.renderer = null;
        this.scene = null;
        this.camera = null;
        
        this.buildings = [];
        this.starField = null;
        this.drones = [];
        this.time = 0;
        
        this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
        this.scroll = { y: 0, targetY: 0 };
        
        this.initThree();
        if (this.scene) {
            this.buildCity();
            this.buildParticles();
            this.buildDrones();
            this.bindEvents();
            this.animate();
        } else {
            // WebGL Fallback if not initialized
            this.fallback2D();
        }
    }

    initThree() {
        try {
            const width = window.innerWidth;
            const height = window.innerHeight;

            // 1. Initialise WebGL Renderer
            this.renderer = new THREE.WebGLRenderer({
                canvas: this.canvas,
                antialias: true,
                alpha: true
            });
            this.renderer.setSize(width, height);
            this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

            // 2. Initialise Scene & Fog
            this.scene = new THREE.Scene();
            // Deep space fog setup (simulating volumetric density)
            this.scene.fog = new THREE.FogExp2(0x020205, 0.0035);

            // 3. Initialise Camera
            this.camera = new THREE.PerspectiveCamera(60, width / height, 1, 1000);
            this.camera.position.set(0, 45, 140);
            this.camera.lookAt(0, 15, 0);
        } catch (e) {
            console.warn("WebGL initialization failed, loading fallback canvas.", e);
            this.scene = null;
        }
    }

    buildCity() {
        const buildingCount = 50;
        const citySize = 350;
        
        // Procedural building dimensions
        for (let i = 0; i < buildingCount; i++) {
            const h = Math.random() * 60 + 10;
            const w = Math.random() * 15 + 8;
            const d = Math.random() * 15 + 8;

            const geometry = new THREE.BoxGeometry(w, h, d);
            
            // Neon wireframe look (Unreal Engine blockouts)
            const color = Math.random() > 0.4 ? 0x00f0ff : 0xbd00ff;
            const material = new THREE.MeshBasicMaterial({
                color: color,
                wireframe: true,
                transparent: true,
                opacity: Math.random() * 0.15 + 0.05
            });

            const mesh = new THREE.Mesh(geometry, material);
            
            // Scatter across city grid
            const x = (Math.random() - 0.5) * citySize;
            const z = (Math.random() - 0.7) * (citySize * 1.5);
            const y = h / 2; // Offset center so building sits on ground
            
            mesh.position.set(x, y, z);
            this.scene.add(mesh);
            this.buildings.push(mesh);
        }

        // Add 3D neon floor grid helper
        const gridHelper = new THREE.GridHelper(500, 40, 0x00f0ff, 0xbd00ff);
        gridHelper.position.y = 0;
        gridHelper.material.opacity = 0.12;
        gridHelper.material.transparent = true;
        this.scene.add(gridHelper);
    }

    buildParticles() {
        const particleCount = 720;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        const colorCyan = new THREE.Color(0x00e5ff);
        const colorPurple = new THREE.Color(0xbd00ff);

        for (let i = 0; i < particleCount * 3; i += 3) {
            // Expand in cylindrical space
            positions[i] = (Math.random() - 0.5) * 400;
            positions[i + 1] = Math.random() * 150;
            positions[i + 2] = (Math.random() - 0.6) * 500;

            // Alternate colors
            const mixColor = Math.random() > 0.4 ? colorCyan : colorPurple;
            colors[i] = mixColor.r;
            colors[i + 1] = mixColor.g;
            colors[i + 2] = mixColor.b;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        // Point Texture
        const material = new THREE.PointsMaterial({
            size: 1.5,
            vertexColors: true,
            transparent: true,
            opacity: 0.7,
            fog: true
        });

        this.starField = new THREE.Points(geometry, material);
        this.scene.add(this.starField);
    }

    buildDrones() {
        // Build floating small surveillance drones
        const droneCount = 4;
        for (let i = 0; i < droneCount; i++) {
            const geometry = new THREE.ConeGeometry(2, 4, 4);
            const material = new THREE.MeshBasicMaterial({
                color: 0xff007f, // Magenta
                wireframe: true
            });
            const mesh = new THREE.Mesh(geometry, material);
            mesh.position.set(
                (Math.random() - 0.5) * 150,
                Math.random() * 30 + 35,
                (Math.random() - 0.5) * 150
            );
            this.scene.add(mesh);
            this.drones.push({
                mesh: mesh,
                speed: Math.random() * 0.01 + 0.005,
                radius: Math.random() * 20 + 20,
                centerX: mesh.position.x,
                centerZ: mesh.position.z,
                angle: Math.random() * Math.PI
            });
        }
    }

    bindEvents() {
        window.addEventListener('resize', () => this.resize());
        window.addEventListener('mousemove', (e) => {
            // Normalise mouse coords between -1 and 1
            this.mouse.targetX = (e.clientX / window.innerWidth) * 2 - 1;
            this.mouse.targetY = -(e.clientY / window.innerHeight) * 2 + 1;
        });

        window.addEventListener('scroll', () => {
            const docH = document.documentElement.scrollHeight - window.innerHeight;
            if (docH > 0) {
                this.scroll.targetY = window.scrollY / docH;
            }
        }, { passive: true });
    }

    resize() {
        const width = window.innerWidth;
        const height = window.innerHeight;
        
        if (this.camera) {
            this.camera.aspect = width / height;
            this.camera.updateProjectionMatrix();
        }
        if (this.renderer) {
            this.renderer.setSize(width, height);
        }
    }

    animate() {
        // Pause updating & rendering if tab is inactive
        if (document.hidden) {
            requestAnimationFrame(() => this.animate());
            return;
        }

        const isRecruiter = document.body.classList.contains('recruiter-mode-active');
        this.time += isRecruiter ? 0.0015 : 0.005; // 70% slower wobble time

        // Smooth ease mouse coordinates (camera parallax)
        this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.05;
        this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.05;
        
        this.scroll.y += (this.scroll.targetY - this.scroll.y) * 0.08;

        // 1. Position camera based on scrolling timeline (dampened on recruiter mode)
        const targetHeight = 45 - this.scroll.y * 35;
        const targetDepth = 140 - this.scroll.y * 110;
        
        // 70% slower camera drift
        this.camera.position.x = isRecruiter ? this.mouse.x * 7 : this.mouse.x * 25;
        this.camera.position.y += (targetHeight - this.camera.position.y) * 0.1;
        this.camera.position.z += (targetDepth - this.camera.position.z) * 0.1;
        this.camera.lookAt(0, 15 - this.scroll.y * 10, -this.scroll.y * 50);

        // 2. Animate point cloud particles (70% slower drift)
        if (this.starField) {
            const positions = this.starField.geometry.attributes.position.array;
            const driftSpeed = isRecruiter ? 0.045 : 0.15; // 70% slower
            for (let i = 1; i < positions.length; i += 3) {
                positions[i] -= driftSpeed; 
                if (positions[i] < 0) {
                    positions[i] = 150; 
                }
            }
            this.starField.geometry.attributes.position.needsUpdate = true;
            this.starField.rotation.y = this.time * (isRecruiter ? 0.006 : 0.02);
        }

        // 3. Move drones (dampened hover on recruiter mode)
        this.drones.forEach(d => {
            d.angle += isRecruiter ? d.speed * 0.3 : d.speed;
            d.mesh.position.x = d.centerX + Math.cos(d.angle) * d.radius;
            d.mesh.position.z = d.centerZ + Math.sin(d.angle) * d.radius;
            d.mesh.position.y += Math.sin(this.time * 3 + d.angle) * (isRecruiter ? 0.015 : 0.05);
            d.mesh.rotation.y += isRecruiter ? 0.006 : 0.02;
        });

        // Render Frame
        this.renderer.render(this.scene, this.camera);
        
        requestAnimationFrame(() => this.animate());
    }

    fallback2D() {
        // Backup 2D Canvas matrix animation
        const ctx = this.canvas.getContext('2d');
        const draw = () => {
            ctx.fillStyle = 'rgba(2,2,5,0.15)';
            ctx.fillRect(0,0,this.canvas.width,this.canvas.height);
            ctx.fillStyle = 'rgba(0,240,255,0.1)';
            ctx.fillRect(Math.random()*this.canvas.width, Math.random()*this.canvas.height, 2, 2);
            requestAnimationFrame(draw);
        };
        draw();
    }
}

// Initialise background loop on page load
window.addEventListener('DOMContentLoaded', () => {
    window.threeBackground = new ThreeBackground();
});
