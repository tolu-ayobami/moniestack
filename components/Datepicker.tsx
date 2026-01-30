"use client";

import { DatePicker } from "antd";
import { Controller, Control, FieldError } from "react-hook-form";
import dayjs, { Dayjs } from "dayjs";

type Props = {
  name: string;
  label?: string;
  control: Control<any>;
  error?: FieldError;
  placeholder?: string;
  disabled?: boolean;

  /** Optional enhancements */
  minDate?: Dayjs;
  maxDate?: Dayjs;
  format?: string;
};

export default function DateInput({
  name,
  label,
  control,
  error,
  placeholder = "Select date",
  disabled,
  minDate,
  maxDate,
  format = "YYYY-MM-DD",
}: Props) {
  return (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label className="text-sm block">
          {label}
        </label>
      )}

      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <DatePicker
            className="w-full h-12 rounded-lg border border-gray-300 bg-white px-3 text-sm focus:outline-none"
            placeholder={placeholder}
            disabled={disabled}
            format={format}
            value={field.value ? dayjs(field.value, format) : null}
            onChange={(date) =>
              field.onChange(date ? date.format(format) : "")
            }
            disabledDate={(current) => {
              if (!current) return false;
              if (minDate && current < minDate.startOf("day")) return true;
              if (maxDate && current > maxDate.endOf("day")) return true;
              return false;
            }}
          />
        )}
      />

      {error && (
        <p className="text-xs text-red-500 mt-1">
          {error.message}
        </p>
      )}
    </div>
  );
}
