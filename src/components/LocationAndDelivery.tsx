import React from 'react';
import { Phone, MapPin, Clock, Truck, ExternalLink } from 'lucide-react';
import {
  DELIVERY_ZONES,
  OPENING_HOURS,
  RESTAURANT_INFO,
  REVIEWS,
} from '../data/menuData';
import { CurrentOpenStatus } from '../utils/openingStatus';
import { EditorialReveal, MesopotamiaDivider } from './MotionPrimitives';

interface LocationAndDeliveryProps {
  status: CurrentOpenStatus;
}

export const LocationAndDelivery: React.FC<LocationAndDeliveryProps> = ({ status }) => {
  const todayIndex = new Date().getDay();

  return (
    <section
      id="liefergebiet"
      className="bg-[#EFE8DA] text-[#1C1917] py-20 sm:py-28 border-b border-[#1C1917]/12"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Section Heading */}
        <EditorialReveal className="max-w-2xl">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#1D4E7A] font-semibold">
            Ihr Mesopotamia vor Ort &amp; unterwegs
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-[-0.02em] text-[#1C1917] mt-2">
            Liefergebiet, Öffnungszeiten &amp; echte Anfahrt in Neuhaus
          </h2>
        </EditorialReveal>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Liefergebiet & Bestellablauf */}
          <EditorialReveal className="lg:col-span-7 bg-[#FAF6EE] border border-[#1C1917]/15 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#1C1917]/12">
                <div className="flex items-center gap-2.5">
                  <Truck className="w-5 h-5 text-[#1D4E7A]" />
                  <h3 className="font-display text-2xl font-semibold text-[#1C1917]">
                    Lieferservice &amp; Vorbestellung
                  </h3>
                </div>
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#B5761F] hidden sm:inline">
                  Heiß bis an die Tür
                </span>
              </div>

              <p className="text-sm text-[#57534E] leading-relaxed mt-4">
                Stellen Sie sich Ihre Wunschgerichte einfach auf dem Bestellzettel
                zusammen und rufen Sie uns kurz an. Für Selbstabholer steht Ihr Essen
                meist schon nach {RESTAURANT_INFO.prepTimeMinutes} Minuten bereit —
                oder wir liefern heiß in Neuhaus am Rennweg und Umgebung.
              </p>

              {/* Authentic Delivery Zone Table */}
              <div className="mt-6 divide-y divide-[#1C1917]/10 border-y border-[#1C1917]/12">
                {DELIVERY_ZONES.map((zone) => (
                  <div
                    key={zone.area}
                    className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-sm"
                  >
                    <div>
                      <div className="font-semibold text-[#1C1917]">{zone.area}</div>
                      <div className="text-xs text-[#57534E]">{zone.minOrderNote}</div>
                    </div>
                    <div className="text-xs sm:text-right font-semibold text-[#1D4E7A] tabular-nums shrink-0">
                      {zone.estimatedTime}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Callout Footer */}
            <div className="mt-7 pt-5 border-t border-[#1C1917]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-[#57534E] space-y-0.5">
                <div className="font-semibold text-[#1C1917]">
                  Direkt telefonisch bestellen — persönlich &amp; ohne Umwege
                </div>
                <div>{RESTAURANT_INFO.paymentNote}</div>
              </div>

              <a
                href={`tel:${RESTAURANT_INFO.phoneClean}`}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#1C1917] hover:bg-[#1D4E7A] text-[#F6F1E7] text-sm font-semibold tabular-nums transition-colors shrink-0"
              >
                <Phone className="w-4 h-4 text-[#D49B38]" />
                <span>{RESTAURANT_INFO.phone}</span>
              </a>
            </div>
          </EditorialReveal>

          {/* Right Column: Öffnungszeiten & Original Map Location */}
          <EditorialReveal
            delay={0.1}
            className="lg:col-span-5 bg-[#181614] text-[#F6F1E7] p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div>
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-white/12">
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#D49B38]" />
                  <h3 className="font-display text-2xl font-semibold">Öffnungszeiten</h3>
                </div>
                <span className="text-xs uppercase tracking-[0.14em] text-[#D49B38] font-semibold">
                  {status.isOpen ? 'Jetzt geöffnet' : 'Derzeit geschlossen'}
                </span>
              </div>

              <dl className="mt-4 divide-y divide-white/10 text-sm">
                {OPENING_HOURS.map((day) => {
                  const isToday = day.dayIndex === todayIndex;
                  return (
                    <div
                      key={day.dayName}
                      className={`py-2 flex items-center justify-between ${
                        isToday ? 'text-[#D49B38] font-semibold' : 'text-[#D6CEC2]'
                      }`}
                    >
                      <dt className="flex items-center gap-2">
                        <span>{day.dayName}</span>
                        {isToday && (
                          <span className="text-[10px] uppercase tracking-[0.16em] text-[#F6F1E7]/75">
                            (Heute)
                          </span>
                        )}
                      </dt>
                      <dd className="tabular-nums">
                        {day.openTime} – {day.closeTime} Uhr
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>

            {/* Real Embedded Map of Sonneberger Str. 28, Neuhaus am Rennweg (No fake street photos!) */}
            <div className="space-y-3 pt-4 border-t border-white/12">
              <div className="flex items-start gap-2.5 text-sm">
                <MapPin className="w-4 h-4 text-[#D49B38] mt-0.5 shrink-0" />
                <div>
                  <div className="font-semibold text-[#F6F1E7]">
                    {RESTAURANT_INFO.fullName}
                  </div>
                  <div className="text-[#C8BEB0]">
                    {RESTAURANT_INFO.street}, {RESTAURANT_INFO.zip} {RESTAURANT_INFO.city}
                  </div>
                </div>
              </div>

              <div className="w-full h-44 border border-white/15 bg-[#221F1C] overflow-hidden">
                <iframe
                  title="Standort Mesopotamia Döner & Pizza Haus, Sonneberger Str. 28, 98724 Neuhaus am Rennweg"
                  src="https://maps.google.com/maps?q=Sonneberger%20Str.%2028,%2098724%20Neuhaus%20am%20Rennweg&t=&z=16&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full border-0"
                />
              </div>

              <a
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#D49B38] hover:text-white transition-colors"
              >
                <span>Route in Google Maps starten</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </EditorialReveal>
        </div>

        {/* Authentic Guest Voices — Quiet Editorial Pull-Quotes */}
        <MesopotamiaDivider className="my-16" />

        <EditorialReveal>
          <div className="mb-8">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#1D4E7A] font-semibold">
              Echte Stimmen aus Neuhaus &amp; vom Rennsteig
            </p>
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] mt-1.5">
              Warum unsere Gäste immer wieder gern kommen
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((rev) => (
              <blockquote
                key={rev.id}
                className="flex flex-col justify-between pt-5 border-t border-[#1C1917]/20"
              >
                <p className="font-display italic text-[17px] leading-relaxed text-[#1C1917]">
                  &bdquo;{rev.text}&ldquo;
                </p>
                <footer className="mt-5 text-xs">
                  <div className="font-semibold text-[#1C1917]">
                    {rev.author}{' '}
                    <span className="font-normal text-[#57534E]">&middot; {rev.origin}</span>
                  </div>
                  <div className="text-[#B5761F] mt-0.5">{rev.favoriteDish}</div>
                </footer>
              </blockquote>
            ))}
          </div>
        </EditorialReveal>
      </div>
    </section>
  );
};
