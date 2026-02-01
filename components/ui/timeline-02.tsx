"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import experienceData from '@/data/experience.json';
import { useI18n } from '@/app/contexts/I18nContext';

type Timeline_02 = {
  date: string;
  title: string;
  content: string;
};

function formatDate(dateString: string, language: string): string {
  const date = new Date(dateString + '-01');
  const month = date.toLocaleDateString(language === 'fr' ? 'fr-FR' : 'en-US', { month: 'short' });
  const year = date.getFullYear();
  return `${month.charAt(0).toUpperCase() + month.slice(1)} ${year}`;
}


export default function Timeline_02() {
  const { t, language } = useI18n();
  return (
    <section className="bg-background py-12 sm:py-16">
      <div className="container">
        <h1 className="text-foreground mb-8 text-center text-4xl font-bold tracking-tight sm:text-5xl">
          {t('sections.experience')}
        </h1>

        <div className="relative mx-auto max-w-3xl">
          {/* Subtle vertical line */}

          {experienceData.map((entry, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="relative mb-12 pl-12"
            >
              {/* Timeline dot */}
              <div className="absolute left-2 top-5 h-3 w-3 rounded-full bg-blue-600 dark:bg-blue-400 ring-4 ring-background" />

              {/* Content */}
              <h4 className="text-lg font-normal text-foreground mb-2">
                {experienceData[index]?.company} ({experienceData[index]?.location})
              </h4>
              <h4 className="text-md font-normal text-foreground mb-2">
                {experienceData[index]?.position[language]}
              </h4>
              <p className="mb-2 text-sm text-muted-foreground">{formatDate(experienceData[index]?.startDate, language)} {t('experience.to')} {experienceData[index]?.endDate ? formatDate(experienceData[index]?.endDate, language) : t('experience.present')}</p>
              <Card className="border bg-card shadow-sm hover:shadow-md transition">
                <CardContent className="px-5 py-4">
                  <p className="leading-relaxed text-muted-foreground">
                    {experienceData[index]?.description[language].map((item, idx) => (
                      <p key={idx}>
                        - {item}
                      </p>
                    ))}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}