// eslint-disable-next-line import/no-extraneous-dependencies
import { jest } from '@jest/globals';
import locale_fr from 'dayjs/locale/fr';

import DateHelper from '../../src/helpers/DateHelper';
import Options from '../../src/options/Options';
import hourTemplate from '../../src/templates/hour';

describe('hour template', () => {
  jest
    .spyOn(DateHelper.prototype, 'loadBrowserLocale')
    .mockImplementation(() => Promise.resolve(locale_fr));

  describe('in a week domain', () => {
    const mapWeek = async (locale: string) => {
      const options = new Options();
      options.init({
        date: { locale, timezone: 'utc' },
        domain: { type: 'week' },
      });
      const dateHelper = new DateHelper();
      await dateHelper.setup(options);
      const start = dateHelper.date(Date.UTC(2020, 0, 8)).startOf('week');

      return hourTemplate(dateHelper, options.options).mapping(
        +start,
        +start.add(1, 'week'),
      );
    };

    // 7 days of 4 columns each, filled in chronological order
    const columns = Array.from({ length: 168 }, (_, i) => Math.floor(i / 6));

    it('places the days from monday to sunday on FR locale', async () => {
      const cells = await mapWeek('fr');
      expect(cells.map(({ x }) => x)).toEqual(columns);
    });

    it('places the days from sunday to saturday on EN locale', async () => {
      const cells = await mapWeek('en');
      expect(cells.map(({ x }) => x)).toEqual(columns);
    });
  });
});
