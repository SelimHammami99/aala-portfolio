'use client';

import { useI18n } from '@/app/contexts/I18nContext';
import { Toggle } from "@/components/ui/toggle"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

export function LanguageToggle() {
  const { language, setLanguage } = useI18n();

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Toggle onClick={() => setLanguage(language === "en" ? "fr" : "en")} variant="outline">
          {language === "en" ? "🇬🇧" : "🇫🇷"}
        </Toggle>
      </TooltipTrigger>
      <TooltipContent side="bottom">
        {language === "en" ? "Switch to French" : "Switch to English"}
      </TooltipContent>
    </Tooltip>
  );
}