import {
  useState,
  useRef,
  useEffect,
  type FormEvent,
  type ChangeEvent,
} from "react";
import { useLanguage } from "../../../i18n/LanguageContext";

interface PhoneStepProps {
  onSubmit: (phone: string) => void;
  isLoading: boolean;
  error: string | null;
}

const COUNTRIES = [
  { code: "+380", format: "XX XXX XX XX" },
  { code: "+1", format: "(XXX) XXX-XXXX" },
  { code: "+44", format: "XXXX XXXXXX" },
  { code: "+32", format: "XXX XX XX XX" },
  { code: "+33", format: "X XX XX XX XX" },
  { code: "+49", format: "XXX XXXXXXXX" },
  { code: "+31", format: "X XXXXXXXX" },
  { code: "+34", format: "XXX XXX XXX" },
  { code: "+39", format: "XXX XXX XXXX" },
  { code: "+48", format: "XXX XXX XXX" },
  { code: "+81", format: "XX XXXX XXXX" },
  { code: "+86", format: "XXX XXXX XXXX" },
  { code: "+91", format: "XXXXX XXXXX" },
  { code: "+55", format: "XX XXXXX-XXXX" },
];

const COUNTRIES_BY_CODE = [...COUNTRIES].sort(
  (a, b) => b.code.length - a.code.length,
);

function findCountryByPhone(phone: string) {
  const normalized = phone.startsWith("+") ? phone : `+${phone}`;
  for (const country of COUNTRIES_BY_CODE) {
    if (normalized.startsWith(country.code)) {
      return country;
    }
  }
  return null;
}

function formatPhoneNumber(
  phone: string,
  country: (typeof COUNTRIES)[0] | null,
): string {
  if (!country) return phone;

  const digitsOnly = phone.replace(/\D/g, "");
  const countryCodeDigits = country.code.replace(/\D/g, "");

  if (!digitsOnly.startsWith(countryCodeDigits)) {
    return phone;
  }

  const localNumber = digitsOnly.slice(countryCodeDigits.length);
  if (localNumber.length === 0) return country.code + " ";

  let formatted = country.code + " ";
  let digitIndex = 0;

  for (const char of country.format) {
    if (digitIndex >= localNumber.length) break;

    if (char === "X") {
      formatted += localNumber[digitIndex];
      digitIndex++;
    } else {
      formatted += char;
    }
  }

  if (digitIndex < localNumber.length) {
    formatted += localNumber.slice(digitIndex);
  }

  return formatted;
}

function stripFormatting(formatted: string): string {
  return "+" + formatted.replace(/\D/g, "");
}

const DEFAULT_COUNTRY = COUNTRIES[0]!;

export function PhoneStep({ onSubmit, isLoading, error }: PhoneStepProps) {
  const { t } = useLanguage();
  const [selectedCountry, setSelectedCountry] = useState(DEFAULT_COUNTRY);
  const [displayValue, setDisplayValue] = useState(`${DEFAULT_COUNTRY.code} `);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isPhoneFocused, setIsPhoneFocused] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handlePhoneChange = (e: ChangeEvent<HTMLInputElement>) => {
    const input = e.target.value;

    let rawValue = input.replace(/[^\d+]/g, "");

    if (!rawValue.startsWith("+")) {
      rawValue = "+" + rawValue.replace(/\+/g, "");
    }

    const detectedCountry = findCountryByPhone(rawValue);
    if (detectedCountry) {
      setSelectedCountry(detectedCountry);
      setDisplayValue(formatPhoneNumber(rawValue, detectedCountry));
    } else {
      setDisplayValue(rawValue);
    }
  };

  const handleCountrySelect = (country: (typeof COUNTRIES)[0]) => {
    setSelectedCountry(country);
    const currentRaw = stripFormatting(displayValue);
    const currentCode = selectedCountry?.code ?? "";

    if (currentRaw.startsWith(currentCode)) {
      const newRaw = country.code + currentRaw.slice(currentCode.length);
      setDisplayValue(formatPhoneNumber(newRaw, country));
    } else {
      setDisplayValue(country.code + " ");
    }
    setIsDropdownOpen(false);

    setTimeout(() => inputRef.current?.focus(), 0);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const rawPhone = stripFormatting(displayValue);
    if (rawPhone.length > 3) {
      onSubmit(rawPhone);
    }
  };

  const rawPhone = stripFormatting(displayValue);
  const isValid = rawPhone.length > 5;
  const countryName = t.countries[selectedCountry.code as keyof typeof t.countries] || selectedCountry.code;

  return (
    <div className="animate-fade-in">
      <div className="flex justify-center mb-8">
        <svg viewBox="0 0 120 120" className="w-[160px] h-[160px]">
          <defs>
            <linearGradient id="telegramGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#37aee2" />
              <stop offset="100%" stopColor="#1e96c8" />
            </linearGradient>
          </defs>
          <circle fill="url(#telegramGrad)" cx="60" cy="60" r="60" />
          <path
            d="M23.775 58.77a3278.85 3278.85 0 0 1 39.27-16.223c18.698-7.454 21.3-8.542 23.828-8.58a4.995 4.995 0 0 1 2.977 1.103c1.058.9 1.38 1.47 1.47 1.972.083.503.075 2.07-.015 2.963-1.013 10.207-4.86 33.78-7.088 45.225-.945 4.837-2.805 6.457-4.605 6.615-3.907.345-6.877-2.475-10.664-4.86-5.925-3.728-7.905-5.1-13.65-8.737-6.653-4.2-3.916-5.663-.128-9.436.99-.982 17.415-15.974 17.662-17.34.21-1.2.286-1.357-.254-1.897-.548-.54-1.2-.473-1.62-.383-.6.128-9.645 5.85-27.15 17.176-2.685 1.777-5.115 2.64-7.298 2.595-2.4-.053-7.027-1.305-10.462-2.378-4.223-1.32-7.575-2.01-7.275-4.245.15-1.163 1.814-2.355 5.002-3.57Z"
            fill="#FFF"
          />
        </svg>
      </div>

      <div className="text-center mb-8">
        <h1
          className="text-[32px] font-medium mb-3"
          style={{ color: "var(--text-primary)" }}
        >
          {t.signInTitle}
        </h1>
        <p
          className="text-[16px] leading-[22px]"
          style={{ color: "var(--text-secondary)" }}
        >
          {t.signInSubtitle}
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="relative mb-6" ref={dropdownRef}>
          <div
            onClick={() => !isLoading && setIsDropdownOpen(!isDropdownOpen)}
            className="w-full rounded-xl px-4 h-[54px] cursor-pointer transition-all flex items-center relative"
            style={{
              backgroundColor: "var(--bg-input)",
              border: `2px solid ${isDropdownOpen ? "#3390ec" : "var(--border-color)"}`,
            }}
          >
            <span
              className="absolute -top-2.5 left-3 px-1 text-[13px] transition-colors"
              style={{
                backgroundColor: "var(--bg-primary)",
                color: isDropdownOpen ? "#3390ec" : "var(--text-secondary)",
              }}
            >
              {t.country}
            </span>
            <div className="flex items-center justify-between w-full">
              <span style={{ color: "var(--text-primary)", fontSize: "17px" }}>
                {countryName}
              </span>
              <svg
                className={`w-5 h-5 transition-transform ${isDropdownOpen ? "rotate-180" : ""}`}
                style={{ color: "var(--text-secondary)" }}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </div>
          </div>

          {isDropdownOpen && (
            <div
              className="absolute z-10 w-full mt-1 rounded-xl shadow-lg max-h-[280px] overflow-auto"
              style={{
                backgroundColor: "var(--bg-primary)",
                border: "1px solid var(--border-color)",
              }}
            >
              {COUNTRIES.map((country) => (
                <div
                  key={country.code}
                  onClick={() => handleCountrySelect(country)}
                  className="px-4 py-3 cursor-pointer flex items-center gap-3 transition-colors"
                  style={{ color: "var(--text-primary)" }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = "var(--bg-input)"}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = "transparent"}
                >
                  <span className="text-[16px] flex-1">
                    {t.countries[country.code as keyof typeof t.countries] || country.code}
                  </span>
                  <span
                    className="text-[14px]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {country.code}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="relative mb-6">
          <span
            className="absolute -top-2.5 left-3 px-1 text-[13px] z-10 transition-colors"
            style={{
              backgroundColor: "var(--bg-primary)",
              color: isPhoneFocused ? "#3390ec" : "var(--text-secondary)",
            }}
          >
            {t.phoneNumber}
          </span>
          <input
            ref={inputRef}
            type="tel"
            value={displayValue}
            onChange={handlePhoneChange}
            onFocus={() => setIsPhoneFocused(true)}
            onBlur={() => setIsPhoneFocused(false)}
            className="w-full rounded-xl px-4 h-[54px] text-[17px] transition-all outline-none"
            style={{
              backgroundColor: "var(--bg-input)",
              border: `2px solid ${isPhoneFocused ? "#3390ec" : "var(--border-color)"}`,
              color: "var(--text-primary)",
            }}
            autoComplete="tel"
            autoFocus
            disabled={isLoading}
          />
          {error && (
            <p className="text-red-500 text-[13px] mt-2">{error}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={!isValid || isLoading}
          className="w-full h-[54px] rounded-xl text-[15px] font-medium uppercase tracking-wide transition-all disabled:opacity-50"
          style={{
            backgroundColor: "#3390ec",
            color: "#fff",
          }}
        >
          {isLoading ? (
            <LoadingSpinner />
          ) : (
            t.next
          )}
        </button>

        <div className="mt-6 space-y-3 text-center">
          <button
            type="button"
            disabled={isLoading}
            className="w-full text-[15px] font-medium uppercase tracking-wide py-2 transition-opacity hover:opacity-70 disabled:opacity-50"
            style={{
              color: "#3390ec",
              background: "none",
              border: "none",
            }}
          >
            {t.loginByQr}
          </button>
          <button
            type="button"
            disabled={isLoading}
            className="w-full text-[15px] font-medium uppercase tracking-wide py-2 transition-opacity hover:opacity-70 disabled:opacity-50"
            style={{
              color: "#3390ec",
              background: "none",
              border: "none",
            }}
          >
            {t.loginByPasskey}
          </button>
        </div>
      </form>
    </div>
  );
}

function LoadingSpinner() {
  return (
    <svg
      className="animate-spin w-6 h-6 mx-auto"
      style={{ color: "#fff" }}
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="4"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );
}
