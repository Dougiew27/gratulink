import '@/styles.css'
import Script from 'next/script'
export default function App({ Component, pageProps }){
  const domain = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
  return (<>
    {domain && (<Script defer data-domain={domain} src="https://plausible.io/js/plausible.js" />)}
    <Component {...pageProps} />
  </>)}
