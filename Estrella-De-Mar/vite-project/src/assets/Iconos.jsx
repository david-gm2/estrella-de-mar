export function List(props) {
    return (<svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <line x1="3" y1="6" x2="21" y2="6" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
    )
}

export function Loupe(props) {
    return (
        <svg {...props} viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="18" cy="18" r="10" /><line x1="25" y1="25" x2="35" y2="35" /></svg>
    )
}

export function Profile(props) {
    return (
        <svg {...props} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 12C14.2091 12 16 10.2091 16 8C16 5.79086 14.2091 4 12 4C9.79086 4 8 5.79086 8 8C8 10.2091 9.79086 12 12 12Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" /><path d="M20.9999 20C20.9999 17.2386 17.7613 15 14.0001 15H9.99988C6.23846 15 2.99988 17.2386 2.99988 20" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" /></svg>
    )
}

export function Bag(props) {
    return (
        <svg {...props} fill="none" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M16 11V7C16 4.79086 14.2091 3 12 3C9.79086 3 8 4.79086 8 7V11M5 9H19L20 21H4L5 9Z" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" /></svg>
    )
}

export function Wishlist(props) {
    return (
        <svg
            {...props}
            viewBox="0 0 48 48"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            strokeLinecap="round"
            xmlns="http://www.w3.org/2000/svg"
        >
            <path
                d="M24 5
                   L29.39 17.02
                   L42.5 18.36
                   L32.5 27.97
                   L35.82 41.02
                   L24 33.5
                   L12.18 41.02
                   L15.5 27.97
                   L5.5 18.36
                   L18.61 17.02
                   Z"
            />
        </svg>
    );
}

export function Cart(props) {
    return (
        <svg
        {...props}
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round">
            <circle cx="8" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
        </svg>
    );
}