import React from 'react';
import { NavLink } from 'react-router-dom';
import { PROFILE } from '../constants';

const navItemClass = 'inline-flex min-h-11 items-center border-b-2 px-1 text-sm outline-offset-2 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent';

const linkClass = ({ isActive }: { isActive: boolean }) =>
    `${navItemClass} ${isActive ? 'border-accent font-semibold text-ink' : 'border-transparent text-muted hover:text-ink'}`;

export const TopBar: React.FC = () => (
    <header className="sticky top-0 z-40 bg-paper/85 backdrop-blur-sm border-b border-line">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 min-h-14 flex flex-wrap items-center justify-between gap-x-4">
            <NavLink to="/" className="inline-flex min-h-11 items-center rounded-sm font-arial text-[17px] font-bold tracking-tight text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent">
                Liang-Chi Chen
            </NavLink>
            <nav aria-label="Main navigation" className="flex w-full flex-wrap items-center justify-between gap-x-1 sm:w-auto sm:justify-start sm:gap-x-3">
                <NavLink to="/" end className={linkClass}>About</NavLink>
                <NavLink to="/publications" className={linkClass}>Publications</NavLink>
                <NavLink to="/travel" className={linkClass}>Travel</NavLink>
                <NavLink to="/visitors" className={linkClass}>Visitors</NavLink>
                <a
                    target="_blank"
                    rel="noreferrer"
                    href={PROFILE.cvLink}
                    className={`${navItemClass} border-transparent text-accent underline-offset-4 hover:underline`}
                >
                    CV
                </a>
            </nav>
        </div>
    </header>
);
