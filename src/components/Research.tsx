import ReactMarkdown from 'react-markdown';

export interface Publication {
    title?: string;
    authors?: string[] | string;
    year?: string | number;
    date?: string;
    link?: string;
    abstract?: string;
}

export interface EventItem {
    id: string;
    title: string;
    date: string;
    description: string;
}

export const ResearchHighlight = ({ markdown }: { markdown: string }) => {
    return <ReactMarkdown>{markdown}</ReactMarkdown>;
}

export const ResearchPublications = ({ items, limit, heading = "Recent Publications" }: { items: Publication[]; limit?: number; heading?: string }) => {
    const data = limit ? items.slice(0, limit) : items;

    return (
        <>
            <div className="box-title">{heading}</div>
            <div className="box-body">
                {data.length === 0 ? (
                    <p>No publications found.</p>
                ) : (
                    <ul className="pub-list">
                        {data.map((element, idx) => {
                            const title = element.title || "Untitled";
                            const authors = element.authors && (Array.isArray(element.authors)
                                ? element.authors.join(", ")
                                : element.authors);
                            const year = element.year || element.date || "";
                            return (
                                <li key={idx} className="pub-item">
                                    <a
                                        href={element.link || "#"}
                                        className="pub-title"
                                        target={element.link ? "_blank" : undefined}
                                        rel={element.link ? "noopener noreferrer" : undefined}
                                    >
                                        {title}
                                    </a>
                                    {(authors || year) && (
                                        <span className="pub-meta">{[authors, year].filter(Boolean).join(" • ")}</span>
                                    )}
                                    {element.abstract && <p className="pub-abstract">{element.abstract}</p>}
                                </li>
                            );
                        })}
                    </ul>
                )}
            </div>
        </>
    );
}


export const ResearchAreas = () => {
    return (
        <>
            <div className="box-title">Research Areas</div>
            <div className="box-body">
                <ul className="check-list">
                    <li>Programming languages</li>
                    <li>Advanced Materials</li>
                    <li>Artificial Intelligence</li>
                    <li>Intermediate Representation</li>
                    <li>Computing platforms</li>
                    <li>Native Code Generators</li>
                </ul>
            </div>
        </>
    );
}
