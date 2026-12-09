import { NextResponse } from 'next/server';
import medicationsCatalog from '../../../data/medications.json';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const socialNumberPattern = /^\d{10}$/;

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Ungültige Anfrage.' }, { status: 400 });
  }

  const { doctor, patient, medications, note = '' } = body || {};
  const allowedDoctors = ['Dr. Lukas Reiter', 'Dr. Sigrid Reiter'];
  const allowedMedicationIds = new Set(medicationsCatalog.map((medication) => medication.id));
  const validMedicationSelection = Array.isArray(medications) && medications.length >= 1 && medications.length <= 12 && medications.every((medication) => allowedMedicationIds.has(medication.id) && Number.isInteger(Number(medication.count)) && Number(medication.count) >= 1 && Number(medication.count) <= 12);
  if (!allowedDoctors.includes(doctor) || !patient || !validMedicationSelection) {
    return NextResponse.json({ error: 'Bitte überprüfen Sie Ihre Auswahl.' }, { status: 400 });
  }
  if (!patient.firstName?.trim() || !patient.lastName?.trim() || !emailPattern.test(patient.email) || !socialNumberPattern.test(String(patient.socialNumber).replace(/\s/g, '')) || patient.privacy !== true || note.length > 500) {
    return NextResponse.json({ error: 'Bitte füllen Sie alle Pflichtfelder korrekt aus.' }, { status: 400 });
  }

  // Never persist or log health data here. Configure a processor only after
  // checking its AVV, EU/EEA hosting and deletion/retention settings.
  const endpoint = process.env.RECIPE_ORDER_ENDPOINT;
  if (!endpoint) {
    return NextResponse.json({ error: 'Der sichere Übermittlungsdienst ist noch nicht aktiviert. Bitte wenden Sie sich telefonisch an die Ordination.' }, { status: 503 });
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(process.env.RECIPE_ORDER_TOKEN ? { Authorization: `Bearer ${process.env.RECIPE_ORDER_TOKEN}` } : {}) },
      body: JSON.stringify({ doctor, patient, medications, note, submittedAt: new Date().toISOString() }),
      cache: 'no-store',
    });
    if (!response.ok) throw new Error('upstream failed');
    return NextResponse.json({ message: 'Ihre Rezeptanfrage wurde sicher übermittelt. Die Ordination prüft sie und meldet sich per E-Mail.' });
  } catch {
    return NextResponse.json({ error: 'Die sichere Übermittlung ist derzeit nicht möglich. Bitte wenden Sie sich telefonisch an die Ordination.' }, { status: 502 });
  }
}
