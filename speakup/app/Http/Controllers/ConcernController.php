<?php

namespace App\Http\Controllers;

use App\Http\Resources\ConcernResource;
use App\Http\Resources\ConcernDetailResource;
use App\Models\Concern;
use Illuminate\Support\Facades\Gate;
use Illuminate\Http\Request;

class ConcernController extends Controller
{
    // get all concerns
    public function index(Request $request)
    {
        $concerns = $request->user()
            ->concerns()
            ->with('user:id,name,email,role')
            ->latest()
            ->paginate(15);

        return ConcernResource::collection($concerns);
    }

    // create new concern
    public function store(Request $request)
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'body' => ['required', 'string', 'max:5000'],
        ]);

        if ($request->user()->isHr()) {
            abort(403);
        }

        $concern = $request->user()->concerns()->create($data);
        $concern->refresh();
        $concern->load('user:id,name,email,role');

        return ConcernDetailResource::make($concern)
            ->response()
            ->setStatusCode(201);
    }

    /**
     * Display the specified resource.
     */
    public function show(Concern $concern)
    {
        Gate::authorize('view', $concern);

        return ConcernDetailResource::make(
            $concern->load('user:id,name,email,role', 'reviewer:id,name,email,role')
        );
    }
}
