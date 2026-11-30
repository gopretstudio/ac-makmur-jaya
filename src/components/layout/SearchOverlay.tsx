import { useEffect, useRef } from 'react'
import { Icon } from '../ui/Sprite'

export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const inputRef = useRef<HTMLInputElement>(null)
  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, onClose])

  if (!open) return null
  return (
    <div className="fixed inset-0 z-[10000] bg-[rgba(9,35,94,0.9)] px-[5%] pt-[12vh]">
      <button
        type="button"
        aria-label="Close search"
        onClick={onClose}
        className="absolute top-6 right-8 text-[32px] leading-none text-white"
      >
        ×
      </button>
      <form
        aria-label="Pencarian"
        method="get"
        action="/"
        className="mx-auto flex w-full max-w-[820px] items-center bg-white"
        onSubmit={(e) => e.preventDefault()}
      >
        <span className="flex h-[58px] w-[58px] items-center justify-center text-[23px] text-[#3d3d3d]">
          <Icon name="tf-ti-search" />
        </span>
        <input
          ref={inputRef}
          type="text"
          name="s"
          placeholder="Search"
          className="h-[58px] flex-1 border-0 px-[10px] text-[15px] text-[#222] outline-none"
        />
        <button
          type="submit"
          className="h-[58px] bg-accent px-[26px] font-btn text-[13px] font-semibold tracking-[1px] text-white uppercase"
        >
          Search
        </button>
      </form>
    </div>
  )
}
