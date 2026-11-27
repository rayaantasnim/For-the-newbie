import { fetchJson, el, clearAndAppend } from './dom.js';
import { renderNavbar, renderFooter } from './layout.js';
import { initMobileMenu, downloadLocalPdf, initSpaceBackground } from './effects.js';

function renderFaqHero(container, hero) {
    const bgWrapper = el('div', { className: 'absolute inset-0 z-0 opacity-25' }, [
        el('img', {
            src: hero.backgroundImage.src,
            alt: hero.backgroundImage.alt,
            className: 'w-full h-full object-cover'
        })
    ]);

    const overlay = el('div', {
        className: 'absolute inset-0 bg-gradient-to-b from-[#0b0f19]/60 via-[#0b0f19]/80 to-[#0b0f19] z-0'
    });

    const content = el('div', { className: 'max-w-4xl mx-auto text-center relative z-10 space-y-4' }, [
        el(
            'div',
            {
                className: 'inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-cyan-500/20 border border-cyan-400/40 text-cyan-300 text-xs sm:text-sm font-bold shadow-lg'
            },
            [
                el('i', { className: hero.badge.iconClass }),
                el('span', { text: hero.badge.text })
            ]
        ),
        el('h1', { className: 'text-3xl sm:text-6xl font-black tracking-tight text-white leading-tight' }, [
            hero.headline.prefix,
            el('span', {
                className: 'bg-gradient-to-r from-cyan-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent',
                text: hero.headline.highlight
            })
        ]),
        el('p', {
            className: 'text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto font-medium leading-relaxed text-justify-custom [text-shadow:_0_1px_2px_rgba(0,0,0,0.8)]',
            text: hero.description
        })
    ]);

    clearAndAppend(container, [bgWrapper, overlay, content]);
}

function renderHighlights(container, highlights) {
    const grid = el(
        'div',
        { className: 'max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6' },
        highlights.map((card) =>
            el(
                'div',
                {
                    className: 'relative rounded-3xl overflow-hidden shadow-2xl border border-slate-700 h-48 sm:h-56 group card-3d'
                },
                [
                    el('img', {
                        src: card.image.src,
                        alt: card.image.alt,
                        className: 'w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700'
                    }),
                    el('div', {
                        className: 'absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent opacity-90'
                    }),
                    el('div', { className: 'absolute bottom-4 left-4 right-4' }, [
                        el('span', { className: card.eyebrowClass, text: card.eyebrow }),
                        el('h4', { className: 'text-white font-extrabold text-base', text: card.title })
                    ])
                ]
            )
        )
    );

    clearAndAppend(container, [grid]);
}

function renderFaqList(container, faqs) {
    const list = el(
        'div',
        { className: 'max-w-5xl mx-auto space-y-4' },
        faqs.map((item) =>
            el('div', { className: 'p-6 rounded-3xl solid-panel border border-slate-700 card-3d space-y-2' }, [
                el('h3', { className: 'text-base sm:text-lg font-bold text-cyan-400 flex items-start space-x-3' }, [
                    el('span', { className: 'text-slate-300 shrink-0 font-mono', text: item.number }),
                    el('span', { text: item.question })
                ]),
                el('p', {
                    className: 'text-sm text-slate-100 leading-relaxed text-justify-custom pl-6 [text-shadow:_0_1px_2px_rgba(0,0,0,0.5)]',
                    text: item.answer
                })
            ])
        )
    );

    clearAndAppend(container, [list]);
}

function renderQuickAccess(container, quickAccess) {
    const pdfButtons = el(
        'div',
        { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4' },
        quickAccess.items.map((item) =>
            el(
                'button',
                {
                    type: 'button',
                    className: item.cardClass,
                    onClick: (event) => downloadLocalPdf(event.currentTarget, item.filename, item.downloadName)
                },
                [
                    el('div', { className: item.iconBoxClass }, [
                        el('i', { className: 'fa-solid fa-file-pdf' })
                    ]),
                    el('h4', { className: item.titleClass, text: item.title })
                ]
            )
        )
    );

    const actions = el(
        'div',
        { className: 'pt-4 flex flex-col sm:flex-row items-center justify-center gap-4' },
        quickAccess.actions.map((action) =>
            el(
                'a',
                {
                    href: action.href,
                    target: action.external ? '_blank' : null,
                    rel: action.external ? 'noopener noreferrer' : null,
                    className: action.buttonClass
                },
                [
                    el('i', { className: action.iconClass }),
                    el('span', { text: action.label })
                ]
            )
        )
    );

    const panel = el(
        'div',
        {
            className: 'max-w-5xl mx-auto rounded-3xl p-6 sm:p-10 solid-panel border border-slate-700 space-y-6'
        },
        [
            el('h3', {
                className: 'text-xl sm:text-2xl font-black text-white text-center',
                text: quickAccess.title
            }),
            pdfButtons,
            actions
        ]
    );

    clearAndAppend(container, [panel]);
}

async function initFaqPage() {
    const [siteData, faqData] = await Promise.all([
        fetchJson('data/site.json'),
        fetchJson('data/faq.json')
    ]);

    renderNavbar(document.getElementById('navbar'), siteData, 'faq');
    renderFaqHero(document.getElementById('faq-hero-section'), faqData.hero);
    renderHighlights(document.getElementById('faq-highlights-section'), faqData.visualHighlights);
    renderFaqList(document.getElementById('faq-list-section'), faqData.faqs);
    renderQuickAccess(document.getElementById('faq-quick-access-section'), faqData.quickAccess);
    renderFooter(document.getElementById('footer'), siteData, 'faq');

    initMobileMenu();
    initSpaceBackground(faqData.effects);
}

document.addEventListener('DOMContentLoaded', () => {
    initFaqPage().catch((error) => {
        console.error('Failed to initialize FAQ page:', error);
    });
});
