<?php

namespace App\Mail;

use App\Models\ScheduledReport;
use App\Models\GeneratedReport;
use App\Models\User;
use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Attachment;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;
use Illuminate\Support\Facades\Storage;

class ScheduledReportMail extends Mailable
{
    use Queueable, SerializesModels;

    public ScheduledReport $scheduledReport;
    public GeneratedReport $generatedReport;
    public ?User $superAdmin;
    public array $reportDetails;

    /**
     * Create a new message instance.
     */
    public function __construct(ScheduledReport $scheduledReport, GeneratedReport $generatedReport, ?User $superAdmin = null, array $reportDetails = [])
    {
        $this->scheduledReport = $scheduledReport;
        $this->generatedReport = $generatedReport;
        $this->superAdmin = $superAdmin;
        $this->reportDetails = $reportDetails;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        $freq = ucfirst($this->scheduledReport->frequency);
        $type = ucfirst($this->scheduledReport->report_type);
        $libraryName = $this->scheduledReport->library ? $this->scheduledReport->library->name : 'SmartLib';

        return new Envelope(
            subject: "SmartLib {$freq} {$type} Report - {$libraryName}",
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.scheduled-report',
            with: [
                'scheduled' => $this->scheduledReport,
                'generated' => $this->generatedReport,
                'superAdmin' => $this->superAdmin,
                'library' => $this->scheduledReport->library,
                'librarian' => $this->scheduledReport->user,
                'details' => $this->reportDetails,
            ],
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        if ($this->generatedReport->file_path && Storage::disk('public')->exists($this->generatedReport->file_path)) {
            $fullPath = Storage::disk('public')->path($this->generatedReport->file_path);
            $mime = $this->generatedReport->format === 'pdf' ? 'application/pdf' : 'text/csv';

            return [
                Attachment::fromPath($fullPath)
                    ->as(basename($this->generatedReport->file_path))
                    ->withMime($mime),
            ];
        }

        return [];
    }
}
