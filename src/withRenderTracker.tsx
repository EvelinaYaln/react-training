import { memo, useEffect, useRef, type FC } from 'react'

export const withRenderTracker = <P extends object>(Component: FC<P>) => {
  function ComponentWrapper(props: P) {
    const renderCount = useRef(0)
    useEffect(() => {
      renderCount.current++

      const componentName = Component.displayName
      console.log(`${componentName} рендеров: ${renderCount.current}`)
    })

    return <Component {...props} />
  }

  return memo(ComponentWrapper)
}
