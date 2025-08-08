'use client'

import type { Metadata } from "next";
import "../globals.css";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface NavLink { name: string, href: string, replace?: boolean }

const navLinks: NavLink[] = [
  {name: 'Register', href: '/register'},
  {name: 'Login', href: '/login'},
  {name: 'Forgot Password', href: '/forget-password', replace: true},
]

export default function RootLayout({children}: Readonly<
  {children: React.ReactNode}>) 
{
  const [input, setInput] = useState('')  
  const pathname = usePathname();
  return (
    <html lang="en" className="bg-white text-black">
      <body className={`p-4 bg-white text-black antialiased`} >
        <header style={{ backgroundColor: 'lightblue', padding: '1rem' }}>
          <p>Header</p>
        </header>
        <div>
          <input type="text" onChange={(e) => setInput(e.target.value)} value={input}/>
        </div>
        {
          navLinks.map((link, index) => {
            const isActive = pathname === link.href || (pathname.startsWith(link.href) && link.href !== '/');
            return (
              <Link 
              key={index} 
              href={link.href} 
              replace={link.replace}
              className={isActive ? 'font-bold mr-4' : 'text-blue-500 mr-4'}
              > {link.name} </Link>
            );
          })
        }
        {children}
        <footer style={{ backgroundColor: 'ghostwhite', padding: '1rem' }}> <p>footer</p></footer>
      </body>
    </html>
  );
}
