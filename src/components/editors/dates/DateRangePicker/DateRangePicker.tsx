import React, { useEffect, useState } from 'react';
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

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  value,
  numberOfMonths = 1,
  locale = 'en',
  onChange,
}) => {
  const [month, setMonth] = useState<Date>(value?.from ?? new Date());
  const currentYear = new Date().getFullYear();
  const [loaded, setLoaded] = useState<{ name: string; locale?: Locale }>();

  // A static import of the locales puts all of them, and their date-fns data,
  // in every bundle that includes this package. This way only a calendar in
  // another language fetches them.
  useEffect(() => {
    if (isDefaultLocale(locale)) return;
    let current = true;
    import('react-day-picker/locale').then((locales) => {
      if (current) {
        setLoaded({ name: locale, locale: (locales as unknown as Record<string, Locale>)[locale] });
      }
    });
    return () => {
      current = false;
    };
  }, [locale]);

  const handleChange = (range: DateRange | undefined) => {
    if (range?.to) {
      range.to = endOfDayUTC(range.to);
    }
    onChange(range);
  };

  return (
    <DayPicker
      month={month}
      onMonthChange={setMonth}
      numberOfMonths={numberOfMonths}
      components={{ Chevron: DateRangePickerChevron }}
      locale={loaded?.name === locale ? loaded.locale : undefined}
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
