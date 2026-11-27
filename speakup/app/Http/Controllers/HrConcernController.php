<?php

namespace App\Http\Controllers;

use App\Enums\ConcernStatus;
use App\Http\Resources\ConcernResource;
use App\Http\Resources\ConcernDetailResource;
use App\Models\Concern;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class HrConcernController extends Controller
{
    public function index(Request $request)
    {
        $request->validate([
            'status' => ['nullable', Rule::enum(ConcernStatus::class)],
        ]);

        $concerns = Concern::with('user:id,name,email,role')
            ->when($request->query('status'), fn($query, $status) => $query->where('status', $status))
            ->latest()
            ->paginate(15)
            ->withQueryString();

        return ConcernResource::collection($concerns);
    }

    public function stats()
    {
        $counts = DB::table('concerns')
            ->selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        $result = [];

        foreach (ConcernStatus::cases() as $status) {
            $result[$status->value] = $counts[$status->value] ?? 0;
        }

        $result['total'] = array_sum($result);

        return $result;
    }

    public function updateStatus(Request $request, Concern $concern)
    {
        $data = $request->validate([
            'status' => ['required', Rule::enum(ConcernStatus::class)],
        ]);

        $status = ConcernStatus::from($data['status']);
        $reopened = $status === ConcernStatus::Pending;

        $concern->status = $status;
        $concern->reviewed_by = $reopened ? null : $request->user()->id;
        $concern->reviewed_at = $reopened ? null : now();
        $concern->save();

        return ConcernDetailResource::make(
            $concern->load('user:id,name,email,role', 'reviewer:id,name,email,role')
        );
    }
}