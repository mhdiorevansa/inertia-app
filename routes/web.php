<?php

use App\Http\Controllers\BlogController;
use Illuminate\Support\Facades\Route;

Route::get('/', function () {
    return redirect("/blogs");
})->name('home');

Route::resource('blogs', BlogController::class);
