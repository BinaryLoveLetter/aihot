import { Hotspot, HotspotDetail, HotspotResponse, Category } from '../types';
import { hotspots, categories, hotspotDetails } from '../data/mockData';

export const getHotspots = async (
  category?: string,
  page: number = 1,
  limit: number = 10
): Promise<HotspotResponse> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  let filtered = [...hotspots];
  
  if (category && category !== 'all') {
    filtered = filtered.filter(h => h.category === category);
  }
  
  filtered.sort((a, b) => b.hotIndex - a.hotIndex);
  
  const start = (page - 1) * limit;
  const end = start + limit;
  
  return {
    data: filtered.slice(start, end),
    total: filtered.length,
    page
  };
};

export const searchHotspots = async (
  keyword: string,
  startTime?: string,
  endTime?: string
): Promise<HotspotResponse> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  let filtered = [...hotspots];
  
  if (keyword) {
    const lowerKeyword = keyword.toLowerCase();
    filtered = filtered.filter(
      h => h.title.toLowerCase().includes(lowerKeyword) ||
           h.summary.toLowerCase().includes(lowerKeyword) ||
           h.source.toLowerCase().includes(lowerKeyword)
    );
  }
  
  if (startTime) {
    filtered = filtered.filter(h => h.time >= startTime);
  }
  
  if (endTime) {
    filtered = filtered.filter(h => h.time <= endTime);
  }
  
  filtered.sort((a, b) => b.hotIndex - a.hotIndex);
  
  return {
    data: filtered,
    total: filtered.length,
    page: 1
  };
};

export const getHotspotDetail = async (id: string): Promise<HotspotDetail | null> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  const hotspot = hotspots.find(h => h.id === id);
  if (!hotspot) return null;
  
  const detail = hotspotDetails[id];
  if (!detail) return null;
  
  const related = detail.relatedIds
    .map(rid => hotspots.find(h => h.id === rid))
    .filter((h): h is Hotspot => h !== undefined);
  
  return {
    ...hotspot,
    content: detail.content,
    related
  };
};

export const getCategories = async (): Promise<Category[]> => {
  await new Promise(resolve => setTimeout(resolve, 200));
  return categories;
};