'use client'
import { useState } from 'react'
import { IoMdClose, IoMdMenu } from 'react-icons/io'
import Link from 'next/link'
import Image from 'next/image'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navlink: Array<{ id: number; name: string; href: string }> = [
    { id: 0, name: 'Home', href: '/' },
    { id: 1, name: 'Location', href: '/location' },
    { id: 2, name: 'Work', href: '/work' },
    { id: 3, name: 'About', href: '/about' },
    { id: 4, name: 'Contact', href: '/contact' },
  ]

  return (
    <>
      <header className="w-full max-w-7xl mx-auto p-4 flex justify-between items-center bg-gray-800 text-white shadow-lg">
        <h1 className="ml-4 text-xl font-semibold">
          <Link
            className="flex gap-2 items-center"
            onClick={() => setIsOpen(false)}
            href="/"
          >
            <Image
              src="/globe.svg"
              alt="Globe"
              loading="lazy"
              width={24}
              height={24}
            />
            <span className="bg-linear-to-br from-cyan-400 via-cyan-500 to-orange-600 bg-clip-text text-transparent">
              JagoJalan
            </span>
          </Link>
        </h1>
        <nav className="hidden lg:flex gap-6 px-8">
          {navlink.map((items) => (
            <Link
              className="hover:px-4 hover:py-1 hover:bg-rose-300 hover:rounded-full hover:text-gray-800 text-gray-100 hover:ease-out font-medium"
              key={items.id}
              href={items.href}
            >
              {items.name}
            </Link>
          ))}
        </nav>
        <button
          onClick={() => setIsOpen(true)}
          className="lg:hidden p-2 hover:bg-gray-700 rounded-lg transition-colors"
          aria-label="Open menu"
        >
          <IoMdMenu size={24} />
        </button>
      </header>

      <aside
        className={`fixed top-0 left-0 h-full w-full md:w-80 bg-gray-800 text-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-700">
          <h2 className="text-xl font-bold">
            <Link
              className="flex gap-2 items-center"
              onClick={() => setIsOpen(false)}
              href="/"
            >
              <Image
                src="/globe.svg"
                alt="Globe"
                loading="lazy"
                width={24}
                height={16}
              />
              <span className="bg-linear-to-br from-cyan-400 via-cyan-500 to-orange-600 bg-clip-text text-transparent">
                JagoJalan
              </span>
            </Link>
          </h2>
          <button
            onClick={() => setIsOpen(false)}
            className="p-2 hover:bg-gray-700 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <IoMdClose size={24} />
          </button>
        </div>

        <nav className="flex-1 p-4 overflow-y-auto">
          {navlink.map((items) => (
            <Link
              key={items.id}
              href={items.href}
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors mb-2"
            >
              <span className="font-medium">{items.name}</span>
            </Link>
          ))}

          {/* Demo Links Start */}

          {/* Demo Links End */}
        </nav>
      </aside>
    </>
  )
}
