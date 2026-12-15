import type { ReactNode } from "react"
import { SiteFooter } from "@/components/site/site-footer"
import { SiteNav } from "@/components/site/site-nav"
import "./site.css"

// The shell of the site: every page in this folder gets the same navigation and the same footer.
// The Industry 4.0 page lives outside it, at /industry, with its own header.
export default function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="gxc">
      <SiteNav />
      {children}
      <SiteFooter />
      {/* without scripts the tabs cannot switch and the menu cannot open, so every panel and the menu are shown */}
      <noscript>
        <style>{NOSCRIPT}</style>
      </noscript>
    </div>
  )
}

const NOSCRIPT =
  ".gxc .stack{display:block}.gxc .stack>*{display:grid;visibility:visible}.gxc .stack>*+*{margin-top:16px}" +
  ".gxc .stay.wait .stay-raw mark{background:#A6ECCB}.gxc .stay.wait .stay-a{opacity:1}" +
  ".gxc .rd .raw mark:not(.x){background:#A6ECCB;color:#04261A}.gxc .rd .raw mark.x{background:rgba(6,6,6,.1)}" +
  // our agents in action: every drawer is open, every turn of every run is listed, and each outcome is whole
  ".gxc .agx{grid-template-rows:1fr}.gxc .agx.lone{margin-top:16px}.gxc .scn>.agx{margin-top:0}.gxc .agx>.agx-in{visibility:visible}.gxc .agx-run{display:block}.gxc .agx-run+.agx-run{margin-top:28px}" +
  ".gxc .agx-turns{display:block}.gxc .agx-turn{visibility:visible}.gxc .agx-turn+.agx-turn{border-top:1px solid #E1E7E3}" +
  ".gxc .agx-out [data-at]::after{display:none}.gxc .agx-b i{transform:none}" +
  ".gxc .agx-x,.gxc .agx-ctl,.gxc .agx-btn,.gxc .agx-tile,.gxc .agx-gate .step-btn{display:none}" +
  "@media (max-width:980px){.gxc .nav{position:absolute}.gxc .menu:not(.open){display:grid}}"
