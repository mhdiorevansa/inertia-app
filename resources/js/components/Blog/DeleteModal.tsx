import { router } from '@inertiajs/react';
import type { Blog } from '@/types/blog';

interface Props {
    onClose: () => void;
    blog: Blog | null;
}

export default function DeleteModal({ onClose, blog }: Props) {
    function handleDelete() {
        if (!blog) return;
        router.delete(`/blogs/${blog.id}`, {
            onSuccess: () => {
                onClose();
            },
        });
    }

    return (
        <div>
            <h2 className="mb-4 text-lg font-semibold">Delete Blog</h2>
            <p className="mb-4">Apakah anda yakin untuk menghapus blog ini?</p>
            <div className="flex justify-end gap-2">
                <button type="button" className="rounded-lg border px-4 py-2" onClick={onClose}>
                    Cancel
                </button>
                <button className="rounded-lg bg-red-500 px-4 py-2 text-white" onClick={handleDelete}>
                    Delete
                </button>
            </div>
        </div>
    );
}
