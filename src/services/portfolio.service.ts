import { getPublishedBlogs } from './blogs.service';
import { getPublishedExperience } from './experience.service';
import { getPublishedProjects } from './projects.service';

export async function getHomePortfolioData() {
  const [projects, experience, blogs] = await Promise.all([
    getPublishedProjects(),
    getPublishedExperience(),
    getPublishedBlogs(),
  ]);

  return {
    projects,
    experience,
    blogs,
  };
}
