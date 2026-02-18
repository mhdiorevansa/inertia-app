import { useForm } from '@inertiajs/react';
import { useEffect } from 'react';
import type { Blog } from '@/types/blog';

interface Props {
    onClose: () => void;
    blog: Blog | null;
}

export default function EditModal({ onClose, blog }: Props) {
    const { data, setData, put, processing, reset, errors } = useForm({
        title: '',
        content: '',
    });

    useEffect(() => {
        if (blog) {
            setData({
                title: blog.title,
                content: blog.content,
            });
        }
    }, [blog, setData]);

    function submit(e: React.FormEvent) {
        e.preventDefault();
        if (!blog) return;
        put(`/blogs/${blog.id}`, {
            onSuccess: () => {
                reset();
                onClose();
            },
        });
    }

    return (
        <form onSubmit={submit}>
            <h2 className="mb-4 text-lg font-semibold">Edit Blog</h2>
            <div className="mb-3">
                <input
                    placeholder="Title"
                    className="w-full rounded-lg border px-3 py-2"
                    value={data.title}
                    onChange={(e) => setData('title', e.target.value)}
                />
                {errors.title && <div className="text-sm text-red-500">{errors.title}</div>}
            </div>
            <div className="mb-4">
                <textarea
                    placeholder="Content"
                    className="w-full rounded-lg border px-3 py-2"
                    value={data.content}
                    onChange={(e) => setData('content', e.target.value)}
                />
                {errors.content && <div className="text-sm text-red-500">{errors.content}</div>}
            </div>
            <div className="flex justify-end gap-2">
                <button type="button" className="rounded-lg border px-4 py-2" onClick={onClose}>
                    Cancel
                </button>
                <button disabled={processing} className="rounded-lg bg-black px-4 py-2 text-white">
                    Save
                </button>
            </div>
        </form>
    );
}
