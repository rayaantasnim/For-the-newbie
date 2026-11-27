import { fetchJson, el, clearAndAppend } from './dom.js';
import { renderNavbar, renderFooter } from './layout.js';
import { initMobileMenu, initDownloadButtons, initSpaceBackground } from './effects.js';

function renderHero(container, hero) {
    const badge = el(
        'div',
        {
            className: 'inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs sm:text-sm font-bold shadow-sm animate-bounce'
        },
        [
            el('i', { className: hero.badge.iconClass }),
            el('span', { text: hero.badge.text })
        ]
    );

    const headline = el(
        'h1',
        {
            className: 'text-3xl sm:text-5xl lg:text-7xl font-black tracking-tight text-white leading-[1.15]'
        },
        [
            hero.headline.prefix,
            el('span', {
                className: 'bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent',
                text: hero.headline.highlight
            }),
            hero.headline.suffix
        ]
    );

    const description = el('p', {
        className: 'text-sm sm:text-lg text-slate-100 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed text-justify-custom [text-shadow:_0_1px_2px_rgba(0,0,0,0.5)]',
        text: hero.description
    });

    const actions = el(
        'div',
        {
            className: 'flex flex-col sm:flex-row flex-wrap items-center justify-center lg:justify-start gap-3 pt-2'
        },
        hero.actions.map((action) =>
            el(
                'a',
                {
                    href: action.href,
                    target: action.external ? '_blank' : null,
                    rel: action.external ? 'noopener noreferrer' : null,
                    className: action.buttonClass
                },
                [
                    el('span', { className: 'truncate', text: action.label }),
                    el('i', { className: action.iconClass })
                ]
            )
        )
    );

    const leftCol = el(
        'div',
        { className: 'lg:col-span-7 space-y-4 sm:space-y-6 text-center lg:text-left' },
        [badge, headline, description, actions]
    );

    const rightCol = el('div', { className: 'lg:col-span-5 relative group px-1 sm:px-0' }, [
        el('div', {
            className: 'absolute -inset-2 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-3xl blur-xl opacity-40 group-hover:opacity-70 transition duration-700'
        }),
        el('div', { className: 'relative rounded-3xl overflow-hidden shadow-2xl border border-slate-700 card-3d' }, [
            el('img', {
                src: hero.image.src,
                alt: hero.image.alt,
                className: 'w-full h-[240px] sm:h-[400px] object-cover transform group-hover:scale-105 transition-transform duration-700'
            })
        ])
    ]);

    const grid = el(
        'div',
        {
            className: 'max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10 w-full'
        },
        [leftCol, rightCol]
    );

    clearAndAppend(container, [grid]);
}

function renderIntro(container, intro) {
    const imageCol = el('div', { className: 'lg:col-span-5 order-2 lg:order-1 relative group px-1 sm:px-0' }, [
        el('div', {
            className: 'absolute -inset-2 bg-gradient-to-r from-indigo-500 to-cyan-500 rounded-3xl blur-xl opacity-40 group-hover:opacity-70 transition duration-700'
        }),
        el('div', { className: 'relative rounded-3xl overflow-hidden shadow-2xl border border-slate-700 card-3d' }, [
            el('img', {
                src: intro.image.src,
                alt: intro.image.alt,
                className: 'w-full h-[240px] sm:h-[380px] object-cover transform group-hover:scale-105 transition-transform duration-700'
            })
        ])
    ]);

    const highlightsGrid = el(
        'div',
        { className: 'grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1' },
        intro.highlights.map((item) =>
            el(
                'div',
                { className: 'p-3.5 sm:p-4 rounded-2xl solid-panel border border-slate-700 flex items-start space-x-3' },
                [
                    el('div', { className: item.iconContainerClass }, [
                        el('i', { className: item.iconClass })
                    ]),
                    el('div', {}, [
                        el('h4', { className: 'font-bold text-white text-xs sm:text-sm', text: item.title }),
                        el('p', { className: 'text-xs text-slate-200 mt-0.5 sm:mt-1', text: item.description })
                    ])
                ]
            )
        )
    );

    const contentCol = el('div', { className: 'lg:col-span-7 order-1 lg:order-2 space-y-4 sm:space-y-6' }, [
        el('span', {
            className: 'text-cyan-400 font-mono text-xs uppercase tracking-widest px-3 py-1 rounded-full bg-cyan-500/20 border border-cyan-400/30 font-bold',
            text: intro.badge
        }),
        el('h2', {
            className: 'text-2xl sm:text-5xl font-extrabold tracking-tight text-white',
            text: intro.title
        }),
        el('p', {
            className: 'text-slate-100 text-sm sm:text-lg leading-relaxed font-medium text-justify-custom [text-shadow:_0_1px_2px_rgba(0,0,0,0.5)]',
            text: intro.description
        }),
        highlightsGrid
    ]);

    const grid = el(
        'div',
        {
            className: 'max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center w-full'
        },
        [imageCol, contentCol]
    );

    clearAndAppend(container, [grid]);
}

function buildGuideFeatures(guide) {
    if (guide.featureType === 'cards') {
        return el(
            'div',
            { className: guide.gridClass || 'grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1' },
            guide.features.map((card) =>
                el('div', { className: 'p-3.5 rounded-2xl bg-slate-900 border border-slate-700' }, [
                    el('h5', { className: card.titleClass }, [
                        el('i', { className: card.iconClass }),
                        card.title
                    ]),
                    el('p', { className: 'text-[11px] text-slate-200', text: card.description })
                ])
            )
        );
    }

    return el(
        'div',
        { className: 'flex flex-wrap gap-2 pt-1' },
        guide.features.map((pill) =>
            el('span', { className: pill.pillClass }, [
                el('i', { className: pill.iconClass }),
                pill.text
            ])
        )
    );
}

function renderGuides(container, guides) {
    const sections = guides.map((guide) => {
        const textCol = el('div', { className: 'lg:col-span-7 space-y-4 sm:space-y-6' }, [
            el('span', { className: guide.badgeClass, text: guide.badge }),
            el('h3', { className: 'text-xl sm:text-4xl font-black text-white', text: guide.title }),
            el('p', {
                className: 'text-slate-100 text-sm sm:text-base leading-relaxed font-medium text-justify-custom [text-shadow:_0_1px_2px_rgba(0,0,0,0.5)]',
                text: guide.description
            }),
            buildGuideFeatures(guide),
            el('div', { className: 'pt-2' }, [
                el(
                    'a',
                    {
                        href: guide.cta.href,
                        download: guide.cta.download,
                        dataset: { 'download-button': '' },
                        className: guide.cta.buttonClass
                    },
                    [
                        el('i', { className: 'fa-solid fa-file-pdf text-base sm:text-lg mr-2' }),
                        el('span', { text: guide.cta.label })
                    ]
                )
            ])
        ]);

        const imageCol = el('div', { className: 'lg:col-span-5' }, [
            el('div', { className: 'rounded-2xl overflow-hidden shadow-xl border border-slate-700 group' }, [
                el('img', {
                    src: guide.image.src,
                    alt: guide.image.alt,
                    className: 'w-full h-[200px] sm:h-[280px] object-cover transform group-hover:scale-105 transition-transform duration-700'
                })
            ])
        ]);

        const panel = el(
            'div',
            {
                className: 'rounded-3xl p-5 sm:p-12 solid-panel border border-slate-700 card-3d relative overflow-hidden shadow-2xl'
            },
            [
                el('div', { className: guide.glowClass }),
                el('div', { className: 'grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-center' }, [
                    textCol,
                    imageCol
                ])
            ]
        );

        return el(
            'section',
            { id: guide.id, className: 'py-14 sm:py-24 px-4 sm:px-6 relative' },
            [el('div', { className: 'max-w-6xl mx-auto w-full' }, [panel])]
        );
    });

    clearAndAppend(container, sections);
}

function renderFinalCta(container, finalCta) {
    const card = el(
        'div',
        {
            className: 'max-w-4xl mx-auto rounded-3xl p-6 sm:p-12 solid-panel border border-slate-700 relative overflow-hidden shadow-2xl card-3d w-full'
        },
        [
            el('div', {
                className: 'absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-indigo-500/10 to-purple-500/10 pointer-events-none'
            }),
            el('div', { className: 'w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-4 sm:mb-6 rounded-3xl overflow-hidden shadow-xl border border-slate-700' }, [
                el('img', {
                    src: finalCta.image.src,
                    alt: finalCta.image.alt,
                    className: 'w-full h-full object-cover'
                })
            ]),
            el('h3', {
                className: 'text-2xl sm:text-4xl font-black text-white mb-3 sm:mb-4',
                text: finalCta.title
            }),
            el('p', {
                className: 'text-slate-100 mb-6 sm:mb-8 max-w-xl mx-auto text-xs sm:text-base font-medium text-justify-custom [text-shadow:_0_1px_2px_rgba(0,0,0,0.5)]',
                text: finalCta.description
            }),
            el(
                'a',
                {
                    href: finalCta.cta.href,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                    className: 'glow-btn inline-flex items-center space-x-3 px-7 py-4 sm:px-10 sm:py-5 rounded-2xl bg-gradient-to-r from-cyan-500 to-indigo-600 text-white font-black text-xs sm:text-base shadow-2xl shadow-cyan-500/30 hover:scale-105 transition-all'
                },
                [
                    el('i', { className: finalCta.cta.iconClass }),
                    el('span', { className: 'truncate', text: finalCta.cta.label })
                ]
            )
        ]
    );

    clearAndAppend(container, [card]);
}

async function initHomePage() {
    const [siteData, contentData] = await Promise.all([
        fetchJson('data/site.json'),
        fetchJson('data/content.json')
    ]);

    renderNavbar(document.getElementById('navbar'), siteData, 'home');
    renderHero(document.getElementById('hero-section'), contentData.hero);
    renderIntro(document.getElementById('intro'), contentData.intro);
    renderGuides(document.getElementById('guides-container'), contentData.guides);
    renderFinalCta(document.getElementById('final-cta-section'), contentData.finalCta);
    renderFooter(document.getElementById('footer'), siteData, 'home');

    initMobileMenu();
    initDownloadButtons();
    initSpaceBackground(contentData.effects);

    if (window.location.hash) {
        const target = document.querySelector(window.location.hash);
        if (target) {
            target.scrollIntoView();
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initHomePage().catch((error) => {
        console.error('Failed to initialize home page:', error);
    });
});
