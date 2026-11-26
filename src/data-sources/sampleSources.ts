export const sources = [
  {
    id: "money-mountain",
    title: "תוצאות החיפוש בהר הכסף",
    description: "אינדיקציה לחסכונות לא פעילים שכדאי לבדוק מול הגוף המנהל.",
    available: true,
  },
  {
    id: "credit-card",
    title: "פירוט חיובי כרטיס אשראי",
    description: "תמונה של חיובי הכרטיס בתקופת הדוח.",
    available: true,
  },
  {
    id: "bank-account",
    title: "דוח תנועות בחשבון הבנק",
    description: "תמונה של תנועות כמו הכנסות, העברות ותשלומים מחשבון הבנק.",
    available: false,
  },
] as const;

export type Source = (typeof sources)[number];
type AvailableSourceId = Extract<Source, { available: true }>["id"];

function sourceStorageKey(id: AvailableSourceId) {
  return `savings-sherpa:added-source:${id}`;
}

export function readAddedSources() {
  const added = new Set<AvailableSourceId>();

  for (const source of sources) {
    if (source.available && sessionStorage.getItem(sourceStorageKey(source.id)) === "added") {
      added.add(source.id);
    }
  }

  return added;
}

export function addSampleSource(id: AvailableSourceId) {
  sessionStorage.setItem(sourceStorageKey(id), "added");
}
