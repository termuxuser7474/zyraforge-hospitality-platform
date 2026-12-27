import Link from "next/link";
import { ROOMS } from "@/data/rooms";
import { formatINR, ROUTES } from "@/data/brand";

export function RoomComparison() {
  return (
    <div className="overflow-x-auto bg-cream border border-limestone-dark/70 rounded-[2px]">
      <table className="w-full min-w-[760px] text-left border-collapse">
        <thead>
          <tr className="bg-lagoon text-cream text-[11px] uppercase tracking-[0.16em]">
            <th className="py-4 px-5 font-medium">Room Category</th>
            <th className="py-4 px-4 font-medium">Size</th>
            <th className="py-4 px-4 font-medium">Occupancy</th>
            <th className="py-4 px-4 font-medium">View</th>
            <th className="py-4 px-4 font-medium">Sample Rate / Night</th>
            <th className="py-4 px-4 font-medium">Availability (Demo)</th>
            <th className="py-4 px-5 font-medium text-right">Action</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-limestone-dark/50 text-[14px]">
          {ROOMS.map((room) => (
            <tr key={room.slug} className="hover:bg-alabaster/70 transition-colors">
              <td className="py-4 px-5 font-serif text-xl text-lagoon-deep">
                <Link href={ROUTES.roomDetail(room.slug)} className="hover:text-brass-dark transition-colors">
                  {room.name}
                </Link>
              </td>
              <td className="py-4 px-4 text-driftwood">{room.sizeSqFt.toLocaleString()} sq ft</td>
              <td className="py-4 px-4 text-ink">{room.maxAdults}A · {room.maxChildren}C</td>
              <td className="py-4 px-4 text-driftwood">{room.view}</td>
              <td className="py-4 px-4 font-medium text-lagoon-deep">{formatINR(room.nightlyRate)}</td>
              <td className="py-4 px-4">
                <span className="inline-block text-[11px] uppercase tracking-[0.12em] px-2.5 py-1 bg-limestone text-canopy rounded-[2px] font-medium">
                  {room.availableUnitsSample} of {room.totalUnits} open
                </span>
              </td>
              <td className="py-4 px-5 text-right">
                <Link
                  href={`${ROUTES.booking}?room=${room.slug}`}
                  className="text-[11px] uppercase tracking-[0.18em] font-medium text-brass-dark hover:text-lagoon-deep transition-colors"
                >
                  Select
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

