import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-gray-800 p-4">
      <div className="container mx-auto flex justify-between">
        <div className="text-white text-lg">
          <Link href="/">
            <a className="mr-4">Home</a>
          </Link>
          <Link href="/dashboard">
            <a className="mr-4">Dashboard</a>
          </Link>
          <Link href="/sites">
            <a className="mr-4">Sites</a>
          </Link>
          <Link href="/auth/login">
            <a className="mr-4">Login</a>
          </Link>
          <Link href="/auth/register">
            <a>Register</a>
          </Link>
        </div>
      </div>
    </nav>
  );
}