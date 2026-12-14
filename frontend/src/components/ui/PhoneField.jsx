"use client"

export const COUNTRY_CODES = [
  { code: "+254", label: "Kenya (+254)" },
  { code: "+255", label: "Tanzania (+255)" },
  { code: "+256", label: "Uganda (+256)" },
  { code: "+250", label: "Rwanda (+250)" },
  { code: "+27", label: "South Africa (+27)" },
  { code: "+971", label: "UAE (+971)" },
  { code: "+44", label: "UK (+44)" },
  { code: "+1", label: "USA / Canada (+1)" },
  { code: "+49", label: "Germany (+49)" },
  { code: "+33", label: "France (+33)" },
  { code: "+39", label: "Italy (+39)" },
  { code: "+31", label: "Netherlands (+31)" },
  { code: "+91", label: "India (+91)" },
  { code: "+86", label: "China (+86)" },
  { code: "+61", label: "Australia (+61)" },
]

/** "+254" + "0712 345 678" -> "+254 712345678" */
export function joinPhone(code, number) {
  const digits = String(number || "").replace(/[^\d]/g, "").replace(/^0+/, "")
  return digits ? `${code} ${digits}` : ""
}

export default function PhoneField({ id = "phone", label, code, number, onCodeChange, onNumberChange, onBlur, required }) {
  return (
    <div>
      {label && (
        <label htmlFor={id} className="field-label">
          {label}
        </label>
      )}
      <div className="flex gap-2">
        <select
          aria-label="Country code"
          value={code}
          onChange={(e) => onCodeChange(e.target.value)}
          className="w-32 shrink-0 sm:w-40 px-3 py-3 border border-gray-300 rounded-[3px] bg-white focus:outline-none focus:ring-1 focus:border-orange-500 focus:ring-orange-500"
        >
          {COUNTRY_CODES.map((c) => (
            <option key={c.code} value={c.code}>
              {c.label}
            </option>
          ))}
        </select>
        <input
          id={id}
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          value={number}
          onChange={(e) => onNumberChange(e.target.value)}
          onBlur={onBlur}
          placeholder={code === "+254" ? "712 345 678" : "Phone number"}
          className="flex-1 min-w-0 px-4 py-3 border border-gray-300 rounded-[3px] focus:outline-none focus:ring-1 focus:border-orange-500 focus:ring-orange-500"
          required={required}
        />
      </div>
      <p className="text-sm text-gray-500 mt-1">
        Your WhatsApp number. Choose your country code{code === "+254" ? ", then the number without the first 0 (0712… becomes 712…)" : ""}.
      </p>
    </div>
  )
}
