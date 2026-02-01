'use client';

import { useI18n } from '@/app/contexts/I18nContext';
import skillsData from '@/data/skills.json';
import { OrderConfirmationCard } from "@/components/ui/order-confirmation-card";

export function Skills() {
  const { t, language } = useI18n();

  return (
    <section
      id="skills"
      className="py-12 sm:py-16 flex items-center justify-center px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-6xl">
        <h1 className="text-foreground mb-8 text-center text-4xl font-bold tracking-tight sm:text-5xl">
          {t('sections.skills')}
        </h1>

        <div className="grid md:grid-cols-3 gap-8">
          <OrderConfirmationCard
            title={t('skills.technical')}
            skills={skillsData.technical}
          />
          <OrderConfirmationCard
            title={t('skills.business')}
            skills={skillsData.business.map((skill) => typeof skill === 'string' ? skill : skill[language])}
          />
          <OrderConfirmationCard
            title={t('skills.soft')}
            skills={skillsData.soft.map((skill) => typeof skill === 'string' ? skill : skill[language])}
          />
        </div>
      </div>
    </section>
  );
}
