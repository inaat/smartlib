<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>SmartLib Automated Report</title>
    <style>
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
            background-color: #f8fafc;
            color: #334155;
            margin: 0;
            padding: 24px;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            background-color: #ffffff;
            border-radius: 16px;
            overflow: hidden;
            border: 1px solid #e2e8f0;
            box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
        }
        .header {
            background: linear-gradient(135deg, #059669 0%, #047857 100%);
            padding: 32px 28px;
            color: #ffffff;
            text-align: left;
        }
        .header h1 {
            margin: 0;
            font-size: 20px;
            font-weight: 800;
            letter-spacing: -0.02em;
        }
        .header p {
            margin: 6px 0 0 0;
            font-size: 13px;
            opacity: 0.9;
        }
        .content {
            padding: 28px;
        }
        .badge {
            display: inline-block;
            background-color: #ecfdf5;
            color: #065f46;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.05em;
            padding: 4px 10px;
            border-radius: 9999px;
            border: 1px solid #a7f3d0;
            margin-bottom: 16px;
        }
        .grid {
            display: table;
            width: 100%;
            margin: 20px 0;
            border-collapse: separate;
            border-spacing: 10px;
        }
        .grid-row {
            display: table-row;
        }
        .grid-cell {
            display: table-cell;
            background-color: #f8fafc;
            border: 1px solid #e2e8f0;
            border-radius: 12px;
            padding: 14px;
            width: 50%;
            vertical-align: top;
        }
        .cell-label {
            font-size: 10px;
            font-weight: 700;
            text-transform: uppercase;
            color: #94a3b8;
            margin-bottom: 4px;
        }
        .cell-value {
            font-size: 14px;
            font-weight: 700;
            color: #1e293b;
        }
        .notice-box {
            background-color: #f0fdf4;
            border: 1px solid #bbf7d0;
            border-radius: 12px;
            padding: 16px;
            margin: 20px 0;
        }
        .notice-box p {
            margin: 0;
            font-size: 12px;
            color: #166534;
            line-height: 1.5;
        }
        .footer {
            background-color: #f8fafc;
            border-top: 1px solid #e2e8f0;
            padding: 20px 28px;
            font-size: 11px;
            color: #94a3b8;
            text-align: center;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>SmartLib Automated Report</h1>
            <p>{{ ucfirst($scheduled->frequency) }} {{ ucfirst($scheduled->report_type) }} Summary & Audit Log</p>
        </div>

        <div class="content">
            <span class="badge">{{ strtoupper($scheduled->frequency) }} SCHEDULE</span>

            <p style="font-size: 14px; line-height: 1.6; margin-top: 0;">
                Hello <strong>{{ $superAdmin ? $superAdmin->name : 'Super Admin' }}</strong>,
            </p>
            <p style="font-size: 13px; color: #64748b; line-height: 1.6;">
                This automated report has been generated for library <strong>{{ $library ? $library->name : 'N/A' }}</strong> and scheduled by librarian <strong>{{ $librarian ? $librarian->name : 'System' }}</strong>.
            </p>

            <div class="grid">
                <div class="grid-row">
                    <div class="grid-cell">
                        <div class="cell-label">Library</div>
                        <div class="cell-value">{{ $library ? $library->name : 'N/A' }}</div>
                    </div>
                    <div class="grid-cell">
                        <div class="cell-label">Category</div>
                        <div class="cell-value">{{ ucfirst($scheduled->report_type) }}</div>
                    </div>
                </div>
                <div class="grid-row">
                    <div class="grid-cell">
                        <div class="cell-label">Document Format</div>
                        <div class="cell-value">{{ strtoupper($scheduled->format) }}</div>
                    </div>
                    <div class="grid-cell">
                        <div class="cell-label">Generated At</div>
                        <div class="cell-value">{{ now()->format('M d, Y h:i A') }}</div>
                    </div>
                </div>
            </div>

            @if(!empty($details['summary']))
            <div style="margin: 20px 0;">
                <h4 style="font-size: 12px; text-transform: uppercase; color: #475569; margin-bottom: 8px; letter-spacing: 0.05em;">Quick Metrics</h4>
                <table style="width: 100%; border-collapse: collapse; font-size: 12px;">
                    @foreach($details['summary'] as $label => $val)
                    <tr style="border-bottom: 1px solid #f1f5f9;">
                        <td style="padding: 8px 0; color: #64748b;">{{ $label }}</td>
                        <td style="padding: 8px 0; text-align: right; font-weight: 700; color: #1e293b;">{{ $val }}</td>
                    </tr>
                    @endforeach
                </table>
            </div>
            @endif

            <div class="notice-box">
                <p>
                    📎 <strong>Attachment:</strong> The complete <strong>{{ strtoupper($scheduled->format) }}</strong> document is attached to this email. You can also view and download past reports from your Super Admin portal at any time.
                </p>
            </div>
        </div>

        <div class="footer">
            SmartLib Intelligent Library Management System • Automated Automation Service
        </div>
    </div>
</body>
</html>
