import { HeroVideoDialog } from "../../components/ui/hero-video-dialog"

export function HeroVideoDialogDemo() {
  return (
    <div className="relative">
      <HeroVideoDialog
        className="block dark:hidden"
        animationStyle="from-center"
        videoSrc="https://www.youtube.com/embed/zsTsRzjSCqM?si=JSTCaeFTXS87dlh3"
        thumbnailSrc="/mainimage.png"
        thumbnailAlt="Hero Video"
      />
      <HeroVideoDialog
        className="hidden dark:block"
        animationStyle="from-center"
        videoSrc="https://www.youtube.com/embed/zsTsRzjSCqM?si=JSTCaeFTXS87dlh3"
        thumbnailSrc="/mainimage.png"
        thumbnailAlt="Hero Video"
      />
    </div>
  )
}
