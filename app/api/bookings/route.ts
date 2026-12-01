import { randomUUID } from "node:crypto";
import { NextResponse } from "next/server";
import { Pool } from "pg";

export const runtime = "nodejs";

declare global {
  // eslint-disable-next-line no-var
  var garageDbPool: Pool | undefined;
}

function getPool() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL is not configured");
  }
  if (!global.garageDbPool) {
    global.garageDbPool = new Pool({
      connectionString: process.env.DATABASE_URL,
      max: 5,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 8000
    });
  }
  return global.garageDbPool;
}

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json({ ok: false, message: "Invalid request." }, { status: 400 });
    }
    const input = body as Record<string, unknown>;
    const customerName = clean(input.customerName, 120);
    const phone = clean(input.phone, 20);
    const bikeModel = clean(input.bikeModel, 120);
    const serviceRequired = clean(input.service, 120);
    const notes = clean(input.notes, 1000);
    const consent = input.consent === true;
    const digits = phone.replace(/\D/g, "");

    if (!customerName || !bikeModel || !serviceRequired || !consent || digits.length < 10 || digits.length > 15) {
      return NextResponse.json(
        { ok: false, message: "Please provide valid details and confirm consent." },
        { status: 400 }
      );
    }

    const bookingCode = `JMD-${Date.now()}-${randomUUID().slice(0, 5).toUpperCase()}`;
    const result = await getPool().query(
      `INSERT INTO garage_bookings
        (booking_code, customer_name, phone, bike_model, service_required, notes)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING booking_code, customer_name, bike_model, service_required, status, created_at`,
      [bookingCode, customerName, phone, bikeModel, serviceRequired, notes || null]
    );

    return NextResponse.json(
      { ok: true, booking: result.rows[0], message: "Your service request has been received." },
      { status: 201 }
    );
  } catch (error) {
    console.error("Garage booking creation failed:", error);
    return NextResponse.json(
      { ok: false, message: "We could not save your request right now. Please try again." },
      { status: 500 }
    );
  }
}
