import { OPENING_HOURS } from '../data/menuData';

export interface CurrentOpenStatus {
  isOpen: boolean;
  statusText: string;
  subText: string;
  nextChangeText: string;
}

export function formatEuro(amount: number): string {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency: 'EUR',
  }).format(amount);
}

export function getRestaurantCurrentStatus(): CurrentOpenStatus {
  const now = new Date();
  const currentDay = now.getDay(); // 0 is Sunday, 1 is Monday ...
  const currentHour = now.getHours();
  const currentMinute = now.getMinutes();
  const currentTotalMinutes = currentHour * 60 + currentMinute;

  const todaySchedule = OPENING_HOURS.find((h) => h.dayIndex === currentDay);

  if (!todaySchedule) {
    return {
      isOpen: false,
      statusText: 'Geschlossen',
      subText: 'Öffnet demnächst wieder',
      nextChangeText: 'Öffnungszeiten prüfen',
    };
  }

  const openMinutes = todaySchedule.openHour * 60 + todaySchedule.openMinute;
  const closeMinutes = todaySchedule.closeHour * 60 + todaySchedule.closeMinute;

  if (currentTotalMinutes >= openMinutes && currentTotalMinutes < closeMinutes) {
    const minutesLeft = closeMinutes - currentTotalMinutes;
    const hoursLeft = Math.floor(minutesLeft / 60);
    const minsRem = minutesLeft % 60;
    
    let closingSoonText = '';
    if (minutesLeft <= 45) {
      closingSoonText = `Schließt in ${minutesLeft} Min (um ${todaySchedule.closeTime} Uhr)`;
    } else {
      closingSoonText = `Heute geöffnet bis ${todaySchedule.closeTime} Uhr`;
    }

    return {
      isOpen: true,
      statusText: 'Jetzt geöffnet',
      subText: closingSoonText,
      nextChangeText: `Heute ${todaySchedule.openTime} – ${todaySchedule.closeTime} Uhr`,
    };
  } else if (currentTotalMinutes < openMinutes) {
    return {
      isOpen: false,
      statusText: 'Vorübergehend geschlossen',
      subText: `Öffnet heute um ${todaySchedule.openTime} Uhr`,
      nextChangeText: `Heute ${todaySchedule.openTime} – ${todaySchedule.closeTime} Uhr`,
    };
  } else {
    // Already closed for today, check tomorrow
    const nextDayIndex = (currentDay + 1) % 7;
    const tomorrowSchedule = OPENING_HOURS.find((h) => h.dayIndex === nextDayIndex);
    return {
      isOpen: false,
      statusText: 'Heute geschlossen',
      subText: tomorrowSchedule
        ? `Öffnet morgen um ${tomorrowSchedule.openTime} Uhr`
        : 'Öffnet demnächst',
      nextChangeText: tomorrowSchedule
        ? `Morgen ${tomorrowSchedule.openTime} – ${tomorrowSchedule.closeTime} Uhr`
        : '',
    };
  }
}
