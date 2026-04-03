
const CANVA_API_BASE = 'https://api.canva.com/rest/v1';
const CANVA_API_KEY = process.env.CANVA_API_KEY;

export const canvaAPI = {
  // Get resume templates
  getResumeTemplates: async () => {
    try {
      const response = await fetch(`${CANVA_API_BASE}/templates?category=resume&limit=50`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${CANVA_API_KEY}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Canva API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to fetch Canva templates:', error);
      throw error;
    }
  },

  // Get template details
  getTemplateDetails: async (templateId: string) => {
    try {
      const response = await fetch(`${CANVA_API_BASE}/templates/${templateId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${CANVA_API_KEY}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Canva API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to fetch template details:', error);
      throw error;
    }
  },

  // Create design from template
  createDesignFromTemplate: async (templateId: string, userId: string) => {
    try {
      const response = await fetch(`${CANVA_API_BASE}/designs/create_from_template`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${CANVA_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          template_id: templateId,
          title: `Resume - ${userId}`,
          brand_id: process.env.CANVA_BRAND_ID || undefined,
        }),
      });

      if (!response.ok) {
        throw new Error(`Canva API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to create design:', error);
      throw error;
    }
  },

  // Get design details
  getDesignDetails: async (designId: string) => {
    try {
      const response = await fetch(`${CANVA_API_BASE}/designs/${designId}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${CANVA_API_KEY}`,
          'Content-Type': 'application/json',
        },
      });

      if (!response.ok) {
        throw new Error(`Canva API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to fetch design details:', error);
      throw error;
    }
  },

  // Export design to PDF
  exportDesign: async (designId: string, format: string = 'pdf') => {
    try {
      const response = await fetch(`${CANVA_API_BASE}/designs/${designId}/export`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${CANVA_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          file_type: format, // pdf, png, jpg
          quality: 'high',
        }),
      });

      if (!response.ok) {
        throw new Error(`Canva API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to export design:', error);
      throw error;
    }
  },

  // Search templates
  searchTemplates: async (query: string, category: string = 'resume') => {
    try {
      const response = await fetch(
        `${CANVA_API_BASE}/templates?query=${encodeURIComponent(query)}&category=${category}&limit=20`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${CANVA_API_KEY}`,
            'Content-Type': 'application/json',
          },
        }
      );

      if (!response.ok) {
        throw new Error(`Canva API Error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('Failed to search templates:', error);
      throw error;
    }
  },
};
