const LARGEST_CODE_SIZE = 20
const SMALLEST_CODE_SIZE = 16
const SIZE_STEP = 0.5

function overflows(code: HTMLElement): boolean {
  return code.scrollWidth > code.clientWidth + 1 || code.scrollHeight > code.clientHeight + 1
}

export function fitCodeBlocks(slide: Element | undefined): void {
  if (!slide) return
  for (const pre of slide.querySelectorAll<HTMLElement>('pre')) {
    let size = LARGEST_CODE_SIZE
    pre.style.fontSize = `${size}px`
    const codes = [...pre.querySelectorAll<HTMLElement>('code')]
    while (size > SMALLEST_CODE_SIZE && codes.some(overflows)) {
      size -= SIZE_STEP
      pre.style.fontSize = `${size}px`
    }
  }
}
