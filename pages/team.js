import Head from 'next/head'
import Navigation from '../components/Navigation'
import TeamSection from '../components/TeamSection'
import Footer from '../components/Footer'

export default function TeamPage() {
  return (
    <>
      <Head>
        <title>Team · House of Doshi Films</title>
        <meta
          name="description"
          content="The people behind the lens at House of Doshi Films — the team crafting films out of Mumbai."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.png" />
        <meta property="og:title" content="Team · House of Doshi Films" />
        <meta property="og:description" content="The people behind the lens." />
        <meta property="og:type" content="website" />
      </Head>

      <Navigation />

      <main>
        <TeamSection />
      </main>

      <Footer />
    </>
  )
}
