export interface ChristmasStatus {
  visible: boolean;
  message: string;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function parseBoundary(iso: string): number {
  return new Date(iso).getTime();
}

function splitCountdown(msRemaining: number): Pick<ChristmasStatus, "days" | "hours" | "minutes" | "seconds"> {
  const totalSeconds = Math.max(0, Math.floor(msRemaining / 1000));
  const days = Math.floor(totalSeconds / 86_400);
  const hours = Math.floor((totalSeconds % 86_400) / 3_600);
  const minutes = Math.floor((totalSeconds % 3_600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds };
}

function formatCountdownMessage(days: number, hours: number, minutes: number, seconds: number): string {
  const parts: string[] = [];
  if (days > 0) {
    parts.push(`${days} día${days === 1 ? "" : "s"}`);
  }
  parts.push(`${hours}h ${minutes}m ${seconds}s`);
  return `Faltan ${parts.join(" ")} para Navidad 🎄`;
}

export function getChristmasStatus(
  now: Date,
  christmasIso: string,
  hideAfterIso: string,
): ChristmasStatus {
  const nowMs = now.getTime();
  const christmasMs = parseBoundary(christmasIso);
  const hideAfterMs = parseBoundary(hideAfterIso);

  if (nowMs >= hideAfterMs) {
    return {
      visible: false,
      message: "",
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  if (nowMs >= christmasMs) {
    return {
      visible: true,
      message: "¡Feliz Navidad!",
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };
  }

  const countdown = splitCountdown(christmasMs - nowMs);

  return {
    visible: true,
    message: formatCountdownMessage(
      countdown.days,
      countdown.hours,
      countdown.minutes,
      countdown.seconds,
    ),
    ...countdown,
  };
}