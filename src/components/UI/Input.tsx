import React from "react";

interface InputProps {
  label: string;
  name: string;
  type?: "text" | "password" | "email";
  value: string;
  placeholder: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export function Input({
  label,
  name,
  type = "text",
  value,
  placeholder,
  onChange,
}: InputProps) {
  return (
    <div
      style={{ marginBottom: "1rem", display: "flex", flexDirection: "column" }}
    >
      <label
        htmlFor={name}
        style={{ fontWeight: "bold", marginBottom: "0.5rem" }}
      >
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          padding: "0.8rem",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}
      />
    </div>
  );
}
