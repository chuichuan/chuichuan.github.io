export const patentFilings = [
  { id: "separation", code: "A", claims: 21 },
  { id: "spectrum", code: "B", claims: 15 },
  { id: "blackbox", code: "C", claims: 14 },
  { id: "recursive", code: "D", claims: 14 },
] as const;

export type PatentFilingId = (typeof patentFilings)[number]["id"];

export const patentFilingRecord = {
  filedOn: "2026-12-14",
  status: "under-examination",
} as const;

export const patentCount = patentFilings.length;

export const patentClaimTotal = patentFilings.reduce(
  (sum, item) => sum + item.claims,
  0,
);

export function claimsForPatent(id: string): number {
  return patentFilings.find((filing) => filing.id === id)?.claims ?? 0;
}

export function localizePatentCases<T extends { id: string; code: string }>(
  cases: T[],
): Array<T & { claims: number; code: string }> {
  return patentFilings.map((filing) => {
    const localized = cases.find((item) => item.id === filing.id);
    if (!localized) {
      throw new Error(`Missing patent copy for ${filing.id}`);
    }
    return {
      ...localized,
      code: filing.code,
      claims: filing.claims,
    };
  });
}

export function patentCountVars(): Record<string, string> {
  return {
    count: String(patentCount),
    countPad: String(patentCount).padStart(2, "0"),
    claims: String(patentClaimTotal),
  };
}
