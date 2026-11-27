import { el, clearAndAppend } from './dom.js';

export function renderNavbar(container, siteData, pageKey) {
    const navConfig = siteData.navigation[pageKey];
    const { brand, repositoryCta } = siteData;

    const brandLink = el(
        'a',
        { href: navConfig.brandHref, className: 'flex items-center space-x-2.5 group' },
        [
            el('div', { className: navConfig.brandIconWrapperClass }, [
                el('i', { className: navConfig.brandIconClass })
            ]),
            el('span', {
                className: 'font-extrabold text-base sm:text-xl tracking-tight bg-gradient-to-r from-white via-slate-100 to-cyan-400 bg-clip-text text-transparent truncate',
                text: brand.name
            })
        ]
    );

    const desktopLinks = el(
        'div',
        { className: 'hidden md:flex items-center space-x-6 lg:space-x-8 text-sm font-semibold text-slate-100' },
        navConfig.links.map((link) =>
            el('a', {
                href: link.href,
                className: link.active
                    ? 'text-cyan-400 font-bold transition-colors'
                    : 'hover:text-cyan-400 transition-colors',
                text: link.label
            })
        )
    );

    const desktopCta = el('div', { className: 'hidden md:block' }, [
        el(
            'a',
            {
                href: repositoryCta.href,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'glow-btn px-5 py-2.5 rounded-full bg-slate-900 text-cyan-400 font-bold text-sm border border-cyan-500/30 hover:bg-cyan-500 hover:text-slate-950 transition-all'
            },
            [
                el('i', { className: `${repositoryCta.iconClass} text-lg mr-2` }),
                el('span', { text: repositoryCta.label })
            ]
        )
    ]);

    const mobileButtonWrapper = el('div', { className: 'md:hidden flex items-center' }, [
        el(
            'button',
            {
                id: 'menu-btn',
                'aria-label': 'Toggle Menu',
                className: 'w-10 h-10 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center text-cyan-400 focus:outline-none'
            },
            [el('i', { id: 'menu-icon', className: 'fa-solid fa-bars text-xl' })]
        )
    ]);

    const topBar = el(
        'div',
        { className: 'max-w-7xl mx-auto px-4 sm:px-6 h-20 flex items-center justify-between' },
        [brandLink, desktopLinks, desktopCta, mobileButtonWrapper]
    );

    const mobileMenu = el(
        'div',
        {
            id: 'mobile-menu',
            className: 'hidden md:hidden nav-solid border-t border-slate-700 px-4 py-5 space-y-3'
        },
        [
            ...navConfig.links.map((link) =>
                el('a', {
                    href: link.href,
                    className: link.active
                        ? 'mobile-link block text-sm font-bold text-cyan-400 py-1'
                        : 'mobile-link block text-sm font-bold text-slate-100 hover:text-cyan-400 transition-colors py-1',
                    text: link.label
                })
            ),
            el('div', { className: 'pt-2' }, [
                el(
                    'a',
                    {
                        href: repositoryCta.href,
                        target: '_blank',
                        rel: 'noopener noreferrer',
                        className: 'glow-btn w-full py-3 px-4 rounded-xl bg-slate-900 text-cyan-400 font-bold text-xs sm:text-sm border border-cyan-500/30'
                    },
                    [
                        el('i', { className: `${repositoryCta.iconClass} text-base mr-2` }),
                        el('span', { text: repositoryCta.label })
                    ]
                )
            ])
        ]
    );

    clearAndAppend(container, [topBar, mobileMenu]);
}

export function renderFooter(container, siteData, pageKey) {
    const { brand, footer } = siteData;
    const badgeClass = pageKey === 'faq' ? footer.faqBadgeClass : footer.homeBadgeClass;

    const brandCol = el('div', { className: 'space-y-3' }, [
        el('div', { className: 'flex items-center justify-center md:justify-start space-x-3' }, [
            el('div', { className: badgeClass, text: brand.initials }),
            el('span', {
                className: 'font-extrabold text-white text-base sm:text-lg tracking-tight',
                text: brand.name
            })
        ]),
        el('p', { className: 'text-xs text-slate-300', text: brand.quote })
    ]);

    const socialCol = el(
        'div',
        { className: 'flex justify-center space-x-6 text-xl' },
        footer.socials.map((social) =>
            el(
                'a',
                {
                    href: social.href,
                    target: social.external ? '_blank' : null,
                    rel: social.external ? 'noopener noreferrer' : null,
                    'aria-label': social.label,
                    className: 'text-slate-200 hover:text-cyan-400 transition-colors'
                },
                [el('i', { className: social.iconClass })]
            )
        )
    );

    const copyrightCol = el('div', { className: 'text-center md:text-right space-y-2' }, [
        el('p', { className: 'text-xs text-slate-300', text: footer.copyright }),
        el(
            'a',
            {
                href: footer.cvLink.href,
                target: '_blank',
                rel: 'noopener noreferrer',
                className: 'text-xs text-cyan-400 font-bold hover:underline inline-flex items-center space-x-1'
            },
            [
                el('span', { text: footer.cvLink.label }),
                el('i', { className: 'fa-solid fa-arrow-up-right-from-square text-[10px]' })
            ]
        )
    ]);

    const grid = el(
        'div',
        {
            className: 'max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 items-center text-center md:text-left w-full'
        },
        [brandCol, socialCol, copyrightCol]
    );

    clearAndAppend(container, [grid]);
}
