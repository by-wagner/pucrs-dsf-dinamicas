import React from 'react';
import {Link, useLocation} from 'react-router-dom';
import './breadcrumbs.css';

function toLabel(segment) {
    const map = {
        '': 'Home',
        'about': 'About',
        'products': 'Products',
        'contact': 'Contact',
    };

    if (map[segment] !== undefined) return map[segment];

    const s = decodeURIComponent(segment).replace(/-/g, ' ');
    return s.replace(/\b\w/g, (m) => m.toUpperCase());
}

export default function Breadcrumbs() {
    const location = useLocation();
    const parts = location.pathname.split('/').filter(Boolean);

    const crumbs = [
        {path: '/', label: 'Home'},
        ...parts.map((seg, idx) => {
            const path = '/' + parts.slice(0, idx + 1).join('/');
            const label = toLabel(seg);
            return {path, label};
        }),
    ];

    return (
        <div className="caminho">
            {crumbs.map((c, i) => (
                <React.Fragment key={c.path || i}>
                    {i > 0 && <span>›</span>}
                    {i < crumbs.length - 1 ? (
                        <Link to={c.path}>{c.label}</Link>
                    ) : (
                        <span>{c.label}</span>
                    )}
                </React.Fragment>
            ))}
        </div>
    );
}