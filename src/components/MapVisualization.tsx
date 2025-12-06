import { useState } from 'react';
import { ComposableMap, Geographies, Geography, ZoomableGroup } from 'react-simple-maps';
import type { SentimentData } from '../types';
import { getCountryColor, getDefaultColor } from '../utils/colors';

interface MapVisualizationProps {
  sentimentData: SentimentData | null;
}

const geoUrl = 'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

export function MapVisualization({ sentimentData }: MapVisualizationProps) {

  const [tooltipPosition, setTooltipPosition] = useState({ x: 0, y: 0 });
  const [tooltipContent, setTooltipContent] = useState<{
    name: string;
    score: number;
    rationale: string;
  } | null>(null);

  const handleCountryHover = (geo: { id: string; properties: { name: string } }, event: React.MouseEvent) => {
    const countryCode = geo.id;
    const countryName = geo.properties.name;
    
    if (sentimentData && sentimentData.countries[countryCode]) {
      const country = sentimentData.countries[countryCode];
      setTooltipPosition({ x: event.clientX, y: event.clientY });
      setTooltipContent({
        name: country.countryName,
        score: country.score,
        rationale: country.rationale,
      });
    } else {
      setTooltipPosition({ x: event.clientX, y: event.clientY });
      setTooltipContent({
        name: countryName,
        score: 0,
        rationale: 'No data available',
      });
    }
  };

  const handleCountryLeave = () => {
    setTooltipContent(null);
  };

  const getColor = (geo: { id: string }) => {
    const countryCode = geo.id;
    if (sentimentData && sentimentData.countries[countryCode]) {
      return getCountryColor(sentimentData.countries[countryCode].score);
    }
    return getDefaultColor();
  };

  return (
    <div className="relative w-full h-full">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{
          scale: 147,
        }}
        className="w-full h-full"
      >
        <ZoomableGroup
          center={[0, 20]}
          minZoom={1}
          maxZoom={8}
        >
          <Geographies geography={geoUrl}>
            {({ geographies }: { geographies: any[] }) =>
              geographies.map((geo: any) => (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  fill={getColor(geo)}
                  stroke="#fff"
                  strokeWidth={0.5}
                  onMouseEnter={(event: React.MouseEvent) => handleCountryHover(geo, event)}
                  onMouseLeave={handleCountryLeave}
                  style={{
                    default: { outline: 'none' },
                    hover: {
                      outline: 'none',
                      fill: getColor(geo),
                      opacity: 0.8,
                      cursor: 'pointer',
                    },
                    pressed: { outline: 'none' },
                  }}
                />
              ))
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>

      {/* Cyberpunk Tooltip */}
      {tooltipContent && (
        <div
          className="fixed z-50 backdrop-blur-md bg-slate-900/95 border border-cyan-500/50 
                     rounded-lg shadow-xl shadow-cyan-500/20 p-4 max-w-xs pointer-events-none"
          style={{
            left: `${tooltipPosition.x + 15}px`,
            top: `${tooltipPosition.y + 15}px`,
          }}
        >
          <div className="font-bold text-cyan-400 mb-2 text-lg">{tooltipContent.name}</div>
          <div className="text-sm text-slate-300 mb-2 flex items-center gap-2">
            <span>Score:</span>
            <span className={`font-bold ${
              tooltipContent.score > 0 ? 'text-green-400' : 
              tooltipContent.score < 0 ? 'text-red-400' : 
              'text-slate-400'
            }`}>
              {tooltipContent.score > 0 ? '+' : ''}{tooltipContent.score}
            </span>
          </div>
          <div className="text-xs text-slate-400 leading-relaxed border-t border-slate-700 pt-2">
            {tooltipContent.rationale}
          </div>
        </div>
      )}
    </div>
  );
}
