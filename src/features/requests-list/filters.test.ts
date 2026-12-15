import { describe, expect, it } from "vitest";

import type { CertificateRequest } from "../../types/certificate";
import { defaultFilters, filterCertificates } from "./filters";

const requests: CertificateRequest[] = [
  {
    reference_no: 100,
    address_to: "Embassy of Earth",
    purpose: "Visa Application",
    issued_on: "6/16/2023",
    status: "Done",
  },
  {
    reference_no: 50,
    address_to: "Embassy of the Moon",
    purpose: "Visa Application",
    issued_on: "2/28/2023",
    status: "New",
  },
  {
    reference_no: 50,
    address_to: "Embassy of Earth",
    purpose: "Visa Application",
    issued_on: "12/9/2022",
    status: "Under Review",
  },
  {
    reference_no: 88,
    address_to: "Bank of Mars",
    purpose: "New Bank Account",
    issued_on: "11/16/2022",
    status: "New",
  },
  {
    reference_no: 72,
    address_to: "Bank of Jupiter",
    purpose: "Loan Application",
    issued_on: "10/1/2023",
    status: "Pending",
  },
];

describe("filterCertificates", () => {
  it("returns all requests when no filters are applied", () => {
    const result = filterCertificates(requests, defaultFilters);

    expect(result).toEqual(requests);
  });
  it("filters requests by exact reference number", () => {
    const result = filterCertificates(requests, {
      ...defaultFilters,
      referenceNo: "100",
    });

    expect(result).toEqual([requests[0]]);
  });
  it("does not match partial reference numbers", () => {
    const result = filterCertificates(requests, {
      ...defaultFilters,
      referenceNo: "10",
    });

    expect(result).toEqual([]);
  });
  it("returns all requests with the same reference number", () => {
    const result = filterCertificates(requests, {
      ...defaultFilters,
      referenceNo: "50",
    });

    expect(result).toEqual([requests[1], requests[2]]);
  });
  it.each(["Bank", "bank", "BANK"])(
    "filters addresses containing %s regardless of case",
    (address) => {
      const result = filterCertificates(requests, {
        ...defaultFilters,
        address,
      });

      expect(result).toEqual([requests[3], requests[4]]);
    },
  );

  it("matches addresses containing all search words", () => {
    const result = filterCertificates(requests, {
      ...defaultFilters,
      address: "Bank Jupiter",
    });

    expect(result).toEqual([requests[4]]);
  });

  it("ignores extra whitespace in address search", () => {
    const result = filterCertificates(requests, {
      ...defaultFilters,
      address: "  Bank   Jupiter  ",
    });

    expect(result).toEqual([requests[4]]);
  });
  it("filters requests by exact status", () => {
    const result = filterCertificates(requests, {
      ...defaultFilters,
      status: "New",
    });

    expect(result).toEqual([requests[1], requests[3]]);
  });
  it("applies all filters simultaneously", () => {
    const result = filterCertificates(requests, {
      referenceNo: "50",
      address: "Embassy",
      status: "New",
    });

    expect(result).toEqual([requests[1]]);
  });
  it("returns an empty array when no requests match", () => {
    const result = filterCertificates(requests, {
      ...defaultFilters,
      address: "Nonexistent organization",
    });

    expect(result).toEqual([]);
  });

  it("handles an empty requests array", () => {
    const result = filterCertificates([], defaultFilters);

    expect(result).toEqual([]);
  });

  it("treats whitespace-only filters as empty", () => {
    const result = filterCertificates(requests, {
      ...defaultFilters,
      referenceNo: "   ",
      address: "   ",
    });

    expect(result).toEqual(requests);
  });
  it("does not mutate the original requests array", () => {
    const original = requests.map((request) => ({ ...request }));

    filterCertificates(requests, {
      ...defaultFilters,
      status: "New",
    });

    expect(requests).toEqual(original);
  });
});
