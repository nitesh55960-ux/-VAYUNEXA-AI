// ============================================================
// src/components/IAQ/IAQCenter.tsx
// Indoor Air Quality (IAQ), Room CADR Calculator, and Low-Cost DIY Hack Center
// ============================================================

import { memo, useState, useMemo, useCallback } from 'react';
import { useAppContext } from '@/context/AppContext';
import {
  calculateRoomVolume,
  calculateRequiredCADR,
  estimatePurificationTime,
} from '@/lib/aqiCompute';
import { WindowSchedule } from './WindowSchedule';
import { DIYHackGrid } from './DIYHackGrid';

export const IAQCenter = memo(function IAQCenter() {
  const { rooms, updateRoom, selectedZone } = useAppContext();
  const [selectedRoomId, setSelectedRoomId] = useState<string>(rooms[0].roomId);

  const activeRoom = useMemo(() => {
    return rooms.find((r) => r.roomId === selectedRoomId) || rooms[0];
  }, [rooms, selectedRoomId]);

  const roomVolumeM3 = useMemo(() => {
    return calculateRoomVolume(activeRoom.areaSqMeters, activeRoom.ceilingHeightMeters);
  }, [activeRoom.areaSqMeters, activeRoom.ceilingHeightMeters]);

  const requiredCadrM3H = useMemo(() => {
    return calculateRequiredCADR(roomVolumeM3, 4);
  }, [roomVolumeM3]);

  const effectiveAch = useMemo(() => {
    if (activeRoom.purifierCadrM3H <= 0) return 0.3;
    return Math.round((activeRoom.purifierCadrM3H / roomVolumeM3) * 10) / 10;
  }, [activeRoom.purifierCadrM3H, roomVolumeM3]);

  const purificationTimeMins = useMemo(() => {
    if (activeRoom.purifierCadrM3H <= 0) return 999;
    return estimatePurificationTime(roomVolumeM3, activeRoom.purifierCadrM3H, 0.8);
  }, [roomVolumeM3, activeRoom.purifierCadrM3H]);

  const cadrDeficit = useMemo(() => {
    return Math.max(0, requiredCadrM3H - activeRoom.purifierCadrM3H);
  }, [requiredCadrM3H, activeRoom.purifierCadrM3H]);

  const handleAreaChange = useCallback(
    (area: number) => {
      updateRoom(activeRoom.roomId, { areaSqMeters: Math.max(4, area) });
    },
    [activeRoom.roomId, updateRoom]
  );

  const handleCadrChange = useCallback(
    (cadr: number) => {
      updateRoom(activeRoom.roomId, {
        purifierCadrM3H: Math.max(0, cadr),
        hasAirPurifier: cadr > 0,
      });
    },
    [activeRoom.roomId, updateRoom]
  );

  return (
    <section aria-label="Indoor Air Quality and Low-Cost Hack Center" className="flex flex-col gap-6 fade-in">
      <div className="vayunexa-card p-6 flex flex-col gap-5">
        <div>
          <h2 className="text-xl font-black text-[#123B32]">
            Room CADR & Indoor Air Quality (IAQ) Calculator
          </h2>
          <p className="text-xs text-slate-600 mt-1">
            Calculate Clean Air Delivery Rate (CADR) requirements, air changes per hour (ACH), and purification duration.
          </p>
        </div>

        {/* Room Tab Selection */}
        <div className="flex flex-wrap gap-2">
          {rooms.map((room) => {
            const isSelected = room.roomId === selectedRoomId;
            return (
              <button
                key={room.roomId}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedRoomId(room.roomId)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all focus:outline-none focus:ring-2 focus:ring-emerald-600 ${
                  isSelected
                    ? 'bg-[#123B32] text-white shadow-sm'
                    : 'bg-[#F7FAF8] text-[#123B32] border border-[#123B32]/15 hover:bg-emerald-50'
                }`}
              >
                {room.roomName}
              </button>
            );
          })}
        </div>

        {/* Room Parameters & Live Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-5 bg-[#F7FAF8] border border-[#123B32]/10 rounded-2xl p-4 flex flex-col gap-4">
            <div>
              <div className="flex justify-between text-xs font-semibold text-[#123B32]">
                <label htmlFor="room-area-range">Floor Area:</label>
                <span className="text-emerald-700 font-bold">{activeRoom.areaSqMeters} m²</span>
              </div>
              <input
                id="room-area-range"
                type="range"
                min="6"
                max="80"
                step="1"
                value={activeRoom.areaSqMeters}
                onChange={(e) => handleAreaChange(parseFloat(e.target.value))}
                className="w-full mt-2 accent-emerald-600 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs font-semibold text-[#123B32]">
                <label htmlFor="room-cadr-range">Purifier Clean Air Delivery Rate (CADR):</label>
                <span className="text-emerald-700 font-bold">{activeRoom.purifierCadrM3H} m³/h</span>
              </div>
              <input
                id="room-cadr-range"
                type="range"
                min="0"
                max="600"
                step="20"
                value={activeRoom.purifierCadrM3H}
                onChange={(e) => handleCadrChange(parseFloat(e.target.value))}
                className="w-full mt-2 accent-emerald-600 cursor-pointer"
              />
            </div>
          </div>

          {/* Diagnostic Metrics Display */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="bg-[#F7FAF8] border border-[#123B32]/10 rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Target CADR (4 ACH)
              </span>
              <div className="text-2xl font-black text-[#123B32] mt-2">
                {requiredCadrM3H} <span className="text-xs font-normal text-slate-500">m³/h</span>
              </div>
              <p className="text-[11px] text-slate-600 mt-2">
                Volume: {roomVolumeM3} m³ ({activeRoom.ceilingHeightMeters}m ceiling).
              </p>
            </div>

            <div className="bg-[#F7FAF8] border border-[#123B32]/10 rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Effective Air Changes
              </span>
              <div className="text-2xl font-black text-emerald-700 mt-2">
                {effectiveAch} <span className="text-xs font-normal text-slate-500">ACH</span>
              </div>
              <p className="text-[11px] text-slate-600 mt-2">
                {effectiveAch >= 4
                  ? 'Meets hospital-grade clean room target.'
                  : 'Sub-optimal air recycling rate.'}
              </p>
            </div>

            <div className="bg-[#F7FAF8] border border-[#123B32]/10 rounded-2xl p-4 flex flex-col justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">
                80% Clean Time
              </span>
              <div className="text-2xl font-black text-sky-700 mt-2">
                {purificationTimeMins > 120 ? 'No Purifier' : `${purificationTimeMins} mins`}
              </div>
              <p className="text-[11px] text-slate-600 mt-2">
                Time required to filter out airborne ambient particles.
              </p>
            </div>
          </div>
        </div>

        {cadrDeficit > 0 && (
          <div className="bg-amber-50 border border-amber-300 rounded-2xl p-4 flex items-center gap-3 text-xs text-amber-950">
            <span className="font-bold text-[#F59E0B]" aria-hidden="true">!</span>
            <div>
              <strong>CADR Deficit Detected:</strong> Your current setup is short by{' '}
              <strong>{cadrDeficit} m³/h</strong>. Build a low-cost DIY Corsi-Rosenthal Box to achieve full 4 ACH protection.
            </div>
          </div>
        )}
      </div>

      <WindowSchedule currentAqi={selectedZone.aqi} />
      <DIYHackGrid />
    </section>
  );
});
