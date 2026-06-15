import Navbar from './components/Navbar'
import ShopSection from './components/ShopSection'
import DesignerSection from './components/DesignerSection'
import PhotosSection from './components/PhotosSection'
import VideosSection from './components/VideosSection'
import ProposalSection from './components/ProposalSection'
import Footer from './components/Footer'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <ShopSection />
        <DesignerSection />
        <PhotosSection />
        <VideosSection />
        <ProposalSection />
      </main>
      <Footer />
    </>
  )
}
