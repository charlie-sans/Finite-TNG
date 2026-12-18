import { useEffect, useState } from 'react';
import type { Dispatch, SetStateAction } from 'react';
import ReactMarkdown from 'react-markdown';
import { ResearchAreas, ResearchHighlight, ResearchPublications, type Publication, type EventItem } from './Research';
import TeamPage from './Team';

type Page = "default" | "research" | "publications" | "Contact" | "Forums" | "team" | "partners";

export interface BreakthroughTeaser {
    slug: string;
    title: string;
    summary: string;
    status: string;
    updated: string;
    tags: string[];
}

const UpcomingEvents = ({ events }: { events: EventItem[] }) => {
    if (events.length === 0) {
        return <p>We do not have any events at the moment.</p>;
    }

    return (
        <>
            {events.map(e => (
                <div key={e.id} className="event-item">
                    <h3>{e.title} ({e.date})</h3>
                    <ReactMarkdown>{e.description}</ReactMarkdown>
                </div>
            ))}
        </>
    );
};


export const MainPage = ({ CValue, publications, currentFocus, events, breakthrough }: { CValue: string; publications: Publication[]; currentFocus: string; events: EventItem[]; breakthrough: BreakthroughTeaser | null }) => {
    const [currentPage, setCurrentPage] = useState<Page>("default");

    const breadcrumb: Record<Page, string> = {
        default: "Home",
        research: "Research",
        publications: "Publications",
        Contact: "Contact Us",
        team: "Team",
        partners: "Partners",
        Forums: "Forums"
    };

    return (
        <div className="page-frame">
            <div className="utility-bar">
                <div className="utility-inner">
                    <span className="utility-links">
                        <a href="#default" onClick={() => setCurrentPage("default")}>Home</a>
                        <span className="utility-sep">|</span>
                        <a href="#publications" onClick={() => setCurrentPage("publications")}>Publications</a>
                        <span className="utility-sep">|</span>
                        <a href="#team" onClick={() => setCurrentPage("team")}>Team</a>
                        <span className="utility-sep">|</span>
                        <a href="https://discord.gg/mVy6m6x2dU">Community</a>
                        <span className="utility-sep">|</span>
                    <a className="utility-login" href="https://fynite.boards.net/">Forums</a>
                    </span>
                    <a className="utility-login" href="https://admin.finite.ovh">Login</a>
                </div>
            </div>

            <header className="masthead">
                <div className="header-content">
                    <div className="logo">
                        <div>
                            <div className="logo-text">F<span className="logo-accent">INITE</span></div>
                            <div className="tagline">Advanced Research &amp; Development Group</div>
                        </div>
                    </div>
                    <div className="info-panel">
                        <div className="info-panel-line">{CValue}</div>
                        <div className="info-panel-accent">Innovating Tomorrow</div>
                    </div>
                </div>
            </header>

            <nav className="nav-bar" aria-label="Main navigation">
                <ul className="nav-menu" role="menubar">
                    <li role="none">
                        <button role="menuitem" className={`nav-item ${currentPage === "default" ? 'active' : ''}`} onClick={() => setCurrentPage("default")}>Home</button>
                    </li>
                    <li role="none">
                        <button role="menuitem" className={`nav-item ${currentPage === "publications" ? 'active' : ''}`} onClick={() => setCurrentPage("publications")}>Publications</button>
                    </li>
                    <li role="none">
                        <a className="nav-item" href="/breakthroughs">Breakthroughs</a>
                    </li>
                    <li role="none">
                        <button role="menuitem" className={`nav-item ${currentPage === "team" ? 'active' : ''}`} onClick={() => setCurrentPage("team")}>Team <span className="badge">New</span></button>
                    </li>
                    <li role="none">
                        <button role="menuitem" className={`nav-item ${currentPage === "partners" ? 'active' : ''}`} onClick={() => setCurrentPage("partners")}>Partners</button>
                    </li>
                    <li role="none">
                        <button role="menuitem" className={`nav-item ${currentPage === "Contact" ? 'active' : ''}`} onClick={() => { window.location.href = "https://discord.gg/mVy6m6x2dU" }}>Contact</button>
                    </li>
                    
                </ul>
            </nav>

            <div className="breadcrumb">
                <a href="/">Finite Research Group</a>
                <span className="breadcrumb-sep">&rsaquo;</span>
                <span className="breadcrumb-current">{breadcrumb[currentPage]}</span>
            </div>

            <MainContent currentPage={currentPage} setCurrentPage={setCurrentPage} publications={publications} currentFocus={currentFocus} events={events} breakthrough={breakthrough} />

            <footer>
                <div className="footer-links">
                    <a href="/privacy">Privacy Statement</a>
                    <a href="/tos">Terms of Use</a>
                    <a id="contact" href="#contact">Contact</a>
                </div>
                <p>{CValue} All rights reserved.</p>
            </footer>
        </div>
    );
};

const DefaultContent = ({ currentFocus, breakthrough }: { currentFocus: string; breakthrough: BreakthroughTeaser | null }) => {
    return (
        <section className="box">
            <div className="box-title">Welcome to Finite R&amp;D</div>
            <div className="box-body prose">
                <p>At Finite Research Group, we push the boundaries of technology and innovation. Our interdisciplinary team works on cutting-edge projects in computational sciences, advanced materials, and future technologies.</p>

                <div className="research-highlight">
                    <ResearchHighlight markdown={currentFocus} />
                </div>

                <h3>Latest Breakthrough</h3>
                {breakthrough ? (
                    <div className="breakthrough-teaser">
                        <p className="breakthrough-meta">
                            {breakthrough.status} &middot; Updated {breakthrough.updated}
                            {breakthrough.tags.length > 0 && <> &middot; {breakthrough.tags.join(', ')}</>}
                        </p>
                        <p><strong>{breakthrough.title}.</strong> {breakthrough.summary}</p>
                        <p><a className="btn" href={`/breakthroughs/${breakthrough.slug}`}>Read the full research</a></p>
                    </div>
                ) : (
                    <p>Nothing right now, but check back later and we might have something!</p>
                )}
            </div>
        </section>
    );
}
const RoutingSystem = ({ currentPage, setCurrentPage, publications, currentFocus, breakthrough }: { currentPage: Page; setCurrentPage: Dispatch<SetStateAction<Page>>; publications: Publication[]; currentFocus: string; breakthrough: BreakthroughTeaser | null }) => {
    useEffect(() => {
        // Read current hash and set the page accordingly
        const setFromHash = () => {
            const path = window.location.hash;
            switch (path) {

                case "#publications":
                    setCurrentPage("publications");
                    break;
                case "#team":
                    setCurrentPage("team");
                    break;
                case "#partners":
                    setCurrentPage("partners");
                    break;
                case "#contact":
                    setCurrentPage("Contact");
                    break;
                default:
                    setCurrentPage("default");
            }
        };

        setFromHash();
        const handler = () => setFromHash();
        window.addEventListener('hashchange', handler);
        return () => window.removeEventListener('hashchange', handler);
    }, [setCurrentPage]);

    return (
        <>
            {currentPage === "default" && <DefaultContent currentFocus={currentFocus} breakthrough={breakthrough} />}
            {currentPage === "publications" && (
                <section className="box">
                    <ResearchPublications items={publications} heading="Publications" />
                </section>
            )}
            {currentPage === "team" && (
                <section className="box">
                    <div className="box-title">Team</div>
                    <div className="box-body">
                        <TeamPage />
                    </div>
                </section>
            )}
            {currentPage === "partners" && (
                <section className="box">
                    <div className="box-title">Our Partners</div>
                    <div className="box-body">
                        <p>We currently do not have any partners right now, if you wish to become one. please go to the contacts page and submit a ticket on our discord server</p>
                    </div>
                </section>
            )}
        </>
    );
}
export const MainContent = ({ currentPage, setCurrentPage, publications, currentFocus, events, breakthrough }: { currentPage: Page; setCurrentPage: Dispatch<SetStateAction<Page>>; publications: Publication[]; currentFocus: string; events: EventItem[]; breakthrough: BreakthroughTeaser | null }) => {
    const showContact = currentPage === 'Contact';
    useEffect(() => {
        // Keep the URL hash in sync with currentPage when navigating programmatically
        const map: Record<string, string> = {
            default: '',
            research: '#research',
            publications: '#publications',
            team: '#team',
            partners: '#partners',
            Contact: '#contact'
        };
        const newHash = map[currentPage] || '';
        if (window.location.hash !== newHash) {
            window.location.hash = newHash;
        }
    }, [currentPage]);

    function onformsubmit(e: React.FormEvent) {
        e.preventDefault();
        // grab all the data, form a email body then load it up in the users email client
        const form = e.target as HTMLFormElement;
        const name = (form.elements.namedItem('name') as HTMLInputElement).value;
        const email = (form.elements.namedItem('email') as HTMLInputElement).value;
        const message = (form.elements.namedItem('message') as HTMLInputElement).value;
        const subject = `Contact Form Submission from ${name}`;
        const body = `Name: ${name}%0D%0AEmail: ${email}%0D%0A%0D%0A${message}`;
        window.location.href = `mailto:Developers@finite.ovh?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    return (<>
        <main>
            <div className="main-column">
                {/* if yes, show contact form. else show main content */}
                {showContact && (
                    <section className="box">
                        <div className="box-title">Contact Us</div>
                        <div className="box-body">
                            <form onSubmit={onformsubmit}>
                                <label>Name:</label>
                                <input type="text" name="name" required />
                                <label>Email:</label>
                                <input type="email" name="email" required />
                                <label>Message:</label>
                                <textarea name="message" required></textarea>
                                <button type="submit">Send</button>
                            </form>
                        </div>
                    </section>
                )}
                {!showContact && (
                    <RoutingSystem currentPage={currentPage} setCurrentPage={setCurrentPage} publications={publications} currentFocus={currentFocus} breakthrough={breakthrough} />
                )}

                <section className="box">
                    <div className="box-title">Upcoming Events</div>
                    <div className="box-body">
                        <UpcomingEvents events={events} />
                    </div>
                </section>
            </div>

            <aside className="sidebar">
                <section className="box">
                    <ResearchAreas />
                </section>

                <section className="box">
                    <ResearchPublications items={publications} limit={5} />
                </section>
            </aside>
        </main></>)
}
