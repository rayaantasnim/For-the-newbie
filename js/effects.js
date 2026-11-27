export function initMobileMenu() {
    const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const menuIcon = document.getElementById('menu-icon');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (!menuBtn || !mobileMenu || !menuIcon) {
        return;
    }

    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');

        if (mobileMenu.classList.contains('hidden')) {
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        } else {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-xmark');
        }
    });

    mobileLinks.forEach((link) => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            menuIcon.classList.remove('fa-xmark');
            menuIcon.classList.add('fa-bars');
        });
    });
}

export function initDownloadButtons() {
    const downloadButtons = document.querySelectorAll('[data-download-button]');

    downloadButtons.forEach((button) => {
        button.addEventListener('click', function () {
            const originalText = this.querySelector('span');
            if (!originalText) {
                return;
            }

            const originalLabel = originalText.textContent;
            originalText.textContent = 'Downloading...';
            this.style.pointerEvents = 'none';

            setTimeout(() => {
                originalText.textContent = originalLabel;
                this.style.pointerEvents = '';
            }, 1500);
        });
    });
}

export function downloadLocalPdf(btn, filename, downloadName) {
    if (btn.disabled) return;

    const titleElement = btn.querySelector('h4');
    if (!titleElement) return;

    const originalText = titleElement.innerText;

    titleElement.innerText = 'Downloading';
    btn.disabled = true;
    btn.classList.add('opacity-75', 'cursor-not-allowed', 'pointer-events-none');

    const link = document.createElement('a');
    link.href = filename;
    link.setAttribute('download', downloadName || filename.split('/').pop());
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setTimeout(() => {
        titleElement.innerText = originalText;
        btn.disabled = false;
        btn.classList.remove('opacity-75', 'cursor-not-allowed', 'pointer-events-none');
    }, 3500);
}

export function initSpaceBackground(effectsConfig = {}) {
    const container = document.getElementById('canvas-container');
    if (!container || typeof THREE === 'undefined') {
        return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );

    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    container.replaceChildren(renderer.domElement);

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 1500;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 30;
    }

    particlesGeometry.setAttribute(
        'position',
        new THREE.BufferAttribute(posArray, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.04,
        color: 0x00f2fe,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 5;

    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
        mouseY = (event.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    });

    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);

        const targetColor = effectsConfig.scrollParticleColor || { r: 0.6, g: 0.2, b: 1.0 };
        const targetBg = effectsConfig.scrollBodyBackground || '#1b122c';

        gsap.to(particlesMaterial.color, {
            r: targetColor.r,
            g: targetColor.g,
            b: targetColor.b,
            scrollTrigger: {
                trigger: 'body',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1
            }
        });

        gsap.to('#body', {
            backgroundColor: targetBg,
            scrollTrigger: {
                trigger: 'body',
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1
            }
        });
    }

    function animate() {
        requestAnimationFrame(animate);
        particlesMesh.rotation.y += 0.0012;
        particlesMesh.rotation.x += 0.0006;
        camera.position.x += (mouseX * 0.5 - camera.position.x) * 0.05;
        camera.position.y += (-mouseY * 0.5 - camera.position.y) * 0.05;
        renderer.render(scene, camera);
    }

    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}
