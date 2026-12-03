import React, { useEffect, useState } from 'react';
import { IconLoader2 } from '@tabler/icons-react';
import { DateRange, DayPicker, Locale } from 'react-day-picker';
import './DateRangePicker.css';
import { DateRangePickerChevron } from './DateRangePickerChevron';
import { endOfDayUTC } from '../../../../utils/date.utils';

export type DateRangePickerProps = {
  numberOfMonths?: number;
  locale?: string;
  value?: DateRange;
  onChange: (dateRange: DateRange | undefined) => void;
};

const YEARS_AFTER = 5;

// DayPicker's own default, so these need no locale file.
const isDefaultLocale = (locale: string) => locale === 'en' || locale === 'enUS';

type Locales = Record<string, Locale | undefined>;
let cachedLocales: Locales | undefined;

/**
 * The calendar locales, or undefined while they download. A static import puts
 * all of them, and their date-fns data, in every bundle that includes this
 * package, so only a calendar in another language fetches them. A field calls
 * this when it mounts so they have usually arrived before its calendar opens.
 */
export const useDateRangePickerLocales = (locale = 'en'): Locales | undefined => {
  const [locales, setLocales] = useState(cachedLocales);
  const needed = !locales && !isDefaultLocale(locale);

  useEffect(() => {
    if (!needed) return;
    let current = true;
    import('react-day-picker/locale')
      .then((all) => {
        cachedLocales = all as unknown as Locales;
        if (current) setLocales(cachedLocales);
      })
      // The default calendar is better than a spinner that never ends.
      .catch(() => {
        if (current) setLocales({});
      });
    return () => {
      current = false;
    };
  }, [needed]);

  return needed ? undefined : (locales ?? {});
};

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  value,
  numberOfMonths = 1,
  locale = 'en',
  onChange,
}) => {
  const [month, setMonth] = useState<Date>(value?.from ?? new Date());
  const currentYear = new Date().getFullYear();
  const locales = useDateRangePickerLocales(locale);

  const handleChange = (range: DateRange | undefined) => {
    if (range?.to) {
      range.to = endOfDayUTC(range.to);
    }
    onChange(range);
  };

  if (!locales) {
    return (
      <output
        className="rdp-loading"
        aria-busy="true"
        style={{ minWidth: `${numberOfMonths * 14 + (numberOfMonths - 1) * 2}rem` }}
      >
        <IconLoader2 aria-hidden="true" />
      </output>
    );
  }

  return (
    <DayPicker
      month={month}
      onMonthChange={setMonth}
      numberOfMonths={numberOfMonths}
      components={{ Chevron: DateRangePickerChevron }}
      locale={locales[locale]}
      mode="range"
      navLayout="around"
      onSelect={handleChange}
      selected={value}
      timeZone="UTC"
      showOutsideDays
      captionLayout="dropdown-years"
      endMonth={new Date(currentYear + YEARS_AFTER, 11)}
      animate
    />
  );
};
