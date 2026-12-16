import { Search } from "lucide-react";

const SearchBar = () => {
    return (
        <>
            <button
                type="button"
                className="flex w-full items-center gap-3 rounded-full border border-[#DDDDDD] bg-white px-4 py-2.5 text-left shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-shadow hover:shadow-[0_3px_12px_rgba(0,0,0,0.12)] md:hidden"
            >
                <Search
                    className="h-4 w-4 shrink-0 text-[#222222]"
                    strokeWidth={2.4}
                />
                <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-[#222222]">
                        Start your search
                    </p>
                    <p className="truncate text-xs text-[#717171]">
                        Anywhere · Anytime · Add guests
                    </p>
                </div>
            </button>

            {/* Tablet & Desktop Search Pill (md+) */}
            <div className="hidden items-center rounded-full border border-[#DDDDDD] bg-white py-1.5 pl-3 pr-2 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.05)] transition-shadow duration-200 hover:shadow-[0_2px_4px_rgba(0,0,0,0.12),0_4px_12px_rgba(0,0,0,0.08)] md:flex">
                {/* Anywhere */}
                <button
                    type="button"
                    className="flex items-center gap-2 rounded-full px-2.5 py-1.5 text-sm font-medium text-[#222222] transition-colors hover:bg-[#F7F7F7] whitespace-nowrap"
                >
                    <svg
                        viewBox="0 0 28 28"
                        fill="none"
                        className="h-6 w-6 shrink-0"
                        aria-hidden="true"
                    >
                        <path
                            d="M4 11.5L15 5l9 4v13H4V11.5z"
                            fill="#EAEAEA"
                            stroke="#484848"
                            strokeWidth="1.2"
                            strokeLinejoin="round"
                        />
                        <path d="M15 5l9 4v13h-4V9.5L15 5z" fill="#D4D4D4" />
                        <path
                            d="M3 12l12-7 10 4.5"
                            stroke="#333333"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        />
                        <rect
                            x="8.5"
                            y="15"
                            width="3.5"
                            height="7"
                            rx="0.5"
                            fill="#FF385C"
                        />
                        <rect
                            x="14"
                            y="14"
                            width="3.5"
                            height="3.5"
                            rx="0.5"
                            fill="#FFFFFF"
                            stroke="#484848"
                            strokeWidth="0.9"
                        />
                        <circle cx="22.5" cy="14" r="3" fill="#65A30D" />
                        <rect
                            x="22"
                            y="16.5"
                            width="1"
                            height="5.5"
                            fill="#78350F"
                        />
                    </svg>
                    <span>Anywhere</span>
                </button>

                <span className="h-6 w-px bg-[#DDDDDD]" aria-hidden="true" />

                {/* Anytime */}
                <button
                    type="button"
                    className="rounded-full px-4 py-1.5 text-sm font-medium text-[#222222] transition-colors hover:bg-[#F7F7F7] whitespace-nowrap"
                >
                    Anytime
                </button>

                <span className="h-6 w-px bg-[#DDDDDD]" aria-hidden="true" />

                {/* Add guests + Search */}
                <div className="flex items-center">
                    <button
                        type="button"
                        className="rounded-full py-1.5 pl-4 pr-3 text-sm font-medium text-[#222222] transition-colors hover:bg-[#F7F7F7] whitespace-nowrap"
                    >
                        Add guests
                    </button>
                    <button
                        type="button"
                        aria-label="Search"
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#FF385C] text-white transition-colors hover:bg-[#E00B41] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF385C] focus-visible:ring-offset-2"
                    >
                        <Search className="h-3.5 w-3.5" strokeWidth={2.8} />
                    </button>
                </div>
            </div>
        </>
    );
};

export default SearchBar;
