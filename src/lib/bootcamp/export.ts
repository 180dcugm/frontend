import writeExcelFile, { type Row } from "write-excel-file/universal-single-thread";
import { typeLabels, type BootcampRegistration } from "./admin";

export type ExportRegistration = Pick<BootcampRegistration,
  | "id" | "registration_type" | "participants" | "submitted_at" | "referral_source"
  | "expected_payment_idr" | "confirmed_at" | "confirmation_sent_emails"
>;

type Table = {
  sheet: string;
  columns: [title: string, width: number][];
  rows: (string | number)[][];
};

const wib = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Jakarta",
  dateStyle: "short",
  timeStyle: "medium",
});

function registrationTable(records: ExportRegistration[]): Table {
  return {
    sheet: "Registrations",
    columns: [
      ["Registration Type", 22], ["Participant Count", 22], ["Participant Names", 55],
      ["Primary Email", 36], ["Primary WhatsApp", 24], ["Registration Status", 24],
      ["Expected Payment (IDR)", 28], ["Referral Source", 20], ["Submitted (WIB)", 25],
      ["Confirmed (WIB)", 25], ["Registration ID", 40],
    ],
    rows: records.map((record) => [
      typeLabels[record.registration_type],
      record.participants.length,
      record.participants.map((p) => p.fullName).join("; "),
      record.participants[0].email,
      record.participants[0].whatsapp,
      record.confirmed_at ? "Confirmed" : "Pending",
      record.expected_payment_idr,
      record.referral_source,
      wib.format(new Date(record.submitted_at)),
      record.confirmed_at ? wib.format(new Date(record.confirmed_at)) : "",
      record.id,
    ]),
  };
}

function participantTable(records: ExportRegistration[]): Table {
  return {
    sheet: "Participants",
    columns: [
      ["Full Name", 32], ["Registration Type", 22], ["Member No.", 16], ["Email", 36],
      ["WhatsApp", 24], ["Affiliation", 36], ["Academic / Graduation Year", 32],
      ["Faculty", 28], ["Major", 28], ["Registration Status", 24], ["Confirmation Email Sent", 28],
      ["Submitted (WIB)", 25], ["Registration ID", 40], ["CV Link", 45], ["Motivation", 60],
    ],
    rows: records.flatMap((record) => record.participants.map((person, index) => [
      person.fullName,
      typeLabels[record.registration_type],
      index + 1,
      person.email,
      person.whatsapp,
      person.affiliation,
      person.academicYear,
      person.faculty,
      person.major,
      record.confirmed_at ? "Confirmed" : "Pending",
      record.confirmation_sent_emails?.includes(person.email) ? "Yes" : "No",
      wib.format(new Date(record.submitted_at)),
      record.id,
      person.cv,
      person.motivation,
    ])),
  };
}

function csvCell(value: string | number) {
  if (typeof value === "number") return String(value);
  // Quoting handles delimiters, but by itself won't prevent formula execution in Excel.
  const text = /^[\t\r\n]|^\s*[=+@\-＝＋＠－]/u.test(value) ? `'${value}` : value;
  return `"${text.replaceAll('"', '""')}"`;
}

export function bootcampCsv(records: ExportRegistration[], format: "registrations" | "participants") {
  const table = format === "registrations" ? registrationTable(records) : participantTable(records);
  const header = table.columns.map(([title]) => title);
  return "\uFEFF" + [header, ...table.rows].map((row) => row.map(csvCell).join(",")).join("\r\n");
}

export function bootcampWorkbook(records: ExportRegistration[]) {
  const sheets = [registrationTable(records), participantTable(records)].map((table) => {
    const header: Row = table.columns.map(([value]) => ({
      value,
      fontWeight: "bold",
      textColor: "#FFFFFF",
      backgroundColor: "#246344",
      height: 24,
      alignVertical: "center",
    }));
    return {
      sheet: table.sheet,
      columns: table.columns.map(([, width]) => ({ width })),
      stickyRowsCount: 1,
      autoFilter: {
        from: { row: 1, column: 1 },
        to: { row: table.rows.length + 1, column: header.length },
      },
      data: [header, ...table.rows],
    };
  });
  return writeExcelFile(sheets).toArrayBuffer();
}
