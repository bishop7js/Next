import Head from "next/head";
import Link from "next/link";

export default function About() {
  return (
    <div style={{ padding: 24, fontFamily: 'system-ui, Arial, sans-serif' }}>
      <Head>
        <title>About</title>
      </Head>
      <h1>About Page</h1>
      <p>This is the about page.</p>
      <p><Link href="/">Back home</Link></p>
    </div>
  );
}
