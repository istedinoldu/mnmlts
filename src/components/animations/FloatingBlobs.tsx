"use client";

export function FloatingBlobs() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Blob 1 */}
      <div
        className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-gradient-primary blob-shape opacity-30 animate-blur filter blur-[120px]"
        style={{ animation: "blob 10s infinite" }}
      />
      {/* Blob 2 */}
      <div
        className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-gradient-secondary blob-shape-2 opacity-30 animate-blur filter blur-[120px]"
        style={{ animation: "blob 12s infinite reverse" }}
      />
      {/* Blob 3 */}
      <div
        className="absolute top-[40%] left-[50%] w-[400px] h-[400px] bg-gradient-tertiary blob-shape-3 opacity-20 animate-blur filter blur-[100px]"
        style={{ animation: "blob 8s infinite" }}
      />
    </div>
  );
}