import { LOGO_OPTIONS } from './logoOptions.js'

/* Test run only: ten logo ideas in one row, numbered, so one can be picked.
   On a phone the row scrolls sideways instead of wrapping. */
export default function LogoOptions() {
  return (
    <div className="no-scrollbar min-w-0 overflow-x-auto" aria-label={`Logo options 1 to ${LOGO_OPTIONS.length}`}>
      <ul className="flex w-max items-start gap-2 pr-1 sm:gap-3">
        {LOGO_OPTIONS.map((o, i) => (
          <li key={o.name} className="flex shrink-0 flex-col items-center gap-1" title={`${i + 1}. ${o.name}`}>
            <svg viewBox="0 0 32 32" className="size-8 sm:size-9" role="img" aria-label={`Option ${i + 1}: ${o.name}`}
              dangerouslySetInnerHTML={{ __html: o.svg }} />
            <span className="num text-[10px] leading-none text-body">{i + 1}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
