import { HomeClient } from '@/components/home/HomeClient';
import {
  getProfile,
  getPublishedTestimonials,
  getSkillsWithProjects,
} from '@/lib/portfolio-data';

export const revalidate = 60;

export default async function HomePage() {
  const [profile, skills, testimonials] = await Promise.all([
    getProfile(),
    getSkillsWithProjects(),
    getPublishedTestimonials(),
  ]);

  return (
    <HomeClient
      profile={profile}
      skills={skills}
      testimonials={testimonials}
    />
  );
}
