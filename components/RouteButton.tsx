"use client"
import { useRouter } from 'next/navigation';
import { Button } from './ui/button'

const RouteButton = () => {
    const router = useRouter(); 
 const handleClick = (): void => {
    router.push("../pages/bouquets"); 
  }
  
 
    return (
    <div>
      <Button variant="link" className="flex mx-auto" onClick={handleClick}>Check Out the Selection</Button>
    </div>
  )
}

export default RouteButton
