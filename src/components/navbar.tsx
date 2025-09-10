import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className='fixed w-full p-8 flex justify-between items-center z-1'>
      <div>
        <Link href="/" className='text-2xl !font-sharpie'>Silhouette</Link>
      </div>
      <ul className="flex items-center gap-8">
        <Link href="/">Index</Link>
        <Link href="/archive">Archive</Link>
        <Link href="/contact">Contact</Link>
      </ul>
    </nav>
  );
};

export default Navbar;
