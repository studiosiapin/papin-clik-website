import { useState, useEffect } from 'react';
import { api } from '../lib/api';

// Generic API hook
export const useApi = <T>(
  apiCall: () => Promise<T>,
  dependencies: any[] = []
) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await apiCall();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, dependencies);

  return {
    data,
    loading,
    error,
    refetch: fetchData
  };
};

// Gallery Hook
export const useGallery = () => {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchImages = async (category?: string) => {
    try {
      setLoading(true);
      const data = await api.getGalleryImages(category);
      setImages(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const addImage = async (imageData: any) => {
    try {
      const data = await api.createGalleryImage(imageData);
      setImages(prev => [data, ...prev]);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add image');
      throw err;
    }
  };

  const updateImage = async (id: string, updates: any) => {
    try {
      const data = await api.updateGalleryImage(id, updates);
      setImages(prev => prev.map(img => img.id === id ? data : img));
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update image');
      throw err;
    }
  };

  const deleteImage = async (id: string) => {
    try {
      await api.deleteGalleryImage(id);
      setImages(prev => prev.filter(img => img.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete image');
      throw err;
    }
  };

  useEffect(() => {
    fetchImages();
  }, []);

  return {
    images,
    loading,
    error,
    refetch: fetchImages,
    addImage,
    updateImage,
    deleteImage
  };
};

// Projects Hook
export const useProjects = (includeUnpublished = false) => {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await api.getProjects(includeUnpublished);
      setProjects(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const addProject = async (projectData: any) => {
    try {
      const data = await api.createProject(projectData);
      setProjects(prev => [data, ...prev]);
      return data;
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to add project');
      throw err;
    }
  };

  useEffect(() => {
    fetchProjects();
  }, [includeUnpublished]);

  return {
    projects,
    loading,
    error,
    refetch: fetchProjects,
    addProject
  };
};