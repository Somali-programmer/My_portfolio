import { getPublishedBlogs } from './blogs.service';
import { getPublishedCredentials } from './experience.service';
import { getPublishedProjects } from './projects.service';

export async function getHomePortfolioData() {
  const [projects, credentials, blogs] = await Promise.all([
    getPublishedProjects(),
    getPublishedCredentials(),
    getPublishedBlogs(),
  ]);

  return {
    projects,
    credentials,
    blogs,
  };
}
