# DateRangePicker

An Angular library of Date Range Picker. Dependencies: Angular, ng-bootstrap, Bootstrap >4 (css)

Since **v22.0.0**, this library requires Angular >=22 and ng-bootstrap >=21.

Since **v21.0.0**, this library is only compatible with Angular >=21 and ng-bootstrap >=20. The library provides standalone components.

Since **v19.0.0**, this library is only compatible with Angular >=19 and ng-bootstrap >=18.

Since **v7.0.0**, this library is only compatible with Angular >=13 and ng-bootstrap >=12.

Since **v6.0.0**, this library is only compatible with Angular >=13 and ng-bootstrap >=11.

Since **v5.0.0**, this library is only compatible with Angular >=12 and ng-bootstrap >=10.

Since **v4.0.0**, this library is only compatible with Angular >=10 and ng-bootstrap >=7.

Since **v3.0.0**, this library requires @angular/localize, due to updates in Angular 9 and ng-bootstrap 6.

[![Build Status](https://github.com/changhuixu/date-range-picker/actions/workflows/main.yml/badge.svg)](https://github.com/changhuixu/date-range-picker/actions)
[![npm](https://img.shields.io/npm/v/@uiowa/date-range-picker.svg?style=flat-square)](https://www.npmjs.com/package/@uiowa/date-range-picker)

```bash
npm i @uiowa/date-range-picker
```

## [Demo](https://changhuixu.github.io/date-range-picker/)

![date range picker demo](https://raw.githubusercontent.com/changhuixu/date-range-picker/main/date-range-picker-demo.gif)

## Models

- `DateRange`: an object represents a date range, includes start date and end date. e.g.,

```typescript
const d1 = new DateRange();
const d2 = new DateRange(new Date(), new Date(2018, 9, 10));
const d3 = DateRange.nextTwoWeeks();
const d4 = DateRange.nextDays(10);
const d5 = DateRange.nextMonth();
```

## Components

- `<date-picker />`: a wrapper of ng-bootstrap date picker

  By default, selectable dates are January 1, 2000 through December 31, 2099, inclusive.
  Supply `minDate` and/or `maxDate` to override the corresponding limit.
  Each supplied bound must be a valid `Date`; an invalid bound throws an error.

- `<date-range-picker />`: a date range picker based on ng-bootstrap

  Optional `minDate` and `maxDate` bounds must be valid `Date` values; an invalid bound throws an error.

## Usage

```html
// in your component.html
<date-range-picker [(dateRange)]="dateRange" [maxDate]="maxDate" />
<date-picker [(date)]="date" />
```

```typescript
import { Component, OnInit } from '@angular/core';
import { DatePicker, DateRange, DateRangePicker } from '@uiowa/date-range-picker';

@Component({
  // ...
  imports: [DatePicker, DateRangePicker, ...],
  // ...
})
export class App implements OnInit {
  dateRange = new DateRange();
  maxDate = new Date();
  date: Date;
  ngOnInit(): void {
    this.maxDate.setDate(this.maxDate.getDate() + 20);
  }
}
```
