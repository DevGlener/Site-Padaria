import Essence from './(sections)/Essence'
import Hero from './(sections)/Hero'
import Highlights from './(sections)/Highlights'
import Questions from './(sections)/Questions'

export default function Home() {
  return (
    <main>
      <Hero />
      <Essence />
      <Highlights />
      <Questions />
    </main>
  )
}
