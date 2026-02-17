"use client";

import { DatePicker, ConfigProvider } from "antd";
import { Controller, Control, FieldError } from "react-hook-form";
import dayjs, { Dayjs } from "dayjs";
import { useTheme } from "next-themes";

type Props = {
  name: string;
  label?: string;
  control: Control<any>;
  error?: FieldError;
  placeholder?: string;
  disabled?: boolean;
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
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label className="text-sm text-foreground font-medium block">
          {label}
        </label>
      )}

      <ConfigProvider
        theme={{
          token: {
            colorBgContainer: isDark ? 'rgb(30, 41, 59)' : 'rgb(255, 255, 255)',
            colorText: isDark ? 'rgb(248, 250, 252)' : 'rgb(15, 23, 42)',
            colorBorder: isDark ? 'rgb(51, 65, 85)' : 'rgb(226, 232, 240)',
            colorTextPlaceholder: isDark ? 'rgb(148, 163, 184)' : 'rgb(100, 116, 139)',
            colorPrimary: isDark ? 'rgb(59, 130, 246)' : 'rgb(37, 99, 235)',
            colorPrimaryHover: isDark ? 'rgb(96, 165, 250)' : 'rgb(59, 130, 246)',
            colorBgElevated: isDark ? 'rgb(30, 41, 59)' : 'rgb(255, 255, 255)',
            colorTextDisabled: isDark ? 'rgb(100, 116, 139)' : 'rgb(203, 213, 225)',
          },
        }}
      >
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <DatePicker
              className="custom-datepicker"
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
              classNames={{
                popup: "custom-datepicker-dropdown"
              }}
              style={{ width: "100%", height: 48 }}
            />
          )}
        />
      </ConfigProvider>

      {error && (
        <p className="text-xs text-red-500">
          {error.message}
        </p>
      )}
    </div>
  );
}