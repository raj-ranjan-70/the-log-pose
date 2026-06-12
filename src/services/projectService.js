const API_URL = 'https://project-api.raj-ranjan9178.workers.dev/api/projects';

/**
 * Fetches the project list from the API.
 * Uses the active endpoint: https://project-api.raj-ranjan9178.workers.dev/api/projects
 * @returns {Promise<Array>} List of project objects.
 */
export const fetchProjects = async () => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    
    if (!data || !Array.isArray(data.projects)) {
      throw new Error('Invalid project response format');
    }
    
    return data.projects;
  } catch (error) {
    console.error('Error in projectService.fetchProjects:', error);
    throw error;
  }
};
