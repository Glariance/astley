"use client";

import { useCallback, useRef, useState } from "react";
import type { Product, ProductDimensions } from "@/lib/catalog";
import { productGallery } from "@/lib/catalog";
import { DimensionDiagram } from "@/components/product/DimensionDiagram";
import { ChevronRight, Home, Maximize2, RotateCw, Ruler, ZoomIn, ZoomOut, X } from "lucide-react";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";

type ViewMode = "standard" | "angles" | "room";

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

export function ProductGallery({
  product,
  dimensions,
}: {
  product: Product;
  dimensions: ProductDimensions;
}) {
  const gallery = productGallery(product);
  const roomStart = Math.min(2, gallery.length - 1);
  const roomImages = gallery.slice(roomStart);
  const angleImages = gallery.slice(0, Math.max(2, roomStart));

  const [activeImage, setActiveImage] = useState(0);
  const [viewMode, setViewMode] = useState<ViewMode>("standard");
  const [showDimensions, setShowDimensions] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const dragRef = useRef({ active: false, startX: 0, startIndex: 0 });
  const panRef = useRef({ active: false, startX: 0, startY: 0, panX: 0, panY: 0 });

  const currentImages = viewMode === "room" ? roomImages : viewMode === "angles" ? angleImages : gallery;
  const currentSrc = currentImages[Math.min(activeImage, currentImages.length - 1)] ?? gallery[0];

  const clampZoom = (z: number) => Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, z));

  const handleWheel = useCallback((e: React.WheelEvent) => {
    e.preventDefault();
    setZoom((z) => clampZoom(z + (e.deltaY < 0 ? 0.15 : -0.15)));
  }, []);

  const onPointerDown = (e: React.PointerEvent) => {
    if (viewMode === "angles" && zoom <= 1) {
      dragRef.current = { active: true, startX: e.clientX, startIndex: activeImage };
    } else if (zoom > 1) {
      panRef.current = { active: true, startX: e.clientX, startY: e.clientY, panX: pan.x, panY: pan.y };
    }
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    if (dragRef.current.active && viewMode === "angles" && zoom <= 1) {
      const delta = e.clientX - dragRef.current.startX;
      const steps = Math.round(-delta / 60);
      const next = (dragRef.current.startIndex + steps + angleImages.length) % angleImages.length;
      setActiveImage(next);
    } else if (panRef.current.active && zoom > 1) {
      setPan({
        x: panRef.current.panX + (e.clientX - panRef.current.startX),
        y: panRef.current.panY + (e.clientY - panRef.current.startY),
      });
    }
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
    panRef.current.active = false;
  };

  const switchMode = (mode: ViewMode) => {
    setViewMode(mode);
    setActiveImage(0);
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setShowDimensions(false);
  };

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const modes: { id: ViewMode; label: string; icon: typeof RotateCw }[] = [
    { id: "standard", label: "Gallery", icon: Maximize2 },
    { id: "angles", label: "Views", icon: RotateCw },
    { id: "room", label: "In room", icon: Home },
  ];

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        {modes.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            type="button"
            onClick={() => switchMode(id)}
            className={`flex items-center gap-1.5 px-3 py-2 text-[10px] uppercase tracking-[0.18em] border transition-colors min-h-11 ${
              viewMode === id
                ? "border-primary bg-primary/5 text-primary"
                : "border-border text-muted-foreground hover:border-primary/40"
            }`}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => setShowDimensions((v) => !v)}
          className={`flex items-center gap-1.5 px-3 py-2 text-[10px] uppercase tracking-[0.18em] border transition-colors min-h-11 ml-auto ${
            showDimensions
              ? "border-primary bg-primary/5 text-primary"
              : "border-border text-muted-foreground hover:border-primary/40"
          }`}
        >
          <Ruler className="h-3.5 w-3.5" />
          Dimensions
        </button>
      </div>

      <div
        className="relative w-full aspect-square bg-cream overflow-hidden touch-none select-none"
        onWheel={handleWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <img
          src={currentSrc}
          alt={product.name}
          className="h-full w-full object-cover transition-transform duration-150"
          style={{
            transform: `scale(${zoom}) translate(${pan.x / zoom}px, ${pan.y / zoom}px)`,
            cursor: viewMode === "angles" && zoom <= 1 ? "ew-resize" : zoom > 1 ? "grab" : "zoom-in",
          }}
          draggable={false}
          onClick={() => zoom <= 1 && openLightbox(activeImage)}
        />

        {showDimensions && (
          <div className="absolute inset-0 flex items-end justify-center pb-6 bg-ink/25 text-background">
            <div className="w-44 p-4 bg-ink/75 backdrop-blur-sm rounded-sm">
              <DimensionDiagram dimensions={dimensions} />
            </div>
          </div>
        )}

        <div className="absolute top-3 right-3 flex gap-1.5">
          <button
            type="button"
            onClick={() => setZoom((z) => clampZoom(z + 0.5))}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-background/90 backdrop-blur-sm shadow-sm"
            aria-label="Zoom in"
          >
            <ZoomIn className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-background/90 backdrop-blur-sm shadow-sm"
            aria-label="Reset zoom"
          >
            <ZoomOut className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => openLightbox(activeImage)}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-background/90 backdrop-blur-sm shadow-sm"
            aria-label="Fullscreen"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>

        {viewMode === "angles" && zoom <= 1 && (
          <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-muted-foreground">
            Drag to rotate view
          </p>
        )}
        {viewMode === "room" && (
          <p className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.2em] bg-background/90 backdrop-blur-sm px-3 py-1.5 rounded-full text-muted-foreground">
            Styled in situ
          </p>
        )}
      </div>

      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {currentImages.map((src, i) => (
          <button
            key={`${viewMode}-${i}`}
            type="button"
            onClick={() => { setActiveImage(i); setZoom(1); setPan({ x: 0, y: 0 }); }}
            onDoubleClick={() => openLightbox(i)}
            className={`aspect-square bg-cream overflow-hidden relative border-2 transition-colors min-h-[4.5rem] ${
              activeImage === i ? "border-primary" : "border-transparent hover:border-primary/40"
            }`}
            aria-label={`View image ${i + 1}`}
          >
            <img src={src} alt="" className="h-full w-full object-cover" draggable={false} />
          </button>
        ))}
      </div>

      <Dialog open={lightboxOpen} onOpenChange={setLightboxOpen}>
        <DialogContent
          showCloseButton={false}
          className="z-[100] max-w-[95vw] max-h-[95vh] p-0 border-none bg-transparent shadow-none overflow-visible"
        >
          <DialogTitle className="sr-only">{product.name}</DialogTitle>
          <DialogDescription className="sr-only">Enlarged product image with zoom</DialogDescription>
          <div className="relative flex items-center justify-center w-full">
            <div className="relative inline-block max-w-[90vw] max-h-[85vh]">
              <img
                src={gallery[lightboxIndex]}
                alt={product.name}
                className="block max-h-[85vh] max-w-[90vw] object-contain rounded-sm shadow-2xl"
              />
              <DialogClose
                className="absolute top-3 right-3 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-border/40 bg-background/95 text-foreground shadow-lg"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </DialogClose>
            </div>
            <button
              type="button"
              onClick={() => setLightboxIndex((p) => (p > 0 ? p - 1 : gallery.length - 1))}
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-background/90 shadow-lg"
              aria-label="Previous"
            >
              <ChevronRight className="h-5 w-5 rotate-180" />
            </button>
            <button
              type="button"
              onClick={() => setLightboxIndex((p) => (p < gallery.length - 1 ? p + 1 : 0))}
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-background/90 shadow-lg"
              aria-label="Next"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
