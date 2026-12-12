import { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

const LANGUAGES = [
  { id: "javascript", name: "JavaScript" },
  { id: "python", name: "Python" },
  { id: "cpp", name: "C++" },
  { id: "java", name: "Java" },
];

export default function LanguageSelector({ language, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const selectedLang = LANGUAGES.find((l) => l.id === language) || LANGUAGES[0];

  return (
    <div className="relative z-30" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-xl border border-[#263145] bg-[#141b27] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:border-sky-400/60 hover:text-white"
      >
        <span>{selectedLang.name}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
            isOpen ? "rotate-180 text-sky-400" : ""
          }`}
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-1.5 w-36 origin-top-right rounded-xl border border-[#263145] bg-[#151c28] p-1 shadow-2xl shadow-black/80 z-50">
          {LANGUAGES.map((lang) => {
            const isSelected = lang.id === language;
            return (
              <button
                key={lang.id}
                onClick={() => {
                  onChange(lang.id);
                  setIsOpen(false);
                }}
                className={`flex w-full items-center justify-between rounded-lg px-2.5 py-1.5 text-left text-xs font-medium transition-colors ${
                  isSelected
                    ? "bg-[#1f293b] text-sky-400 font-semibold"
                    : "text-slate-300 hover:bg-[#1a2333] hover:text-white"
                }`}
              >
                <span>{lang.name}</span>
                {isSelected && <Check className="h-3.5 w-3.5 text-sky-400" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
