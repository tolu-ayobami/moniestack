"use client";
import React from "react";
import { Control, Controller, FieldError, FieldValues, Path } from "react-hook-form";
import { Select, ConfigProvider } from "antd";
import { useTheme } from "next-themes";

interface SelectInputProps<T extends FieldValues> {
  label: string;
  name: Path<T>;
  control: Control<T>;
  options: { value: string; label: string }[];
  placeholder?: string;
  error?: FieldError;
}

export default function SelectInput<T extends FieldValues>({
  label,
  name,
  control,
  options,
  placeholder = "Select an option",
  error,
}: SelectInputProps<T>) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <div className="w-full flex flex-col gap-1">
      <label className="text-sm text-foreground font-medium">
        {label}
      </label>
      <ConfigProvider
        theme={{
          token: {
            colorBgContainer: isDark ? 'rgb(30, 41, 59)' : 'rgb(255, 255, 255)',
            colorText: isDark ? 'rgb(248, 250, 252)' : 'rgb(15, 23, 42)',
            colorBorder: isDark ? 'rgb(51, 65, 85)' : 'rgb(226, 232, 240)',
            colorTextPlaceholder: isDark ? 'rgb(148, 163, 184)' : 'rgb(100, 116, 139)',
            colorPrimaryHover: isDark ? 'rgb(59, 130, 246)' : 'rgb(37, 99, 235)',
          },
          components: {
            Select: {
              optionSelectedBg: isDark ? 'rgb(51, 65, 85)' : 'rgb(241, 245, 249)',
            },
          },
        }}
      >
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <Select
              {...field}
              placeholder={placeholder}
              options={options}
              status={error ? "error" : undefined}
              style={{ width: "100%", height: 46 }}
              className="custom-select"
              classNames={{
                popup: {
                  root: "custom-select-dropdown"
                }
              }}
            />
          )}
        />
      </ConfigProvider>
      {error && (
        <span className="text-red-500 text-[12px] font-poppins">
          {error.message}
        </span>
      )}
    </div>
  );
}