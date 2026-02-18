<?php

namespace App\Http\Controllers;

use App\Models\Blog;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BlogController extends Controller
{
    public function index()
    {
        return Inertia::render('Blogs/Index', [
            'blogs' => Blog::latest()->paginate(5)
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
}
