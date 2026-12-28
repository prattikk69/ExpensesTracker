import { Outlet } from "react-router-dom"
import { ViewTransition } from "react"


export default function RootLayout() {
  return (
    <ViewTransition   onEnter={(instance, _) => {
    const anim = instance.new.animate([{opacity: 0}, {opacity: 1}], {
      duration: 500,
    });
    return () => anim.cancel();}}>
    <Outlet>
    </Outlet>
    </ViewTransition>
  )
}
