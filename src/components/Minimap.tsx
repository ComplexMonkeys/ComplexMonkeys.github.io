import { useEffect, useRef, useState } from 'react';

// the map lives at /chizu/, built from its own repo
export const Minimap = () => {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  // keys pressed inside the map stay there, so it asks to be closed
  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin === window.location.origin && e.data === 'close') {
        dialog.current?.close();
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  const show = () => {
    setOpen(true);
    dialog.current?.showModal();
  };

  return (
    <>
      {/* keeps the list clear of the map where the window has no free margin */}
      <div className="hidden h-36 md:block xl:hidden" />
      <div className="absolute bottom-20 right-4 hidden md:block xl:fixed">
        <button type="button" onClick={show} className="group text-left">
          <img
            src="/chizu/map.png"
            alt="Map of Japan with the prefectures I have been to"
            className="h-[146px] w-[129px] rounded-md border border-line object-cover object-left group-hover:border-accent"
          />
          <span className="mt-1.5 block text-[13px] text-muted group-hover:text-accent">
            [ open map ]
          </span>
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-label="Map of Japan"
        onClose={() => setOpen(false)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="max-w-none overflow-hidden rounded-md border border-line bg-base p-0 text-neutral-300 backdrop:bg-black/70"
      >
        <div className="flex justify-between border-b border-line px-4 py-2.5 text-[13px]">
          <a href="/chizu/" className="text-muted hover:text-accent">
            ./chizu
          </a>
          <button
            type="button"
            onClick={() => dialog.current?.close()}
            className="text-accent hover:underline"
          >
            [ close ]
          </button>
        </div>
        {open && (
          <iframe
            src="/chizu/"
            title="Map of Japan"
            className="block h-[min(644px,calc(100dvh-6rem))] w-[740px] max-w-[calc(100vw-3rem)]"
          />
        )}
      </dialog>
    </>
  );
};
