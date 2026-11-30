import { google } from 'googleapis';
import type { Patient } from '@/types';
import { normalizeDate } from '@/lib/dateUtils';

const SHEET_ID = process.env.SHEET_ID!;

// 各分頁名稱
const TAB_PATIENTS = '工作表1';

// ===== 認證 =====
function getAuth() {
  const raw = process.env.GOOGLE_CREDENTIALS;
  if (!raw) throw new Error('缺少 GOOGLE_CREDENTIALS 環境變數');
  const credentials = JSON.parse(raw);
  return new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/spreadsheets'],
  });
}

async function getSheetsClient() {
  const auth = getAuth();
  const authClient = await auth.getClient();
  return google.sheets({ version: 'v4', auth: authClient as Parameters<typeof google.sheets>[0]['auth'] });
}

// ===== 取得分頁數字 ID（刪除列時需要） =====
async function getTabId(tabName: string): Promise<number> {
  const sheets = await getSheetsClient();
  const res = await sheets.spreadsheets.get({ spreadsheetId: SHEET_ID });
  const tab = res.data.sheets?.find(s => s.properties?.title === tabName);
  const sheetId = tab?.properties?.sheetId;
  if (sheetId == null) throw new Error(`找不到分頁：${tabName}`);
  return sheetId;
}

// ===== 讀取範圍 =====
async function readRange(range: string): Promise<string[][]> {
  const sheets = await getSheetsClient();
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: SHEET_ID,
    range,
  });
  return (res.data.values as string[][] | undefined) ?? [];
}

// ===== 新增一列 =====
async function appendRow(tab: string, values: (string | number | boolean)[]) {
  const sheets = await getSheetsClient();
  await sheets.spreadsheets.values.append({
    spreadsheetId: SHEET_ID,
    range: `${tab}!A1`,
    valueInputOption: 'RAW',
    requestBody: { values: [values] },
  });
}

// ===== 更新指定列 =====
async function updateRow(tab: string, rowIndex: number, values: (string | number | boolean)[]) {
  const sheets = await getSheetsClient();
  const colEnd = String.fromCharCode(64 + values.length); // A=65
  await sheets.spreadsheets.values.update({
    spreadsheetId: SHEET_ID,
    range: `${tab}!A${rowIndex}:${colEnd}${rowIndex}`,
    valueInputOption: 'RAW',
    requestBody: { values: [values] },
  });
}

// ===== 刪除指定列 =====
async function deleteRow(tab: string, rowIndex: number) {
  const sheets = await getSheetsClient();
  const tabId = await getTabId(tab);
  await sheets.spreadsheets.batchUpdate({
    spreadsheetId: SHEET_ID,
    requestBody: {
      requests: [{
        deleteDimension: {
          range: {
            sheetId: tabId,
            dimension: 'ROWS',
            startIndex: rowIndex - 1, // 0-based
            endIndex: rowIndex,
          },
        },
      }],
    },
  });
}

// ============================================================
// 慢箋個案 CRUD
// ============================================================

export async function getPatients(): Promise<Patient[]> {
  const rows = await readRange(`${TAB_PATIENTS}!A2:J10000`);
  // 先記住原始列位置（row 2 起），再過濾空列，避免 rowIndex 因空白列而偏移
  return rows
    .map((row, i) => ({ row, rowIndex: i + 2 }))
    .filter(({ row }) => row[0])
    .map(({ row, rowIndex }) => ({
      rowIndex,
      name: row[0] ?? '',
      phone: row[1] ?? '',
      dob: normalizeDate(row[2] ?? ''),
      district: row[3] ?? '',
      firstPickupDate: normalizeDate(row[4] ?? ''),
      pickedSecond: row[5] === 'TRUE' || row[5] === 'true',
      pickedThird: row[6] === 'TRUE' || row[6] === 'true',
      returnVisit: normalizeDate(row[7] ?? ''),
      completed: row[8] === 'TRUE' || row[8] === 'true',
      lineId: row[9] ?? '',
    }));
}

export async function addPatient(p: Omit<Patient, 'rowIndex'>) {
  await appendRow(TAB_PATIENTS, [
    p.name, p.phone, p.dob, p.district,
    p.firstPickupDate, p.pickedSecond, p.pickedThird,
    p.returnVisit, p.completed, p.lineId,
  ]);
}

export async function updatePatient(p: Patient) {
  await updateRow(TAB_PATIENTS, p.rowIndex, [
    p.name, p.phone, p.dob, p.district,
    p.firstPickupDate, p.pickedSecond, p.pickedThird,
    p.returnVisit, p.completed, p.lineId,
  ]);
}

export async function deletePatient(rowIndex: number) {
  await deleteRow(TAB_PATIENTS, rowIndex);
}
