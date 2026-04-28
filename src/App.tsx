/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useRef } from 'react';
import '@google/model-viewer';
import { RotateCcw, Rotate3d, History, Fingerprint } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'interpretation' | 'material'>('interpretation');
  const modelRef = useRef<any>(null);

  const handleRotate = () => {
    if (modelRef.current) {
      // Rotates the model to a new angle
      modelRef.current.cameraOrbit = "45deg 75deg 105%";
    }
  };

  const handleReset = () => {
    if (modelRef.current) {
      modelRef.current.cameraOrbit = "0deg 75deg 105%";
      modelRef.current.cameraTarget = "auto auto auto";
    }
  };

  return (
    <div className="min-h-screen flex flex-col box-border bg-[radial-gradient(circle_at_30%_30%,_#1a1a1a_0%,_#0a0a0a_100%)] font-sans text-[#e0e0e0]">
      {/* Header */}
      <header className="mb-6 shrink-0">
        <div className="max-w-7xl mx-auto px-8 pt-8 flex flex-col md:flex-row items-baseline justify-between gap-4">
          <div>
            <h2 className="text-[#888] font-sans text-sm tracking-[2px] uppercase mb-2">Exhibition Gallery</h2>
            <h1 className="text-[32px] font-serif text-gold-500 tracking-[1px] mb-2">Explore the Artifact in 3D</h1>
          </div>
          <p className="text-[#bbb] max-w-md text-sm leading-[1.6]">
            Interact with this high-fidelity scan of a Ptolemaic artifact. Use the controls below or drag to inspect the surface details.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-8 pb-8 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-6 min-h-0">
        
        {/* 3D Viewer Section */}
        <section className="relative rounded-[24px] bg-[linear-gradient(135deg,_#111_0%,_#1a1a1a_100%)] border border-white/10 overflow-hidden flex flex-col min-h-[500px]">
          <div className="flex-grow flex items-center justify-center relative group w-full h-full">
            
            {/* Fallback Message */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 z-0">
              <div className="w-16 h-16 border-[1px] border-white/10 border-t-gold-500 rounded-full animate-spin mb-4" />
              <p className="text-[#444] text-base">
                Loading 3D model...<br/>
                <span className="text-[11px] text-[#555] mt-2 block absolute bottom-8 left-0 right-0">
                  If the 3D model does not load, please check that the GLTF file is placed in the correct public/models folder.
                </span>
              </p>
            </div>

            {/* 
              model-viewer Component
              INSTRUCTIONS: 
              To use your own 3D model, place your .glb or .gltf file in the `/public/models/` directory.
              Then change the `src` attribute below to match your filename.
              Example: src="/models/my-custom-artifact.glb"
            */}
            <model-viewer
              ref={modelRef}
              src="/models/Egyptian.glb" // CHANGE THIS LINE to your file path
              alt="3D model of an Egyptian artifact"
              camera-controls
              auto-rotate
              ar
              shadow-intensity="1"
              exposure="1"
              camera-orbit="0deg 75deg 105%"
              style={{ width: "100%", height: "100%", minHeight: "500px", zIndex: 1 }}
              className="bg-transparent"
            >
              <button
                className="absolute z-10 w-6 h-6 bg-[rgba(197,160,89,0.3)] border border-gold-500 text-gold-500 text-[10px] flex items-center justify-center rounded-full cursor-pointer transition-transform hover:scale-110 group/hotspot"
                slot="hotspot-base"
                data-position="0 0.5 0"
                data-normal="0 1 0"
              >
                1
                <div className="absolute left-8 top-1/2 -translate-y-1/2 w-48 p-3 bg-black/60 backdrop-blur-[10px] border border-white/10 rounded-lg text-xs text-[#bbb] opacity-0 invisible group-hover/hotspot:opacity-100 group-hover/hotspot:visible transition-all pointer-events-none text-left leading-[1.6]">
                  <strong className="text-gold-500 block mb-1 font-serif text-[14px]">Base Platform</strong>
                  Typical styling for Ptolemaic-era canopic jars features slightly curved bases.
                </div>
              </button>
            </model-viewer>

            {/* Viewer Controls */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3 bg-black/60 backdrop-blur-[10px] border border-white/10 rounded-full px-4 py-2 shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button 
                onClick={handleRotate}
                className="flex items-center gap-2 text-[12px] uppercase tracking-[1px] text-white hover:text-gold-500 transition-colors px-4 py-2 rounded-full border border-transparent hover:border-white/10"
                aria-label="Rotate Artifact"
              >
                <Rotate3d className="w-4 h-4" />
                Rotate Artifact
              </button>
              <button 
                onClick={handleReset}
                className="flex items-center gap-2 text-[12px] uppercase tracking-[1px] text-white hover:text-gold-500 transition-colors px-4 py-2 rounded-full border border-transparent hover:border-white/10"
                aria-label="Reset View"
              >
                <RotateCcw className="w-4 h-4" />
                Reset View
              </button>
            </div>
          </div>
        </section>

        {/* Info Panel Section */}
        <section className="w-full flex flex-col bg-white/5 border border-white/10 rounded-[24px] p-6 backdrop-blur-[20px]">
          <div className="space-y-6 flex-1 flex flex-col">
            
            {/* Artifact Identification */}
            <div className="pb-2">
              <h2 className="text-[18px] font-serif text-gold-500 mb-4 border-b border-white/10 pb-2">
                Canopic Jar of Hori
              </h2>
              <div className="flex justify-between items-center mt-4">
                <span className="text-[10px] uppercase tracking-widest text-[#888]">Catalog No.</span>
                <span className="text-[11px] font-sans text-gold-500 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
                  EA 24-091
                </span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-[10px] uppercase tracking-widest text-[#888]">Date</span>
                <span className="text-[11px] font-sans text-[#bbb]">18th Dynasty</span>
              </div>
              <div className="flex justify-between items-center mt-2">
                <span className="text-[10px] uppercase tracking-widest text-[#888]">Findspot</span>
                <span className="text-[11px] font-sans text-[#bbb]">Thebes, Egypt</span>
              </div>
            </div>

            {/* Tab Navigation */}
            <div className="flex gap-2">
              <button
                onClick={() => setActiveTab('interpretation')}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 text-[12px] uppercase tracking-[1px] rounded-full transition-all border ${
                  activeTab === 'interpretation' 
                    ? 'border-gold-500 text-gold-500 bg-transparent' 
                    : 'border-white/10 text-white bg-transparent hover:bg-white/5'
                }`}
              >
                <History className="w-4 h-4" />
                Interpretation
              </button>
              <button
                onClick={() => setActiveTab('material')}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2 text-[12px] uppercase tracking-[1px] rounded-full transition-all border ${
                  activeTab === 'material' 
                    ? 'border-gold-500 text-gold-500 bg-transparent' 
                    : 'border-white/10 text-white bg-transparent hover:bg-white/5'
                }`}
              >
                <Fingerprint className="w-4 h-4" />
                Material Details
              </button>
            </div>

            {/* Tab Content */}
            <div className="text-[14px] leading-[1.6] text-[#bbb] flex-1">
              {activeTab === 'interpretation' ? (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 flex flex-col gap-4 mt-6">
                  <p>
                    This canopic jar, crafted with a human-headed lid representing Imsety, was an essential part of the mummification process. It originally housed the liver of the deceased, Hori. Imsety was one of the Four Sons of Horus, tasked with protecting specific organs for the afterlife.
                  </p>
                  <p>
                    The inscription running down the front offers a protective spell invoking the goddess Isis. Note the subtle traces of pigment still visible in the deepest carved hieroglyphs.
                  </p>
                </div>
              ) : (
                <div className="animate-in fade-in slide-in-from-bottom-2 duration-500 flex flex-col gap-4 mt-6">
                  <p>
                    Carved from a single block of highly polished Egyptian alabaster (calcite). The lid shows varying striations that run parallel to the base, typical of quarried stone from the Hatnub region.
                  </p>
                  <ul className="mt-2 space-y-3 pt-4 border-t border-white/10">
                    <li className="flex justify-between text-[11px] uppercase tracking-widest border-b border-white/5 pb-2">
                      <span className="text-[#888]">Medium</span>
                      <span className="text-[#bbb] font-sans">Alabaster (Calcite)</span>
                    </li>
                    <li className="flex justify-between text-[11px] uppercase tracking-widest border-b border-white/5 pb-2">
                      <span className="text-[#888]">Dimensions</span>
                      <span className="text-[#bbb] font-sans">H: 38.5 cm, W: 16 cm</span>
                    </li>
                    <li className="flex justify-between text-[11px] uppercase tracking-widest border-b border-white/5 pb-2">
                      <span className="text-[#888]">Condition</span>
                      <span className="text-[#bbb] font-sans">Intact, minor chipping</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}
