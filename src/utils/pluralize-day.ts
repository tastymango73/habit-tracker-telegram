export const pluralizeDay = (day: number) => {
  const abs = Math.abs(day) % 100
  const last = abs % 10

  if (abs > 10 && abs < 20) {
    return 'дней'
  } else if (last === 1) {
    return 'день'
  } else if (last >= 2 && last <= 4) {
    return 'дня'
  }

  return 'дней'
}
