import '@angular/compiler';
import { Injector, runInInjectionContext, signal } from '@angular/core';
import {
  NgbCalendar,
  NgbCalendarGregorian,
  NgbDate,
  NgbDateNativeAdapter,
  NgbInputDatepickerConfig,
} from '@ng-bootstrap/ng-bootstrap';
import { DatePicker } from '../../projects/uiowa/date-range-picker/src/lib/date-picker/date-picker';
import { DateRangePicker } from '../../projects/uiowa/date-range-picker/src/lib/date-range-picker/date-range-picker';

describe('date-picker bounds', () => {
  const minDate = signal<Date | undefined>(undefined);
  const maxDate = signal<Date | undefined>(undefined);
  let picker: DatePicker;
  let injector: ReturnType<typeof Injector.create>;

  beforeEach(() => {
    minDate.set(undefined);
    maxDate.set(undefined);
    injector = Injector.create({
      providers: [NgbDateNativeAdapter, { provide: NgbCalendar, useClass: NgbCalendarGregorian }],
    });

    picker = runInInjectionContext(injector, () => new DatePicker());
    // Replace read-only input signals with writable signals for this component logic test.
    Object.defineProperty(picker, 'minDate', { value: minDate });
    Object.defineProperty(picker, 'maxDate', { value: maxDate });
  });

  afterEach(() => {
    injector.destroy();
  });

  it('rejects invalid minDate and maxDate values', () => {
    minDate.set(new Date(NaN));
    expect(() => picker.ngbMinDate()).to.throw('DatePicker: minDate must be a valid Date');

    maxDate.set(new Date(NaN));
    expect(() => picker.ngbMaxDate()).to.throw('DatePicker: maxDate must be a valid Date');

    minDate.set(new Date(2020, 0, 1));
    maxDate.set(new Date(2020, 11, 31));
    expect(picker.ngbMinDate()).to.deep.equal({ year: 2020, month: 1, day: 1 });
    expect(picker.ngbMaxDate()).to.deep.equal({ year: 2020, month: 12, day: 31 });
  });

  it('retains the defaults and accepts valid bounds', () => {
    expect(picker.ngbMinDate()).to.deep.equal({ year: 2000, month: 1, day: 1 });
    expect(picker.ngbMaxDate()).to.deep.equal({ year: 2099, month: 12, day: 31 });

    minDate.set(new Date(1990, 0, 2));
    maxDate.set(new Date(2100, 11, 30));
    expect(picker.ngbMinDate()).to.deep.equal({ year: 1990, month: 1, day: 2 });
    expect(picker.ngbMaxDate()).to.deep.equal({ year: 2100, month: 12, day: 30 });
  });
});

describe('date-range-picker bounds', () => {
  const minDate = signal<Date | undefined>(undefined);
  const maxDate = signal<Date | undefined>(undefined);
  let picker: DateRangePicker;
  let injector: ReturnType<typeof Injector.create>;

  beforeEach(() => {
    minDate.set(undefined);
    maxDate.set(undefined);
    injector = Injector.create({ providers: [NgbDateNativeAdapter, NgbInputDatepickerConfig] });
    picker = runInInjectionContext(injector, () => new DateRangePicker());
    Object.defineProperty(picker, 'minDate', { value: minDate });
    Object.defineProperty(picker, 'maxDate', { value: maxDate });
  });

  afterEach(() => injector.destroy());

  it('rejects invalid minDate and maxDate values', () => {
    minDate.set(new Date(NaN));
    maxDate.set(new Date(2020, 0, 1));
    expect(() => picker.isDisabled(new NgbDate(2021, 1, 1))).to.throw(
      'DateRangePicker: minDate must be a valid Date',
    );

    minDate.set(undefined);
    maxDate.set(new Date(NaN));
    expect(() => picker.isDisabled(new NgbDate(2021, 1, 1))).to.throw(
      'DateRangePicker: maxDate must be a valid Date',
    );
  });

  it('keeps omitted bounds optional and applies valid bounds', () => {
    const date = new NgbDate(2020, 1, 15);
    expect(picker.min()).to.be.null;
    expect(picker.max()).to.be.null;
    expect(picker.isDisabled(date)).to.be.false;

    minDate.set(new Date(2020, 0, 16));
    expect(picker.isDisabled(date)).to.be.true;
    minDate.set(new Date(2020, 0, 15));
    maxDate.set(new Date(2020, 0, 15));
    expect(picker.isDisabled(date)).to.be.false;
    maxDate.set(new Date(2020, 0, 14));
    expect(picker.isDisabled(date)).to.be.true;
  });
});
