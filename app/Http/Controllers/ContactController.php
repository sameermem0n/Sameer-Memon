<?php

namespace App\Http\Controllers;

use App\Mail\ContactMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ContactController extends Controller
{
    public function store(Request $request): JsonResponse
    {
        if (app()->isProduction() && in_array(config('mail.default'), ['log', 'array', 'failover'], true)) {
            return response()->json([
                'message' => 'Email delivery is not configured. Please try again later.',
            ], 503);
        }

        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'email' => ['required', 'email', 'max:254'],
            'message' => ['required', 'string', 'min:10', 'max:5000'],
        ]);

        Mail::to(config('portfolio.contact_email'))->send(new ContactMessage(
            senderName: $data['name'],
            senderEmail: $data['email'],
            messageBody: $data['message'],
        ));

        return response()->json([
            'message' => 'Thanks for reaching out. Your message has been sent.',
        ]);
    }
}
