import Head from 'next/head'
import Navigation from '../components/Navigation'
import ContactCTA from '../components/ContactCTA'
import Footer from '../components/Footer'

export default function ContactPage() {
  return (
    <>
      <Head>
        <title>Contact · House of Doshi Films</title>
        <meta
          name="description"
          content="Let's talk film. Get in touch with House of Doshi Films, a production house based in Mumbai."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.png" />
        <meta property="og:title" content="Contact · House of Doshi Films" />
        <meta property="og:description" content="Let's talk film." />
        <meta property="og:type" content="website" />
      </Head>

      <Navigation />

      <main>
        <ContactCTA />
      </main>

      <Footer />
    </>
  )
}
