import { Feiertage } from '../../index';

test.each([
  ['xx', 2024],
  [Feiertage.formatDE, -1],
  [Feiertage.formatDE, 1e9],
  [Feiertage.formatDateObj, 2024.5],
])('getAdvent4 rejects format %s with year %s', (format, year) => {
  expect(() => Feiertage.getAdvent4(format, year)).toThrow(RangeError);
  expect(() => Feiertage.getAdvent4(format, year)).toThrow('invalid year or format');
});
