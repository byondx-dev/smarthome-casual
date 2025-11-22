import { useState } from 'react';
import { Camera, Lightbulb, Thermometer, Blinds, Zap, Wifi, Shield, Lock, X, Wind, Sun } from 'lucide-react';

interface HotspotData {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  position: { x: number; y: number };
  category: string;
}

const hotspots: HotspotData[] = [
  {
    id: 'camera-entrance',
    title: 'Eingangskamera',
    description: 'HD-Überwachungskamera am Eingang mit Gesichtserkennung und Gegensprechanlage.',
    icon: Camera,
    position: { x: 28, y: 52 },
    category: 'security',
  },
  {
    id: 'camera-roof',
    title: '360° Dachkamera',
    description: '360°-Panorama-Überwachung mit Nachtsicht für komplette Grundstücksüberwachung.',
    icon: Camera,
    position: { x: 52, y: 18 },
    category: 'security',
  },
  {
    id: 'door-lock',
    title: 'Smart Lock Haustür',
    description: 'Intelligente Türschlösser mit Fingerabdruck, PIN-Code, Gesichtserkennung oder App-Steuerung.',
    icon: Lock,
    position: { x: 32, y: 63 },
    category: 'security',
  },
  {
    id: 'window-sensor',
    title: 'Fenster-Sensoren',
    description: 'Smarte Fenstersensoren erkennen Öffnung und Einbruchversuche.',
    icon: Shield,
    position: { x: 55, y: 42 },
    category: 'security',
  },
  {
    id: 'living-light',
    title: 'Wohnzimmer-Beleuchtung',
    description: 'Smarte LED-Beleuchtung mit Farbwechsel, Dimmfunktion und Szenensteuerung.',
    icon: Lightbulb,
    position: { x: 45, y: 55 },
    category: 'lighting',
  },
  {
    id: 'outdoor-light',
    title: 'Gartenbeleuchtung',
    description: 'Automatische Außenbeleuchtung mit Bewegungssensoren und Dämmerungssteuerung.',
    icon: Lightbulb,
    position: { x: 15, y: 75 },
    category: 'lighting',
  },
  {
    id: 'climate',
    title: 'Smarte Klimasteuerung',
    description: 'Intelligente Heizungs- und Klimaanlagensteuerung für optimalen Komfort und bis zu 30% Energieersparnis.',
    icon: Thermometer,
    position: { x: 62, y: 55 },
    category: 'climate',
  },
  {
    id: 'blinds-control',
    title: 'Automatische Rollläden',
    description: 'Rollladen- und Jalousiensteuerung nach Tageszeit, Temperatur oder manuell per App.',
    icon: Blinds,
    position: { x: 48, y: 38 },
    category: 'blinds',
  },
  {
    id: 'solar',
    title: 'Solar & Energiemanagement',
    description: 'KI-basiertes Energiemanagement mit Solarpanel-Integration zur Maximierung der Eigennutzung.',
    icon: Sun,
    position: { x: 60, y: 25 },
    category: 'energy',
  },
  {
    id: 'hvac',
    title: 'Smarte Lüftung',
    description: 'Automatische Belüftungssteuerung für optimale Luftqualität und Energieeffizienz.',
    icon: Wind,
    position: { x: 70, y: 48 },
    category: 'climate',
  },
  {
    id: 'hub',
    title: 'Smart-Home Zentrale',
    description: 'Zentrale Steuerung aller Geräte über Touch-Panel, App oder Sprachbefehle.',
    icon: Wifi,
    position: { x: 38, y: 48 },
    category: 'control',
  },
  {
    id: 'energy-meter',
    title: 'Intelligenter Stromzähler',
    description: 'Echtzeit-Energiemonitoring mit detaillierter Verbrauchsanalyse pro Gerät.',
    icon: Zap,
    position: { x: 75, y: 65 },
    category: 'energy',
  },
];

export function InteractiveHouse() {
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotData | null>(null);
  const [hoveredHotspot, setHoveredHotspot] = useState<string | null>(null);

  return (
    <section className="py-24 px-6 bg-gradient-to-b from-white to-[var(--color-soft-ivory)] overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="mb-4 text-[var(--color-graphite)]">Unsere Leistungen</h2>
          <p className="max-w-2xl mx-auto">
            Entdecken Sie interaktiv, wie wir Ihr Zuhause intelligent machen. Klicken Sie auf die Symbole am Haus.
          </p>
        </div>

        <div className="relative">
          {/* Isometric House Container */}
          <div className="relative w-full max-w-5xl mx-auto aspect-[3/2]">
            {/* House SVG - Improved Isometric View */}
            <svg
              viewBox="0 0 1000 700"
              className="w-full h-full"
              style={{ filter: 'drop-shadow(0 25px 50px rgba(0,0,0,0.15))' }}
            >
              <defs>
                {/* Gradients for realistic look */}
                <linearGradient id="wallGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" style={{ stopColor: '#FFFFFF', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#F8F8F6', stopOpacity: 1 }} />
                </linearGradient>
                <linearGradient id="roofGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#E5D4B8', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#DCC7A1', stopOpacity: 1 }} />
                </linearGradient>
                <linearGradient id="windowGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#E8F2FF', stopOpacity: 0.8 }} />
                  <stop offset="100%" style={{ stopColor: '#D5E4FF', stopOpacity: 0.9 }} />
                </linearGradient>
                <linearGradient id="doorGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" style={{ stopColor: '#F0EDE6', stopOpacity: 1 }} />
                  <stop offset="100%" style={{ stopColor: '#E5E1D8', stopOpacity: 1 }} />
                </linearGradient>
              </defs>

              {/* Ground Shadow */}
              <ellipse
                cx="500"
                cy="650"
                rx="380"
                ry="45"
                fill="#1A1A1A"
                opacity="0.08"
              />

              {/* Garden/Ground - Left */}
              <ellipse
                cx="250"
                cy="580"
                rx="150"
                ry="80"
                fill="var(--color-soft-blue)"
                opacity="0.15"
              />

              {/* Garden/Ground - Right */}
              <ellipse
                cx="750"
                cy="520"
                rx="120"
                ry="70"
                fill="var(--color-soft-blue)"
                opacity="0.15"
              />

              {/* === HOUSE STRUCTURE === */}
              
              {/* Left Wall */}
              <path
                d="M 250 400 L 250 600 L 380 660 L 380 460 Z"
                fill="url(#wallGradient)"
                stroke="var(--color-soft-silver)"
                strokeWidth="2.5"
              />

              {/* Front Wall */}
              <path
                d="M 380 460 L 380 660 L 700 540 L 700 340 Z"
                fill="#FFFFFF"
                stroke="var(--color-soft-silver)"
                strokeWidth="2.5"
              />

              {/* Right Wall (partial visible) */}
              <path
                d="M 700 340 L 700 540 L 750 515 L 750 315 Z"
                fill="#F8F8F6"
                stroke="var(--color-soft-silver)"
                strokeWidth="2.5"
              />

              {/* === ROOF === */}
              
              {/* Roof Left Side */}
              <path
                d="M 230 300 L 365 360 L 365 390 L 230 330 Z"
                fill="url(#roofGradient)"
                stroke="var(--color-soft-silver)"
                strokeWidth="2"
              />

              {/* Roof Front Main */}
              <path
                d="M 365 360 L 720 240 L 720 270 L 365 390 Z"
                fill="#DCC7A1"
                stroke="var(--color-soft-silver)"
                strokeWidth="2"
              />

              {/* Roof Right Edge */}
              <path
                d="M 720 240 L 770 215 L 770 245 L 720 270 Z"
                fill="#C9B68F"
                stroke="var(--color-soft-silver)"
                strokeWidth="2"
              />

              {/* Roof Top Peak - Left */}
              <path
                d="M 230 300 L 365 360 L 720 240 L 585 180 Z"
                fill="#E5D4B8"
                stroke="var(--color-soft-silver)"
                strokeWidth="2"
              />

              {/* Roof Top Peak - Right */}
              <path
                d="M 720 240 L 770 215 L 635 155 L 585 180 Z"
                fill="#DCC7A1"
                stroke="var(--color-soft-silver)"
                strokeWidth="2"
              />

              {/* === CHIMNEY === */}
              <path
                d="M 600 200 L 600 150 L 640 130 L 640 180 Z"
                fill="#C9B68F"
                stroke="var(--color-soft-silver)"
                strokeWidth="1.5"
              />
              <path
                d="M 600 150 L 640 130 L 680 150 L 640 170 Z"
                fill="#DCC7A1"
                stroke="var(--color-soft-silver)"
                strokeWidth="1.5"
              />
              <path
                d="M 640 130 L 680 150 L 680 200 L 640 180 Z"
                fill="#B8A67D"
                stroke="var(--color-soft-silver)"
                strokeWidth="1.5"
              />

              {/* === SOLAR PANELS ON ROOF === */}
              <g opacity="0.9">
                <rect
                  x="550"
                  y="220"
                  width="90"
                  height="60"
                  fill="#2C3E50"
                  stroke="var(--color-soft-silver)"
                  strokeWidth="1.5"
                  transform="skewY(-20)"
                />
                <line x1="595" y1="220" x2="595" y2="265" stroke="#34495E" strokeWidth="1" />
                <line x1="550" y1="240" x2="640" y2="240" stroke="#34495E" strokeWidth="1" />
                <line x1="550" y1="260" x2="640" y2="260" stroke="#34495E" strokeWidth="1" />
              </g>

              {/* === DOOR === */}
              <path
                d="M 290 540 L 350 565 L 350 640 L 290 615 Z"
                fill="url(#doorGradient)"
                stroke="var(--color-soft-silver)"
                strokeWidth="2"
              />
              {/* Door Handle */}
              <circle cx="330" cy="600" r="5" fill="var(--color-champagne-gold)" />
              {/* Door Window */}
              <rect
                x="305"
                y="555"
                width="25"
                height="35"
                fill="url(#windowGradient)"
                stroke="var(--color-soft-silver)"
                strokeWidth="1"
              />
              {/* Door Camera (security) */}
              <circle cx="295" cy="555" r="6" fill="#1A1A1A" opacity="0.7" />
              <circle cx="295" cy="555" r="3" fill="var(--color-soft-blue)" opacity="0.8" />

              {/* === WINDOWS === */}
              
              {/* Large Window - Living Room */}
              <g>
                <path
                  d="M 430 450 L 530 410 L 530 510 L 430 550 Z"
                  fill="url(#windowGradient)"
                  stroke="var(--color-soft-silver)"
                  strokeWidth="2"
                />
                <line x1="480" y1="430" x2="480" y2="530" stroke="var(--color-soft-silver)" strokeWidth="2" />
                <line x1="430" y1="480" x2="530" y2="440" stroke="var(--color-soft-silver)" strokeWidth="2" />
              </g>

              {/* Window 2 */}
              <g>
                <path
                  d="M 570 390 L 640 360 L 640 440 L 570 470 Z"
                  fill="url(#windowGradient)"
                  stroke="var(--color-soft-silver)"
                  strokeWidth="2"
                />
                <line x1="605" y1="375" x2="605" y2="455" stroke="var(--color-soft-silver)" strokeWidth="2" />
                <line x1="570" y1="415" x2="640" y2="385" stroke="var(--color-soft-silver)" strokeWidth="2" />
              </g>

              {/* Small Upper Window */}
              <g>
                <path
                  d="M 480 370 L 530 350 L 530 400 L 480 420 Z"
                  fill="url(#windowGradient)"
                  stroke="var(--color-soft-silver)"
                  strokeWidth="1.5"
                />
                <line x1="505" y1="360" x2="505" y2="410" stroke="var(--color-soft-silver)" strokeWidth="1.5" />
              </g>

              {/* Left Side Window */}
              <rect
                x="280"
                y="480"
                width="60"
                height="70"
                fill="url(#windowGradient)"
                stroke="var(--color-soft-silver)"
                strokeWidth="2"
              />
              <line x1="310" y1="480" x2="310" y2="550" stroke="var(--color-soft-silver)" strokeWidth="2" />
              <line x1="280" y1="515" x2="340" y2="515" stroke="var(--color-soft-silver)" strokeWidth="2" />

              {/* === DECORATIVE ELEMENTS === */}
              
              {/* Outdoor Lamp - Left */}
              <g>
                <line x1="260" y1="530" x2="260" y2="560" stroke="var(--color-medium-gray)" strokeWidth="3" />
                <path
                  d="M 250 530 L 270 530 L 265 520 L 255 520 Z"
                  fill="var(--color-champagne-gold)"
                  opacity="0.7"
                />
                <circle cx="260" cy="525" r="4" fill="#FFF9E6" opacity="0.8" />
              </g>

              {/* Outdoor Lamp - Right */}
              <g>
                <line x1="140" y1="610" x2="140" y2="640" stroke="var(--color-medium-gray)" strokeWidth="3" />
                <path
                  d="M 130 610 L 150 610 L 145 600 L 135 600 Z"
                  fill="var(--color-champagne-gold)"
                  opacity="0.7"
                />
                <circle cx="140" cy="605" r="4" fill="#FFF9E6" opacity="0.8" />
              </g>

              {/* Climate Control Unit (AC Unit on wall) */}
              <rect
                x="660"
                y="460"
                width="45"
                height="30"
                rx="3"
                fill="#E5E1D8"
                stroke="var(--color-soft-silver)"
                strokeWidth="1.5"
              />
              <line x1="665" y1="470" x2="700" y2="470" stroke="var(--color-soft-silver)" strokeWidth="1" />
              <line x1="665" y1="480" x2="700" y2="480" stroke="var(--color-soft-silver)" strokeWidth="1" />

              {/* Energy Meter Box */}
              <rect
                x="710"
                y="520"
                width="35"
                height="40"
                rx="2"
                fill="#F8F8F6"
                stroke="var(--color-champagne-gold)"
                strokeWidth="2"
              />
              <circle cx="727" cy="535" r="8" fill="var(--color-soft-blue)" opacity="0.6" />
              <line x1="715" y1="550" x2="740" y2="550" stroke="var(--color-champagne-gold)" strokeWidth="1.5" />

              {/* Tree */}
              <ellipse cx="180" cy="600" rx="50" ry="55" fill="#C8E6C9" opacity="0.5" />
              <ellipse cx="170" cy="590" rx="40" ry="45" fill="#A5D6A7" opacity="0.6" />
              <rect x="175" y="630" width="10" height="40" fill="#8D6E63" />

              {/* Bush */}
              <ellipse cx="730" cy="580" rx="35" ry="30" fill="#C8E6C9" opacity="0.5" />
              
              {/* Smart Home Control Panel on Wall */}
              <rect
                x="400"
                y="490"
                width="40"
                height="50"
                rx="4"
                fill="#1A1A1A"
                opacity="0.8"
                stroke="var(--color-soft-silver)"
                strokeWidth="1.5"
              />
              <rect x="405" y="495" width="30" height="40" rx="2" fill="var(--color-soft-blue)" opacity="0.3" />
              <circle cx="420" cy="520" r="3" fill="var(--color-champagne-gold)" />
            </svg>

            {/* Interactive Hotspots */}
            {hotspots.map((hotspot) => {
              const Icon = hotspot.icon;
              const isHovered = hoveredHotspot === hotspot.id;
              const isSelected = selectedHotspot?.id === hotspot.id;

              return (
                <button
                  key={hotspot.id}
                  className="absolute group"
                  style={{
                    left: `${hotspot.position.x}%`,
                    top: `${hotspot.position.y}%`,
                    transform: 'translate(-50%, -50%)',
                  }}
                  onClick={() => setSelectedHotspot(hotspot)}
                  onMouseEnter={() => setHoveredHotspot(hotspot.id)}
                  onMouseLeave={() => setHoveredHotspot(null)}
                >
                  {/* Pulse Animation Ring */}
                  <div
                    className={`absolute inset-0 rounded-full transition-all duration-300 ${
                      isHovered || isSelected ? 'animate-ping opacity-20 bg-[var(--color-champagne-gold)]' : 'opacity-0'
                    }`}
                  />

                  {/* Hotspot Circle */}
                  <div
                    className={`relative w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isHovered || isSelected
                        ? 'bg-gradient-to-br from-[var(--color-champagne-gold)] to-[var(--color-soft-blue)] scale-125 shadow-xl'
                        : 'bg-white/95 backdrop-blur-sm shadow-lg'
                    }`}
                    style={{
                      border: `2px solid ${isHovered || isSelected ? 'transparent' : 'var(--color-soft-silver)'}`,
                    }}
                  >
                    <Icon
                      className={`w-5 h-5 transition-colors ${
                        isHovered || isSelected
                          ? 'text-white'
                          : 'text-[var(--color-graphite)]'
                      }`}
                      strokeWidth={2}
                    />
                  </div>

                  {/* Tooltip on Hover */}
                  {isHovered && !selectedHotspot && (
                    <div className="absolute top-full mt-3 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-[var(--color-graphite)] text-white px-4 py-2 rounded-lg text-sm shadow-xl z-10 animate-in fade-in slide-in-from-top-2 duration-200">
                      {hotspot.title}
                      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 border-[6px] border-transparent border-b-[var(--color-graphite)]" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Detail Panel */}
          {selectedHotspot && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-black/40 backdrop-blur-md animate-in fade-in duration-300">
              <div className="relative bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl border border-[var(--color-soft-silver)] animate-in zoom-in-95 duration-300">
                <button
                  onClick={() => setSelectedHotspot(null)}
                  className="absolute top-6 right-6 w-10 h-10 rounded-full bg-[var(--color-soft-ivory)] hover:bg-[var(--color-soft-silver)] transition-colors flex items-center justify-center"
                >
                  <X className="w-5 h-5 text-[var(--color-graphite)]" />
                </button>

                <div className="flex items-start gap-4 mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--color-champagne-gold)] to-[var(--color-soft-blue)] flex items-center justify-center shadow-lg flex-shrink-0">
                    <selectedHotspot.icon className="w-8 h-8 text-white" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-[var(--color-graphite)] mb-2">{selectedHotspot.title}</h3>
                    <span className="inline-block px-3 py-1 bg-[var(--color-soft-ivory)] rounded-full text-sm text-[var(--color-medium-gray)] capitalize">
                      {selectedHotspot.category}
                    </span>
                  </div>
                </div>

                <p className="mb-6">{selectedHotspot.description}</p>

                <div className="flex gap-3">
                  <button
                    onClick={() => setSelectedHotspot(null)}
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[var(--color-champagne-gold)] to-[var(--color-soft-blue)] text-[var(--color-graphite)] rounded-xl hover:shadow-lg transition-all"
                  >
                    Mehr erfahren
                  </button>
                  <button
                    onClick={() => setSelectedHotspot(null)}
                    className="px-6 py-3 bg-[var(--color-soft-ivory)] text-[var(--color-graphite)] rounded-xl hover:bg-[var(--color-soft-silver)] transition-all"
                  >
                    Schließen
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Legend */}
        <div className="mt-16 flex flex-wrap justify-center gap-4">
          <div className="flex items-center gap-2 px-5 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-[var(--color-soft-silver)]/30 shadow-sm">
            <Shield className="w-4 h-4 text-[var(--color-champagne-gold)]" />
            <span className="text-sm text-[var(--color-medium-gray)]">Sicherheit</span>
          </div>
          <div className="flex items-center gap-2 px-5 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-[var(--color-soft-silver)]/30 shadow-sm">
            <Lightbulb className="w-4 h-4 text-[var(--color-soft-blue)]" />
            <span className="text-sm text-[var(--color-medium-gray)]">Beleuchtung</span>
          </div>
          <div className="flex items-center gap-2 px-5 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-[var(--color-soft-silver)]/30 shadow-sm">
            <Thermometer className="w-4 h-4 text-[var(--color-champagne-gold)]" />
            <span className="text-sm text-[var(--color-medium-gray)]">Klima</span>
          </div>
          <div className="flex items-center gap-2 px-5 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-[var(--color-soft-silver)]/30 shadow-sm">
            <Sun className="w-4 h-4 text-[var(--color-soft-blue)]" />
            <span className="text-sm text-[var(--color-medium-gray)]">Energie</span>
          </div>
          <div className="flex items-center gap-2 px-5 py-2 bg-white/60 backdrop-blur-sm rounded-full border border-[var(--color-soft-silver)]/30 shadow-sm">
            <Wifi className="w-4 h-4 text-[var(--color-champagne-gold)]" />
            <span className="text-sm text-[var(--color-medium-gray)]">Steuerung</span>
          </div>
        </div>
      </div>
    </section>
  );
}