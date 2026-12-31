import { useState } from 'react'
import {
  autoUpdate, flip, FloatingPortal, offset, safePolygon, shift, useClick,
  useDismiss, useFloating, useFocus, useHover, useInteractions, useRole,
} from '@floating-ui/react'
import { LockKeyhole } from 'lucide-react'

export function PrivateRepository({ description }: { description?: string }) {
  const [open, setOpen] = useState(false)
  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    placement: 'top',
    middleware: [offset(8), flip({ padding: 12 }), shift({ padding: 12 })],
    whileElementsMounted: autoUpdate,
  })
  const hover = useHover(context, { mouseOnly: true, handleClose: safePolygon() })
  const focus = useFocus(context)
  const click = useClick(context, { ignoreMouse: true })
  const dismiss = useDismiss(context)
  const role = useRole(context, { role: 'tooltip' })
  const { getReferenceProps, getFloatingProps } = useInteractions([hover, focus, click, dismiss, role])

  return (
    <>
      <button type="button" className="private-repo" ref={refs.setReference} {...getReferenceProps()}>
        <LockKeyhole size={16} aria-hidden="true" />
        Private repository
      </button>
      {open && (
        <FloatingPortal>
          <div className="repo-tooltip" ref={refs.setFloating} style={floatingStyles} {...getFloatingProps()}>
            {description ?? 'This is a commercial project. The source code is private for security and confidentiality reasons, but I’m happy to walk you through the architecture, implementation and key technical decisions.'}
          </div>
        </FloatingPortal>
      )}
    </>
  )
}
