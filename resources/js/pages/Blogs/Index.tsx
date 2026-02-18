import { router } from '@inertiajs/react';
import { useState } from 'react';
import CreateModal from '@/components/Blog/CreateModal';
import DeleteModal from '@/components/Blog/DeleteModal';
import EditModal from '@/components/Blog/EditModal';
import PaginationUi from '@/components/ui/pagination';
import type { Blog } from '@/types/blog';
import type { Pagination } from '@/types/pagination';

interface Props {
    blogs: {
        data: Blog[];
        links: Pagination[];
    };
    filters: {
        search?: string;
        sort?: string;
        direction?: 'asc' | 'desc';
    }
}

export default function Index({ blogs, filters }: Props) {
    const [openCreateModal, setOpenCreateModal] = useState<boolean>(false);
    const [openUpdateModal, setOpenUpdateModal] = useState<boolean>(false);
    const [openDeleteModal, setOpenDeleteModal] = useState<boolean>(false);
    const [selectedBlog, setSelectedBlog] = useState<Blog | null>(null);
    const [search, setSearch] = useState<string>(filters.search ?? '');
    const [sort, setSort] = useState<string>(filters.sort ?? 'created_at');
    const [direction, setDirection] = useState<string>(filters.direction ?? 'desc' );

    function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
        setSearch(e.target.value);
        router.get('/blogs', {search: e.target.value}, {
            preserveState: true,
            replace: true,
        });
    }
    
    function handleSort(column: string) {
        let newDirection = 'asc';
        if (sort === column && direction === 'asc') {
            newDirection = 'desc';
        }
        setSort(column);
        setDirection(newDirection);
        router.get('blogs', {
            search: search,
            sort: column,
            direction: newDirection
        }, {
            preserveState: true,
            replace: true,
            preserveScroll: true,
        });
    }

    return (
        <div className="p-10">
            <div className="mb-6 flex items-center justify-between">
                <h1 className="text-2xl font-semibold text-gray-800">Blog List</h1>
                <button className="rounded-lg bg-black px-4 py-2 text-sm text-white hover:bg-gray-800" onClick={() => setOpenCreateModal(true)}>
                    Create Blog
                </button>
            </div>

            {/* search input */}
            <input type="text" className='p-2 border border-slate-200 rounded-md' placeholder='Cari judul blog' value={search} onChange={handleSearch} />

            <div className="mt-5 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <table className="w-full border-collapse text-left">
                    <thead className="bg-gray-50 text-sm text-gray-600">
                        <tr>
                            <th className="px-6 py-3 font-medium cursor-pointer" onClick={() => handleSort('title')}>
                                Title
                                {sort === 'title' && (
                                    <span className='ml-1'>{direction === 'asc' ? '↑' : '↓'}</span>
                                )}
                            </th>
                            <th className="px-6 py-3 font-medium">Content</th>
                            <th className="px-6 py-3 font-medium">Aksi</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 text-sm">
                        {blogs.data.map((blog) => (
                            <tr key={blog.id} className="transition hover:bg-gray-50">
                                <td className="px-6 py-4 font-medium text-gray-800">{blog.title}</td>
                                <td className="px-6 py-4 text-gray-600">{blog.content}</td>
                                <td className="flex items-center justify-center gap-x-5 px-6 py-4 text-gray-600">
                                    <button
                                        className="rounded-md border border-yellow-600 bg-yellow-200 p-1 text-yellow-600"
                                        onClick={() => {
                                            setOpenUpdateModal(true);
                                            setSelectedBlog(blog);
                                        }}
                                    >
                                        Edit
                                    </button>
                                    <button
                                        className="rounded-md border border-red-600 bg-red-200 p-1 text-red-600"
                                        onClick={() => {
                                            setOpenDeleteModal(true);
                                            setSelectedBlog(blog);
                                        }}
                                    >
                                        Hapus
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* pagination */}
            <PaginationUi links={blogs.links} />

            {/* modal create */}
            {openCreateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
                        <CreateModal onClose={() => setOpenCreateModal(false)} />
                    </div>
                </div>
            )}

            {/* modal update */}
            {openUpdateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
                        <EditModal onClose={() => setOpenUpdateModal(false)} blog={selectedBlog} />
                    </div>
                </div>
            )}

            {/* modal delete */}
            {openDeleteModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
                    <div className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl">
                        <DeleteModal onClose={() => setOpenDeleteModal(false)} blog={selectedBlog} />
                    </div>
                </div>
            )}
        </div>
    );
}
