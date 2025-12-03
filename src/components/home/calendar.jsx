// CalendarRange.jsx
import React, { useState, useMemo, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/**
 * Sample local image (you uploaded). This will be used in the header area.
 * Path provided as requested:
 * /mnt/data/38deb137-ec13-4745-8210-d903be7d8612.png
 */
/* ----------------- Helpers ----------------- */
function startOfDay(date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

function isSameDay(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function dateToKey(d) {
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonthIndex(year, month) {
  return new Date(year, month, 1).getDay(); // 0 = Sun
}

/* ----------------- Calendar Component ----------------- */
export default function CalendarRange({ onRangeChange, setPeriod }) {
  const today = useMemo(() => startOfDay(new Date()), []);
  const [leftYear, setLeftYear] = useState(today.getFullYear());
  const [leftMonth, setLeftMonth] = useState(today.getMonth());
  const [start, setStart] = useState(null);

  // selection state
  const [end, setEnd] = useState(null); // Date

  // Move to next month
  const nextMonth = () => {
    setLeftMonth((m) => {
      if (m === 11) {
        setLeftYear((y) => y + 1);
        return 0;
      }
      return m + 1;
    });
  };

  // Move to previous month
  const prevMonth = () => {
    setLeftMonth((m) => {
      if (m === 0) {
        setLeftYear((y) => y - 1);
        return 11;
      }
      return m - 1;
    });
  };

  // Right month is always +1 month relative to left
  const rightDate = useMemo(
    () => new Date(leftYear, leftMonth + 1, 1),
    [leftYear, leftMonth]
  );

  // click handler
  function handleDateClick(d) {
    // ignore clicks on disabled dates
    if (d < today) return;

    if (!start) {
      // first pick
      setStart(d);
      setEnd(null);
      if (onRangeChange)
        onRangeChange({
          startDate: d,
          endDate: null,
          startDay: d.getDate(),
          endDay: null,
        });
      return;
    }

    if (start && !end) {
      // second pick
      if (d < start) {
        // clicked before start -> treat as new start
        setStart(d);
        setEnd(null);
        if (onRangeChange)
          onRangeChange({
            startDate: d,
            endDate: null,
            startDay: d.getDate(),
            endDay: null,
          });
      } else if (isSameDay(d, start)) {
        // same day clicked -> treat as single-day range (end = start)
        setEnd(d);
        if (onRangeChange)
          onRangeChange({
            startDate: start,
            endDate: d,
            startDay: start.getDate(),
            endDay: d.getDate(),
          });
      } else {
        setEnd(d);
        if (onRangeChange)
          onRangeChange({
            startDate: start,
            endDate: d,
            startDay: start.getDate(),
            endDay: d.getDate(),
          });
      }
      return;
    }

    // if both start and end set, clicking again restarts selection
    setStart(d);
    setEnd(null);
    if (onRangeChange)
      onRangeChange({
        startDate: d,
        endDate: null,
        startDay: d.getDate(),
        endDay: null,
      });
  }

  // Helper: generate grid items for a month (including empty slots)
  function generateMonthGrid(year, month) {
    const firstIndex = getFirstDayOfMonthIndex(year, month);
    const daysInMonth = getDaysInMonth(year, month);
    const items = [];

    // empty slots
    for (let i = 0; i < firstIndex; i++) items.push(null);

    for (let day = 1; day <= daysInMonth; day++) {
      items.push(new Date(year, month, day));
    }
    return items;
  }

  // check if date is in selected range
  function inRange(d) {
    if (!start || !end) return false;
    return d >= startOfDay(start) && d <= startOfDay(end);
  }

  // render a month
  function Month({ year, month }) {
    const monthName = new Date(year, month, 1).toLocaleString("default", {
      month: "long",
    });
    const grid = generateMonthGrid(year, month);

    return (
      <div>
        <div className="flex justify-center items-center mb-2">
          <div className="text-lg font-semibold">{`${monthName} ${year}`}</div>
        </div>

        <div className="grid grid-cols-7 text-center text-sm text-gray-500 mb-3">
          {["Sun", "Mon", "Tue", "Wen", "Thr", "Fri", "Sat"].map((d) => (
            <div key={d}>{d}</div>
          ))}
        </div>

        <div className="grid grid-cols-7 justify-center gap-y-2 text-center">
          {grid.map((item, idx) => {
            if (!item) return <div key={`empty-${idx}`} />;
            const disabled = item < today;
            const isStart = start && isSameDay(item, start);
            const isEnd = end && isSameDay(item, end);
            const selectedBetween = inRange(item);

            const baseClass =
              "py-2 rounded-full w-8 h-8 inline-flex items-center justify-center";
            let className = "text-gray-700";

            if (disabled) {
              className = "text-gray-300";
            } else if (isStart || isEnd) {
              className = "text-white";
            } else if (selectedBetween) {
              className = "text-black";
            }

            // Background for range: start & end as filled circles; in-between with light bg
            let bgClass = "";
            if (isStart || isEnd) {
              bgClass = "bg-black";
            } else if (selectedBetween) {
              bgClass = "bg-gray-200";
            } else {
              bgClass = "bg-transparent";
            }

            return (
              <button
                key={dateToKey(item)}
                onClick={() => handleDateClick(startOfDay(item))}
                disabled={disabled}
                className={`focus:outline-none ${baseClass} ${bgClass} ${className} ${
                  disabled ? "cursor-not-allowed" : "hover:bg-gray-100"
                }`}
              >
                <span className={`${isStart || isEnd ? "font-bold" : ""}`}>
                  {item.getDate()}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  useEffect(() => {
    let temp = start && start.getMonth() + 1 + "." + start.getDate() + " - ";
    start && setPeriod(temp);
    end && (temp += end.getMonth() + 1 + "." + end.getDate());
    end && setPeriod(temp);
  }, [start, end]);

  return (
    <div
      className={`absolute overflow-hidden w-[800px] -left-[260px] mt-2 max-w-4xl mx-auto p-6 bg-white rounded-lg shadow transition-all duration-500 ease-in-out `}
    >
      {/* Header with a sample image */}
      <div className="flex items-center justify-center mb-6 relative">
        <div className="flex items-center justify-center gap-4">
          <div className="flex gap-2 bg-gray-200 rounded-full p-1">
            <button className="px-4 py-1 rounded-full bg-white shadow text-sm">
              Dates
            </button>
            <button className="px-4 py-1 rounded-full text-sm text-gray-600">
              Months
            </button>
            <button className="px-4 py-1 rounded-full text-sm text-gray-600">
              Flexible
            </button>
          </div>
        </div>

        <div className="absolute right-0 items-center gap-3 text-gray-600">
          <button
            onClick={prevMonth}
            className="p-2 rounded-full hover:bg-gray-100"
            aria-label="prev-month"
          >
            <ChevronLeft />
          </button>

          <button
            onClick={nextMonth}
            className="p-2 rounded-full hover:bg-gray-100"
            aria-label="next-month"
          >
            <ChevronRight />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-10">
        <Month year={leftYear} month={leftMonth} />
        <Month year={rightDate.getFullYear()} month={rightDate.getMonth()} />
      </div>
    </div>
  );
}
