import React from 'react'
import Logo from './logo'
import Container from './container'
import Link from 'next/link'
import { Button } from './ui/button'

const NavItems = [
  {
    title: "Features",
    href: "/features"
  },
  {
    title: "Pricing",
    href: "/pricing"
  },
  {
    title: "Contact",
    href: "/contact"
  },
  {
    title: "Socials",
    href: "/socials"
  }
]

const Navbar = () => {
  return (
    <nav className='border-b border-neutral-200 dark:border-neutral-800'>
        <Container className='flex items-center justify-between py-4'>
        <Logo/>
        <div className='flex gap-6'>
            {NavItems.map((itm,idx)=>(
                <Link href={itm.href} key={idx} className='text-sm text-neutral-600 dark:text-neutral-300 font-medium'>{itm.title}</Link>
            ))}

        </div>
        <div className='flex gap-4'>
            <Button asLink variant={"none"} href={'/login'} className='text-sm text-neutral-600 dark:text-neutral-300 font-medium'>Login</Button>
            <Button asLink variant={"default"} href={'/Sign Up'} className='text-sm hover:shadow-brand font-medium'>Sign Up</Button>
        </div>
        </Container>
    </nav>
  )
}

export default Navbar