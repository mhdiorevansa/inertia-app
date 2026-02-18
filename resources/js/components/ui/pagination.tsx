import { router } from "@inertiajs/react";
import type { Pagination } from "@/types/pagination";

interface Props {
    links: Pagination[];
}

export default function PaginationUi ({links}: Props) {
    return (
        <div className="mt-6 flex gap-2">
            {links.map((link, i) => (
                <button
                    key={i}
                    disabled={!link.url}
                    onClick={() => link.url && router.visit(link.url)}
                    className={`rounded-md px-3 py-1 text-sm ${link.active ? 'bg-black text-white' : 'bg-gray-100'} ${!link.url && 'opacity-40'} `}
                    dangerouslySetInnerHTML={{ __html: link.label }}
                />
            ))}
        </div>
    )
}