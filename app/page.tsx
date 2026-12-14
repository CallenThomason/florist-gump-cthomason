

import RouteButton from "@/components/RouteButton";
import Image from "next/image";

export default function Home() {
  
  
  return (
   <main>
    <Image 
    src="/flouristGump.png"
    alt="flouristGump"
    width={1280}
    height={1169}
    className="h-60 w-60 rounded-sm flex mx-auto my-4"
    />
   <RouteButton />
   </main>
  );
}
