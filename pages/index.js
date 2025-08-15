import Head from "next/head";
import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: 24, fontFamily: 'system-ui, Arial, sans-serif' }}>
      <Head>
        <title>Welcome to My Profile</title>
      </Head>
      <h1>Welcome to My Profile</h1>
      <nav>
        <ul>
          <li><Link href="/about">About</Link></li>
          <li><Link href="/random-user">Random User</Link></li>
        </ul>
      </nav>
    </div>
  );
}
