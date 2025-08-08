import Link from "next/link";

export default function Home() {
  return (
    <div className="grid grid-cols-1">
      <h1 className=''>Welcome home!</h1>
      <Link href='/blog'>Blog</Link>
      <Link href='/products'>Products</Link>
      <Link href='/articles/breaking-news-123?lang=en'>Read in English</Link>
      <Link href='/articles/breaking-news-123?lang=ar'>Read in Arabic</Link>
    </div>
  );
}
