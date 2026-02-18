<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BlogController extends Controller
{
    public function index()
    {
        $sort = \request('sort', 'created_at');
        $direction = \request('direction', 'desc');
        $blogs = Blog::query()->when(\request('search'), function ($q) {
            $q->where('title', 'like', '%' . \request('search') . '%');
        })->orderBy($sort, $direction)->latest()->paginate(5)->withQueryString();
        return Inertia::render('Blogs/Index', [
            'blogs' => $blogs,
            'filters' =>  [
                'search' => \request('search'),
                'sort' => $sort,
                'direction' => $direction
            ]
        ]);
    }

    public function store(Request $request)
    {
        Blog::create($request->validate([
            'title' => 'required',
            'content' => 'required'
        ]));
        return redirect()->route('blogs.index');
    }

    public function update(Request $request, Blog $blog)
    {
        $blog->update($request->validate([
            'title' => 'required',
            'content' => 'required'
        ]));
        return \redirect()->route('blogs.index');
    }

    public function destroy(Blog $blog)
    {
        $blog->delete();
        return \redirect()->route('blogs.index');
    }
}
