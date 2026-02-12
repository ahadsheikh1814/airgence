import { cn } from '@/lib/utils';
import React from 'react'

const Container = ({
    children,
    className
  }: Readonly<{
    children: React.ReactNode;
    className?: string
  }>) => {
  return (
    <div
    className={cn('max-w-7xl h-full p-2 mx-auto', className)}
    >{children}</div>
  )
}

export default Container