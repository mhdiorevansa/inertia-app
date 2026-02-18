import { useForm } from '@inertiajs/react';

interface Props {
    onClose: () => void;
}

export default function CreateModal({ onClose }: Props) {
    const { data, setData, post, processing, reset, errors } = useForm({
        title: '',
        content: '',
    });

    function submit(e: React.FormEvent) {
        e.preventDefault();
        post('/blogs', {
            onSuccess: () => {
                reset();
                onClose();
            },
        });
    }

    return (
        <form onSubmit={submit}>
            <h2 className="mb-4 text-lg font-semibold">Create Blog</h2>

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
            </div>

            <div className="flex justify-end gap-2">
                <button type="button" onClick={onClose} className="rounded-lg border px-4 py-2">
                    Cancel
                </button>
                <button disabled={processing} className="rounded-lg bg-black px-4 py-2 text-white">
                    Save
                </button>
            </div>
        </form>
    );
}
