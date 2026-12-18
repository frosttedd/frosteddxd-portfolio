import { useId, useState } from "react";
import { CHUNK_SIZE, chunkFor, parseCoordinate, signed } from "@/lib/chunk";
import { cn } from "@/utils/cn";

interface FieldProps {
  label: string;
  value: string;
  error?: string;
  onChange: (value: string) => void;
}

function Field({ label, value, error, onChange }: FieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="kicker mb-2 block">
        {label}
      </label>
      <input
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        inputMode="numeric"
        autoComplete="off"
        spellCheck={false}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={cn(
          "h-12 w-full rounded-md border bg-ink-950 px-4 font-mono text-base tabular-nums text-fg transition-colors duration-150 placeholder:text-fg-dim focus-visible:border-ice focus-visible:outline-none",
          error ? "border-red-300/70" : "border-line-strong",
        )}
      />
      <p id={errorId} className="mt-2 min-h-5 text-xs text-red-300">
        {error}
      </p>
    </div>
  );
}

function Readout({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="kicker mb-1.5">{label}</dt>
      <dd className="font-mono text-lg tabular-nums sm:text-xl">{value}</dd>
    </div>
  );
}

const CELLS = Array.from({ length: CHUNK_SIZE * CHUNK_SIZE }, (_, i) => i);

/** A small, honest preview of what the full Bedrock calculator does: world coordinates in, chunk out. */
export function ChunkPreview() {
  const [x, setX] = useState("-37");
  const [z, setZ] = useState("142");

  const parsedX = parseCoordinate(x);
  const parsedZ = parseCoordinate(z);
  const errorX = "error" in parsedX ? parsedX.error : undefined;
  const errorZ = "error" in parsedZ ? parsedZ.error : undefined;

  const info = "value" in parsedX && "value" in parsedZ ? chunkFor(parsedX.value, parsedZ.value) : null;

  const activeIndex = info ? info.localZ * CHUNK_SIZE + info.localX : -1;

  return (
    <div className="rounded-lg border border-line-strong bg-ink-950/60 p-5 sm:p-8">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <h3 className="kicker">Coordinate preview</h3>
        <p className="font-mono text-xs text-fg-dim">16 × 16 blocks</p>
      </div>

      <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,15rem)] sm:gap-10">
        <div>
          <div className="grid grid-cols-2 gap-4">
            <Field label="X" value={x} error={errorX} onChange={setX} />
            <Field label="Z" value={z} error={errorZ} onChange={setZ} />
          </div>

          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-6 border-t border-line pt-6" aria-live="polite">
            <Readout label="Chunk X" value={info ? signed(info.chunkX) : "—"} />
            <Readout label="Chunk Z" value={info ? signed(info.chunkZ) : "—"} />
            <Readout label="X range" value={info ? `${signed(info.minX)} to ${signed(info.maxX)}` : "—"} />
            <Readout label="Z range" value={info ? `${signed(info.minZ)} to ${signed(info.maxZ)}` : "—"} />
          </dl>
        </div>

        <figure className="m-0 mx-auto w-full max-w-60 sm:max-w-none">
          <div
            role="img"
            aria-label={
              info
                ? `Block ${info.localX}, ${info.localZ} within its chunk`
                : "Enter valid coordinates to see the block's position in its chunk"
            }
            className="grid aspect-square w-full grid-cols-16 border border-ice/60"
          >
            {CELLS.map((i) => (
              <span
                key={i}
                className={cn(
                  "border-[0.5px] border-line transition-colors duration-150",
                  i === activeIndex && "bg-ice",
                )}
              />
            ))}
          </div>
          <figcaption className="mt-3 font-mono text-xs text-fg-dim">
            {info ? `Block ${info.localX}, ${info.localZ} inside its chunk` : "Waiting for valid input"}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
