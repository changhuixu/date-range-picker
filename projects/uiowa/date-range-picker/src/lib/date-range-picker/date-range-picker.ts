import {
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  model,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  NgbDate,
  NgbDateNativeAdapter,
  NgbInputDatepicker,
  NgbInputDatepickerConfig,
} from '@ng-bootstrap/ng-bootstrap';
import { toDateBound } from '../date-bound';
import { DateRange, isValidDate } from '../models/date-range';

@Component({
  selector: 'date-range-picker',
  imports: [FormsModule, NgbInputDatepicker],
  providers: [NgbDateNativeAdapter],
  templateUrl: './date-range-picker.html',
  styleUrl: './date-range-picker.css',
})
export class DateRangePicker {
  idFromInput = input('', { alias: 'id' });
  id = computed(
    () => this.idFromInput() || `date-range-picker-` + Math.random().toString(36).substring(4),
  );
  dateRange = model<DateRange>(new DateRange());
  fromDate = linkedSignal<NgbDate | null>(() =>
    this.dateRange().start
      ? NgbDate.from(this.dateAdapter.fromModel(this.dateRange().start)!)
      : null,
  );
  toDate = linkedSignal<NgbDate | null>(() =>
    this.dateRange().end ? NgbDate.from(this.dateAdapter.fromModel(this.dateRange().end)!) : null,
  );
  minDate = input<Date | undefined>();
  min = computed(() => {
    const min = this.minDate();
    return min == null
      ? null
      : NgbDate.from(toDateBound(this.dateAdapter, min, 'DateRangePicker: minDate'));
  });
  max = computed(() => {
    const max = this.maxDate();
    return max == null
      ? null
      : NgbDate.from(toDateBound(this.dateAdapter, max, 'DateRangePicker: maxDate'));
  });
  maxDate = input<Date | undefined>();
  disabled = input(false);
  hoveredDate: NgbDate | null = null;

  private readonly dateAdapter = inject(NgbDateNativeAdapter);
  private readonly datepickerConfig = inject(NgbInputDatepickerConfig);

  toggle(datepicker: NgbInputDatepicker) {
    if (!datepicker.isOpen()) {
      datepicker.startDate = this.fromDate() ?? this.datepickerConfig.startDate;
    }
    datepicker.toggle();
  }

  onDateChange(date: NgbDate, dp: NgbInputDatepicker) {
    if (!this.fromDate() && !this.toDate()) {
      this.fromDate.set(date);
    } else if (this.fromDate() && !this.toDate() && date.after(this.fromDate())) {
      this.toDate.set(date);
      dp.close();
    } else {
      this.toDate.set(null);
      this.fromDate.set(date);
    }
    this.dateRange.set(
      new DateRange(
        this.dateAdapter.toModel(this.fromDate()),
        this.dateAdapter.toModel(this.toDate()),
      ),
    );
  }

  formatInputText = computed(() => {
    let text = '';
    if (
      this.dateRange().start &&
      this.dateRange().end &&
      isValidDate(this.dateRange().start!) &&
      isValidDate(this.dateRange().end!)
    ) {
      text = this.dateRange().toString();
    }
    return text;
  });

  isHovered(date: NgbDate) {
    return (
      this.fromDate() &&
      !this.toDate() &&
      this.hoveredDate &&
      date.after(this.fromDate()) &&
      date.before(this.hoveredDate)
    );
  }

  isInside = (date: NgbDate) => date.after(this.fromDate()) && date.before(this.toDate());
  isFrom = (date: NgbDate) => date.equals(this.fromDate());
  isTo = (date: NgbDate) => date.equals(this.toDate());
  isWeekend(date: NgbDate) {
    const d = new Date(date.year, date.month - 1, date.day);
    return d.getDay() === 0 || d.getDay() === 6;
  }
  isDisabled = (date: NgbDate) => {
    const min = this.min();
    const max = this.max();
    return date.after(max) || date.before(min);
  };
  isInFuture = (date: NgbDate) => date.after(this.toDate());
}
