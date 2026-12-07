import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToSection } from '../../utils/navigationHelpers';

// Route-level SEO metadata
const BASE_URL = 'https://medixhospital.vercel.app';
const ROUTE_SEO = {
    '/': {
        title: 'Medix Hospital | Best Healthcare Solution & Maternity Care',
        description: 'Medix Hospital - Best healthcare solution in your city. Book doctor appointments, explore medical packages, 24/7 emergency care, and maternity services.',
        canonical: `${BASE_URL}/`,
    },
    '/home': {
        title: 'Medix Hospital | Best Healthcare Solution & Maternity Care',
        description: 'Medix Hospital - Best healthcare solution in your city. Book doctor appointments, explore medical packages, 24/7 emergency care, and maternity services.',
        canonical: `${BASE_URL}/`,
    },
    '/about': {
        title: 'About Us | Medix Hospital - Qualified Doctors & Maternity Care',
        description: 'Learn about Medix Hospital in Lucknow, our modern medical infrastructure, maternity care packages, qualified specialists, and 24/7 emergency support.',
        canonical: `${BASE_URL}/about`,
    },
    '/facilities': {
        title: 'Medical Facilities & Services | Medix Hospital',
        description: 'Explore 24/7 emergency care, surgery, outpatient checkups, ambulance services, in-house pharmacy, and blood testing facilities at Medix Hospital.',
        canonical: `${BASE_URL}/facilities`,
    },
    '/contacts': {
        title: 'Contact Us | Medix Hospital Lucknow',
        description: 'Contact Medix Hospital at 1254 Balaganj, Lucknow, Uttar Pradesh. Call +91 97345 67890, email medixhospital@gmail.com, or send us a message.',
        canonical: `${BASE_URL}/contacts`,
    },
};

function updateMetaTag(selector, attr, value) {
    const el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
}

export default function Scrolltotop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        const seo = ROUTE_SEO[pathname] || ROUTE_SEO['/'];
        document.title = seo.title;
        updateMetaTag('meta[name="description"]', 'content', seo.description);
        updateMetaTag('link[rel="canonical"]', 'href', seo.canonical);
        updateMetaTag('meta[property="og:title"]', 'content', seo.title);
        updateMetaTag('meta[property="og:description"]', 'content', seo.description);
        updateMetaTag('meta[property="og:url"]', 'content', seo.canonical);

        if (hash) {
            const targetId = hash.slice(1);
            if (scrollToSection(targetId)) {
                return undefined;
            }
            // Retry briefly while lazy-loaded route chunks finish mounting
            let attempts = 0;
            const timer = window.setInterval(() => {
                attempts += 1;
                if (scrollToSection(targetId) || attempts >= 15) {
                    window.clearInterval(timer);
                }
            }, 50);
            return () => window.clearInterval(timer);
        }

        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        return undefined;
    }, [pathname, hash]);

    return null;
}
