<?php

namespace App;

use Carbon\CarbonImmutable;
use Carbon\CarbonInterface;

class LunchDays
{
    /**
     * Lithuanian public holidays with a fixed date (month-day).
     *
     * @var list<string>
     */
    private const FIXED_HOLIDAYS = [
        '01-01', '02-16', '03-11', '05-01', '06-24', '07-06', '08-15',
        '11-01', '11-02', '12-24', '12-25', '12-26',
    ];

    /**
     * Monday to Friday, except Lithuanian public holidays.
     */
    public static function isWorkingDay(CarbonInterface $date): bool
    {
        return ! $date->isWeekend()
            && ! in_array($date->format('m-d'), self::FIXED_HOLIDAYS, true)
            && $date->toDateString() !== self::easterSunday($date->year)->addDay()->toDateString();
    }

    /**
     * Gregorian Easter (Meeus/Jones/Butcher), so PHP's optional calendar extension isn't needed.
     */
    private static function easterSunday(int $year): CarbonImmutable
    {
        $a = $year % 19;
        $b = intdiv($year, 100);
        $c = $year % 100;
        $h = (19 * $a + $b - intdiv($b, 4) - intdiv($b - intdiv($b + 8, 25) + 1, 3) + 15) % 30;
        $l = (32 + 2 * ($b % 4) + 2 * intdiv($c, 4) - $h - $c % 4) % 7;
        $m = intdiv($a + 11 * $h + 22 * $l, 451);
        $monthAndDay = $h + $l - 7 * $m + 114;

        return CarbonImmutable::create($year, intdiv($monthAndDay, 31), $monthAndDay % 31 + 1);
    }
}
