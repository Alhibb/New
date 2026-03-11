export function isInIframe(): boolean {
    try {
        return window.self !== window.top;
    } catch {
        // Cross-origin iframe throws on access to window.top
        return true;
    }
}

export function hasExtension(): boolean {
    return typeof (window as any).__sphereExtension !== 'undefined';
}

export function getEnvironment(): 'iframe' | 'extension' | 'standalone' {
    if (isInIframe()) return 'iframe';
    if (hasExtension()) return 'extension';
    return 'standalone';
}
