import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { certificateSchema } from "./validation";

const validData = {
  address_to: "Embassy of Cyprus",
  purpose:
    "<p>I require an employment certificate for my residence permit application.</p>",
  issued_on: "2026-01-16",
  employee_id: "123456",
};

describe("certificateSchema", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // Freeze the current date to make date validation tests deterministic.
    vi.setSystemTime(new Date(2026, 0, 15, 12));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("accepts a valid certificate request", () => {
    const result = certificateSchema.safeParse(validData);

    expect(result.success).toBe(true);
  });

  it("accepts an alphanumeric address", () => {
    const result = certificateSchema.safeParse({
      ...validData,
      address_to: "Embassy Building 12",
    });

    expect(result.success).toBe(true);
  });

  it.each(["", "   ", "Embassy @ Cyprus"])(
    "rejects invalid address %j",
    (address) => {
      const result = certificateSchema.safeParse({
        ...validData,
        address_to: address,
      });

      expect(result.success).toBe(false);
    },
  );

  it.each([50, 51])("accepts purpose with %i characters", (length) => {
    const result = certificateSchema.safeParse({
      ...validData,
      purpose: `<p>${"a".repeat(length)}</p>`,
    });

    expect(result.success).toBe(true);
  });

  it("rejects purpose with 49 characters", () => {
    const result = certificateSchema.safeParse({
      ...validData,
      purpose: `<p>${"a".repeat(49)}</p>`,
    });

    expect(result.success).toBe(false);
  });

  it("does not count HTML tags toward purpose length", () => {
    const result = certificateSchema.safeParse({
      ...validData,
      purpose: `<p><strong><em>${"a".repeat(49)}</em></strong></p>`,
    });

    expect(result.success).toBe(false);
  });

  it.each(["", "<p></p>", "<p>&nbsp;</p>", `<p>${" ".repeat(50)}</p>`])(
    "rejects empty purpose %j",
    (purpose) => {
      const result = certificateSchema.safeParse({
        ...validData,
        purpose,
      });

      expect(result.success).toBe(false);
    },
  );

  it.each(["2026-01-16", "2027-01-01"])("accepts future date %s", (date) => {
    const result = certificateSchema.safeParse({
      ...validData,
      issued_on: date,
    });

    expect(result.success).toBe(true);
  });

  it.each(["", "2026-01-15", "2026-01-14", "invalid-date", "2026-02-30"])(
    "rejects invalid issuance date %j",
    (date) => {
      const result = certificateSchema.safeParse({
        ...validData,
        issued_on: date,
      });

      expect(result.success).toBe(false);
    },
  );

  it.each(["1", "123456", "000123"])(
    "accepts numeric employee ID %s",
    (employeeId) => {
      const result = certificateSchema.safeParse({
        ...validData,
        employee_id: employeeId,
      });

      expect(result.success).toBe(true);
    },
  );

  it.each(["", "   ", "ABC123", "12.34", "-123", "12 34"])(
    "rejects invalid employee ID %j",
    (employeeId) => {
      const result = certificateSchema.safeParse({
        ...validData,
        employee_id: employeeId,
      });

      expect(result.success).toBe(false);
    },
  );
});
