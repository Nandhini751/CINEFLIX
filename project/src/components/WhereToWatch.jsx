
import { useEffect, useState } from 'react';
import './WhereToWatch.css';

const platformLinks = {
    netflix: 'https://www.netflix.com/in/',
    primevideo: 'https://www.primevideo.com/',
    hotstar: 'https://www.jiohotstar.com/',
    appletv: 'https://tv.apple.com/in',
    zee5: 'https://www.zee5.com/',
    sonyliv: 'https://www.sonyliv.com/',
    sunnxt: 'https://www.sunnxt.com/',
    aha: 'https://www.aha.video/',
    lionsgateplay: 'https://www.lionsgateplay.com/in/',
    crunchyroll: 'https://www.crunchyroll.com/',
    vimoviesandtv: 'https://moviesandtv.myvi.in/',
    //hotstar: 'https://www.jiohotstar.com/',
    // vimoviesandtv: 'https://moviesandtv.myvi.in/',
};

// Backup logos used only when TMDB does not provide a logo.

const platformLogos = {
    netflix: 'https://cdn.simpleicons.org/netflix/E50914',

    primevideo: 'https://commons.wikimedia.org/wiki/Special:FilePath/Prime_Video_logo_(2024).svg',

    appletv: 'https://cdn.simpleicons.org/appletv/000000',

    zee5: 'https://commons.wikimedia.org/wiki/Special:FilePath/ZEE5_2025.svg',
hotstar: 'https://cdn.jiostar.com/jiostar/wp-content/uploads/2025/07/JioHot-Star-1.png',
vimoviesandtv: 'data:image/png;base64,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'};

function normalizeName(name) {
    return (name || '')
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '');
}

function getProviderKey(name) {
    const normalized = normalizeName(name);

    if (
        normalized === 'amazon' ||
        normalized === 'amazonprimevideo' ||
        normalized === 'primevideo'
    ) {
        return 'primevideo';
    }

    if (
        normalized === 'hotstar' ||
        normalized === 'jiohotstar'
    ) {
        return 'hotstar';
    }
    if (
    normalized === 'vimoviesandtv' ||
    normalized === 'vimtv'
) {
    return 'vimoviesandtv';
}
    if (
    normalized === 'vimoviesandtv' ||
    normalized === 'vimtv'
) {
    return 'vimoviesandtv';
}

    return normalized;
}

function getFallbackName(name) {
    const words = (name || '').trim().split(/\s+/);

    if (words.length > 1) {
        return words
            .map(word => word[0])
            .join('')
            .slice(0, 2)
            .toUpperCase();
    }

    return (name || '?').slice(0, 2).toUpperCase();
}

function getPlatformLink(name) {
    return platformLinks[getProviderKey(name)] || '';
}

function getWatchmodeLink(name, sources) {
    const key = getProviderKey(name);

    const matchedSource = sources.find(source =>
        getProviderKey(source.name) === key &&
        source.web_url
    );

    return matchedSource?.web_url || '';
}

function getUniqueProviders(tmdbProviders, watchSources) {
    const allProviders = [
        ...tmdbProviders,
        ...watchSources.map(source => ({
            provider_id: source.source_id,
            provider_name: source.name,
            logo_path: null
        }))
    ];

    const uniqueMap = new Map();

    allProviders.forEach(provider => {
        const key = getProviderKey(provider.provider_name);

        if (!key) return;

        if (!uniqueMap.has(key)) {
            uniqueMap.set(key, provider);
        } else {
            const existing = uniqueMap.get(key);

            if (!existing.logo_path && provider.logo_path) {
                uniqueMap.set(key, {
                    ...existing,
                    logo_path: provider.logo_path
                });
            }
        }
    });

    return Array.from(uniqueMap.values());
}

function WhereToWatch({ type, contentId, tmdbId }) {
    const [providers, setProviders] = useState([]);
    const [watchSources, setWatchSources] = useState([]);
    const [watchLink, setWatchLink] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        const tmdbEndpoint =
            type === 'movie'
                ? `http://localhost:8081/api/movies/${contentId}/providers`
                : `http://localhost:8081/api/tv/${contentId}/providers`;

        const watchmodeEndpoint =
            type === 'movie'
                ? `http://localhost:8081/api/watchmode/movie/${tmdbId}`
                : `http://localhost:8081/api/watchmode/tv/${tmdbId}`;

        setLoading(true);
        setProviders([]);
        setWatchSources([]);
        setWatchLink('');

        async function fetchProviders() {
            try {
                const response = await fetch(tmdbEndpoint);

                if (!response.ok) {
                    throw new Error(`TMDB error: ${response.status}`);
                }

                const data = await response.json();

                if (!active) return;

                setWatchLink(data?.link || '');

                setProviders([
                    ...(data?.flatrate || []),
                    ...(data?.rent || []),
                    ...(data?.buy || [])
                ]);
            } catch (error) {
                console.error('TMDB provider error:', error);

                if (active) setProviders([]);
            }
        }

        async function fetchWatchmode() {
            if (!tmdbId) {
                setWatchSources([]);
                return;
            }

            try {
                const response = await fetch(watchmodeEndpoint);

                if (!response.ok) {
                    throw new Error(`Watchmode error: ${response.status}`);
                }

                const data = await response.json();

                if (active) {
                    setWatchSources(
                        Array.isArray(data) ? data : []
                    );
                }
            } catch (error) {
                console.error('Watchmode error:', error);

                if (active) setWatchSources([]);
            }
        }

        async function loadData() {
            await Promise.all([
                fetchProviders(),
                fetchWatchmode()
            ]);

            if (active) setLoading(false);
        }

        loadData();

        return () => {
            active = false;
        };
    }, [type, contentId, tmdbId]);

    if (loading) {
        return (
            <section className="where-to-watch">
                <h2>Where to Watch</h2>
                <p className="provider-subtitle">
                    Finding available platforms...
                </p>
            </section>
        );
    }

    const displayProviders = getUniqueProviders(
        providers,
        watchSources
    );

    if (displayProviders.length === 0) {
        return (
            <section className="where-to-watch">
                <h2>Where to Watch</h2>
                <p className="provider-subtitle">
                    No streaming information available in India.
                </p>
            </section>
        );
    }

    return (
        <section className="where-to-watch">
            <h2>Where to Watch</h2>

            <p className="provider-subtitle">
                Available platforms in India
            </p>

            <div className="provider-grid">
                {displayProviders.map(provider => {
                    const key = getProviderKey(provider.provider_name);

                    const tmdbLogo = provider.logo_path
                        ? `https://image.tmdb.org/t/p/w92${provider.logo_path}`
                        : '';

                    const backupLogo = platformLogos[key] || '';

const logo = key === 'hotstar'
    ? backupLogo || tmdbLogo
    : tmdbLogo || backupLogo;
                    const platformUrl =
                        getWatchmodeLink(
                            provider.provider_name,
                            watchSources
                        ) ||
                        getPlatformLink(provider.provider_name) ||
                        watchLink;

                    return (
                        <a
                            href={platformUrl || undefined}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`provider-card ${!platformUrl ? 'provider-disabled' : ''
                                }`}
                            key={key}
                            title={`Visit ${provider.provider_name}`}
                            onClick={event => {
                                if (!platformUrl) {
                                    event.preventDefault();
                                }
                            }}
                        >
                            <div className="provider-logo-box">
                                <img
                                    src={logo || undefined}
                                    alt={provider.provider_name}
                                    style={{
                                        display: logo ? 'block' : 'none'
                                    }}
                                    data-fallback-src={tmdbLogo ? backupLogo : ''}
                                    onError={event => {
                                        const img = event.currentTarget;
                                        const fallback = img.dataset.fallbackSrc;

                                        if (
                                            fallback &&
                                            img.dataset.fallbackTried !== 'true'
                                        ) {
                                            img.dataset.fallbackTried = 'true';
                                            img.src = fallback;
                                            return;
                                        }

                                        img.style.display = 'none';

                                        const initials =
                                            img.nextElementSibling;

                                        if (initials) {
                                            initials.style.display = 'flex';
                                        }
                                    }}
                                />

                                <span
                                    className="provider-logo-fallback"
                                    style={{
                                        display: logo ? 'none' : 'flex'
                                    }}
                                >
                                    {getFallbackName(provider.provider_name)}
                                </span>
                            </div>

                            <span className="provider-name">
                                {provider.provider_name}
                            </span>
                        </a>
                    );
                })}
            </div>

            {watchLink && (
                <a
                    href={watchLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="all-options-link"
                >
                    View all watch options ↗
                </a>
            )}
        </section>
    );
}

export default WhereToWatch;
