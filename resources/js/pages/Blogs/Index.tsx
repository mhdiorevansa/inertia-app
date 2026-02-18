import { useState } from 'react';
import CreateModal from '@/components/Blog/CreateModal';
import type { Blog } from '@/types/blog';

interface Props {
    blogs: {
        data: Blog[];
    };
}

export default function Index({ blogs }: Props) {
    const [open, setOpen] = useState<boolean>(false);
    return (
        <div className="p-10">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-semibold text-gray-800">Blog List</h1>
                <button className="rounded-lg bg-black px-4 py-2 text-sm text-white hover:bg-gray-800" onClick={() => setOpen(true)}>
                    + Create Blog
                </button>
            </div>

            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full border-collapse text-left">
                    <thead className="bg-gray-50 text-sm text-gray-600">
                        <tr>
                            <th className="px-6 py-3 font-medium">Title</th>
                            <th className="px-6 py-3 font-medium">Content</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {blogs.data.map((blog) => (
                            <tr key={blog.id} className="transition hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-800">{blog.title}</td>
                                <td className="line-clamp-2 px-6 py-4 text-gray-600">{blog.content}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* modal create */}
            {open && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
                        <CreateModal onClose={() => setOpen(false)} />
                    </div>
                </div>
            )}
        </div>
    );
}
