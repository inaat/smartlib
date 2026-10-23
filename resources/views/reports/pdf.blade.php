<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>{{ $reportTitle }}</title>
    <style>
        @page {
            margin: 24px 28px;
            size: A4 portrait;
        }
        body {
            font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
            color: #1e293b;
            font-size: 10px;
            line-height: 1.35;
            margin: 0;
            padding: 0;
        }
        .header-table {
            width: 100%;
            border-bottom: 2px solid #059669;
            padding-bottom: 12px;
            margin-bottom: 14px;
        }
        .brand-title {
            font-size: 18px;
            font-weight: bold;
            color: #065f46;
            margin: 0;
        }
        .brand-sub {
            font-size: 9px;
            color: #64748b;
            margin-top: 2px;
        }
        .meta-text {
            text-align: right;
            font-size: 9px;
            color: #64748b;
        }
        .meta-text strong {
            color: #1e293b;
        }
        .summary-table {
            width: 100%;
            margin-bottom: 14px;
            border-collapse: separate;
            border-spacing: 6px;
        }
        .summary-card {
            background-color: #f8fafc;
            border: 1px solid #e2e8f0;
            padding: 8px 10px;
            border-radius: 6px;
            width: 25%;
        }
        .summary-label {
            font-size: 8px;
            font-weight: bold;
            text-transform: uppercase;
            color: #64748b;
        }
        .summary-val {
            font-size: 13px;
            font-weight: bold;
            color: #047857;
            margin-top: 3px;
        }
        .data-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 8px;
        }
        .data-table th {
            background-color: #065f46;
            color: #ffffff;
            font-size: 8.5px;
            font-weight: bold;
            text-transform: uppercase;
            letter-spacing: 0.04em;
            padding: 6px 8px;
            text-align: left;
            border: 1px solid #047857;
        }
        .data-table td {
            padding: 5px 8px;
            border: 1px solid #e2e8f0;
            font-size: 9px;
            vertical-align: middle;
        }
        .data-table tr:nth-child(even) {
            background-color: #f8fafc;
        }
        .badge {
            display: inline-block;
            padding: 2px 6px;
            border-radius: 4px;
            font-size: 8px;
            font-weight: bold;
            text-transform: uppercase;
        }
        .badge-checked_in { background-color: #dbeafe; color: #1e40af; }
        .badge-checked_out { background-color: #f1f5f9; color: #475569; }
        .badge-booked, .badge-active { background-color: #d1fae5; color: #065f46; }
        .badge-cancelled, .badge-rejected { background-color: #fee2e2; color: #991b1b; }
        .badge-default { background-color: #f1f5f9; color: #334155; }
        .footer {
            position: fixed;
            bottom: 0;
            left: 0;
            right: 0;
            font-size: 8px;
            color: #94a3b8;
            text-align: center;
            border-top: 1px solid #e2e8f0;
            padding-top: 6px;
        }
        .student-crn {
            font-size: 7.5px;
            color: #64748b;
        }
    </style>
</head>
<body>
    <table class="header-table">
        <tr>
            <td style="vertical-align: top;">
                <h1 class="brand-title">SmartLib Management System</h1>
                <div class="brand-sub">{{ $reportTitle }}</div>
                <div style="font-size: 9px; color: #047857; font-weight: bold; margin-top: 4px;">
                    Library: {{ $library->name }} &bull; Frequency: {{ ucfirst($scheduled->frequency) }}
                </div>
            </td>
            <td class="meta-text" style="vertical-align: top;">
                <div>Report Period: <strong>{{ $periodText }}</strong></div>
                <div>Generated: <strong>{{ now()->format('Y-m-d H:i') }}</strong></div>
                <div>Target Super Admin: <strong>{{ $superAdmin ? $superAdmin->name : 'N/A' }}</strong></div>
                <div>Librarian: <strong>{{ $librarian ? $librarian->name : 'N/A' }}</strong></div>
            </td>
        </tr>
    </table>

    @if(!empty($summaryStats))
    <table class="summary-table">
        <tr>
            @foreach($summaryStats as $stat)
            <td class="summary-card">
                <div class="summary-label">{{ $stat['label'] }}</div>
                <div class="summary-val">{{ $stat['value'] }}</div>
            </td>
            @endforeach
        </tr>
    </table>
    @endif

    <table class="data-table">
        <thead>
            <tr>
                @foreach($headers as $h)
                    <th>{{ $h }}</th>
                @endforeach
            </tr>
        </thead>
        <tbody>
            @forelse($rows as $row)
            <tr>
                @foreach($row as $idx => $col)
                    <td>
                        @if($idx === 'status')
                            <span class="badge badge-{{ strtolower(str_replace(' ', '_', $col)) }}">
                                {{ $col }}
                            </span>
                        @elseif($idx === 'student')
                            <div><strong>{{ $col['name'] }}</strong></div>
                            @if(!empty($col['crn']))
                                <div class="student-crn">CRN: {{ $col['crn'] }}</div>
                            @endif
                        @else
                            {!! nl2br(e($col)) !!}
                        @endif
                    </td>
                @endforeach
            </tr>
            @empty
            <tr>
                <td colspan="{{ count($headers) }}" style="text-align: center; padding: 20px; color: #94a3b8;">
                    No records found for this reporting window.
                </td>
            </tr>
            @endforelse
        </tbody>
    </table>

    <div class="footer">
        Confidential Document &bull; Generated automatically by SmartLib Automation for {{ $library->name }} &bull; Page 1
    </div>
</body>
</html>
