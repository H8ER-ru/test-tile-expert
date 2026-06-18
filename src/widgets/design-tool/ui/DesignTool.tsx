import DesignGrid from './DesignGrid';
import DesignPalette from './DesignPalette';

export default function DesignTool() {
  return (
    <div className="border-2 border-border rounded bg-cream p-3 flex flex-col gap-3">
      <h2
        className="text-sm font-bold tracking-widest uppercase text-brown-dark border-b-2 border-gold pb-1"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Visualize Your Order
      </h2>
      <p className="text-[10px] text-brown italic text-center">
        Drag and drop tiles here to create patterns.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start justify-center">
        <DesignGrid />
        <DesignPalette />
      </div>
    </div>
  );
}
