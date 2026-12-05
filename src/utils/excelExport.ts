import * as XLSX from 'xlsx';
import { StudentRecord } from '../types/assessment';
import { formatMMSS, formatTimestamp } from './formatters';

export function exportStudentResultExcel(record: StudentRecord): void {
  const statusLabel =
    record.attemptStatus === 'Auto-Locked'
      ? 'Session Locked: Violation Detected'
      : 'Completed';

  const summaryRows = [
    {
      'Roll Number': record.rollNumber,
      'Student Email': record.email,
      'Student Name': record.studentName || '—',
      Status: statusLabel,
      'Final Score': `${record.score ?? 0} / ${record.totalQuestions}`,
      Percentage: `${record.percentage ?? 0}%`,
      Attempted: record.attemptedCount ?? 0,
      Unanswered: record.unansweredCount ?? record.totalQuestions,
      'Time Taken': formatMMSS(record.timeTakenSeconds ?? 0),
      'Submitted At': formatTimestamp(record.submittedAt),
    },
  ];

  const worksheet = XLSX.utils.json_to_sheet(summaryRows);
  worksheet['!cols'] = [
    { wch: 16 },
    { wch: 40 },
    { wch: 24 },
    { wch: 34 },
    { wch: 14 },
    { wch: 12 },
    { wch: 12 },
    { wch: 12 },
    { wch: 12 },
    { wch: 22 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Result Summary');
  XLSX.writeFile(workbook, `${record.rollNumber}_Result.xlsx`);
}

export function exportMasterResultsExcel(students: StudentRecord[]): void {
  const rows = students.map((s) => ({
    'Roll Number': s.rollNumber,
    Email: s.email,
    'Student Name': s.studentName || '—',
    'Access State': s.accessStatus,
    Status: s.attemptStatus,
    Score: s.score !== null ? `${s.score} / ${s.totalQuestions}` : '—',
    Percentage: s.percentage !== null ? `${s.percentage}%` : '—',
    'Attempted Count': s.attemptedCount !== null ? s.attemptedCount : '—',
    'Time Taken': s.timeTakenSeconds !== null ? formatMMSS(s.timeTakenSeconds) : '—',
    Timestamp: formatTimestamp(s.submittedAt),
  }));

  const worksheet = XLSX.utils.json_to_sheet(rows);
  worksheet['!cols'] = [
    { wch: 16 },
    { wch: 40 },
    { wch: 22 },
    { wch: 14 },
    { wch: 16 },
    { wch: 12 },
    { wch: 12 },
    { wch: 16 },
    { wch: 12 },
    { wch: 22 },
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Master Results');
  XLSX.writeFile(workbook, 'Hindustan_Assessment_Master_Results.xlsx');
}
