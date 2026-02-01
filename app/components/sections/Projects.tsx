'use client';

import { useI18n } from '@/app/contexts/I18nContext';
import projectsData from '@/data/projects.json';
import { WorkflowBuilderCard } from "@/components/ui/workflow-builder-card";

export function Projects() {
  const { t, language } = useI18n();

  const cardData = {
    imageUrl: "https://images.unsplash.com/photo-1752154344437-44bd7480e8ee?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHx0b3BpYy1mZWVkfDY1fENEd3V3WEpBYkV3fHxlbnwwfHx8fHw%3D&auto=format&fit=crop&q=60&w=900?q=80&w=2940&auto=format&fit=crop",
  };

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">
          {t('sections.projects')}
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          {projectsData.map((project) => (
            <div
              key={project.id}

            >
              <WorkflowBuilderCard
                imageUrl={cardData.imageUrl}
                title={project.name}
                description={project.description[language]}
                tags={project.technologies}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
