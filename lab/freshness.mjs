// Входы — возраст отчёта и измерения в секундах на момент чтения.
// Контракт учебного примера ограничен одним подтверждённым источником.
export function classify(report, sample, limit = 180) {
  if (!Number.isFinite(limit) || limit < 0) throw new RangeError("Некорректный порог");
  if (!Number.isFinite(report)) return "invalid-report";
  if (report < 0) return "future-report";
  if (report > limit) return "stale-report";
  if (!Number.isFinite(sample)) return "invalid-sample-time";
  if (sample < report) return "clock-skew";
  if (sample > limit) return "stale-samples";
  return "ok";
}
