import { Hotspot } from '../types';
import { HotspotCard } from './HotspotCard';
import { useNavigate } from 'react-router-dom';

interface HotspotListProps {
  hotspots: Hotspot[];
  showRank?: boolean;
}

export const HotspotList = ({ hotspots, showRank = true }: HotspotListProps) => {
  const navigate = useNavigate();

  const handleClick = (hotspot: Hotspot) => {
    navigate(`/hot/${hotspot.id}`);
  };

  if (hotspots.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-12 text-center">
        <div className="text-gray-400 text-lg">暂无热点数据</div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {hotspots.map((hotspot, index) => (
        <HotspotCard
          key={hotspot.id}
          hotspot={hotspot}
          rank={showRank ? index + 1 : undefined}
          onClick={() => handleClick(hotspot)}
        />
      ))}
    </div>
  );
};