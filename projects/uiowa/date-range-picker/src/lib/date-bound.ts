import { NgbDateNativeAdapter, NgbDateStruct } from '@ng-bootstrap/ng-bootstrap';

export function toDateBound(
  adapter: NgbDateNativeAdapter,
  date: Date,
  field: string,
): NgbDateStruct {
  const bound = adapter.fromModel(date);
  if (!bound) throw new RangeError(`${field} must be a valid Date`);
  return bound;
}
