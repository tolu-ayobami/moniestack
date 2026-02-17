
'use client';
import React from "react";
import { Controller } from "react-hook-form";
import { Listbox } from "@headlessui/react";
import { ChevronDownIcon } from "@heroicons/react/20/solid";

type RHFListboxProps<T extends string | number> = {
    control: any;
    name: string;
    options: T[];
    label?: string;
    placeholder?: string;
    errors?: any;
    displayValue?: (val: T) => string;
};

export default function RHFListbox<T extends string | number>({
    control,
    name,
    options,
    label,
    placeholder = "Select",
    errors,
    displayValue,
}: RHFListboxProps<T>) {
    return (
        <div className="flex flex-col gap-1">
            {label && <label className="text-sm font-poppins text-gray-700">{label}</label>}

            <Controller
                name={name}
                control={control}
                render={({ field }) => (
                    <Listbox value={field.value ?? ""} onChange={field.onChange}>
                        <div className="relative bg-card ">
                            <Listbox.Button className="w-full border border-border px-3 h-12 py-2 rounded-lg text-left flex justify-between items-center">
                                {field.value && field.value !== ""
                                    ? displayValue
                                        ? displayValue(field.value)
                                        : String(field.value)
                                    : placeholder}
                                <ChevronDownIcon className="w-5 h-5 text-gray-500" />
                            </Listbox.Button>


                            <Listbox.Options className="absolute mt-1 w-full bg-card border border-border rounded-lg shadow-md z-50">
                                {options.map((option, idx) => (
                                    <Listbox.Option
                                        key={idx}
                                        value={option}
                                        className="px-3 py-2 cursor-pointer hover:bg-gray-100"
                                    >
                                        {displayValue ? displayValue(option) : String(option)}
                                    </Listbox.Option>
                                ))}
                            </Listbox.Options>
                        </div>
                    </Listbox>
                )}
            />

            {errors?.[name] && (
                <span className="text-red-500 text-sm">{errors[name]?.message}</span>
            )}
        </div>
    );
}
